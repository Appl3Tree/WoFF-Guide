import { useCallback, useEffect, useRef, useState } from 'react';

interface WakeLockSentinelLike {
  released?: boolean;
  release: () => Promise<void>;
  addEventListener?: (type: 'release', listener: () => void) => void;
  removeEventListener?: (type: 'release', listener: () => void) => void;
}

interface NavigatorWithWakeLock {
  wakeLock?: {
    request: (type: 'screen') => Promise<WakeLockSentinelLike>;
  };
}

export interface UseWakeLockResult {
  supported: boolean;
  enabled: boolean;
  active: boolean;
  toggle: () => void;
  setEnabled: (next: boolean) => void;
}

function isWakeLockSupported(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as NavigatorWithWakeLock;
  return Boolean(nav.wakeLock && typeof nav.wakeLock.request === 'function');
}

export function useWakeLock(): UseWakeLockResult {
  const supported = isWakeLockSupported();
  const [enabled, setEnabledState] = useState(false);
  const [active, setActive] = useState(false);

  const sentinelRef = useRef<WakeLockSentinelLike | null>(null);
  const enabledRef = useRef(false);
  const mountedRef = useRef(true);

  const releaseSentinel = useCallback(async () => {
    const current = sentinelRef.current;
    sentinelRef.current = null;
    if (mountedRef.current) {
      setActive(false);
    }
    if (!current) return;
    try {
      await current.release();
    } catch {
      // Ignore already-released or browser-aborted sentinel errors.
    }
  }, []);

  const acquireSentinel = useCallback(async () => {
    if (!supported || !enabledRef.current || !mountedRef.current) return;
    if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
    if (sentinelRef.current && !sentinelRef.current.released) return;

    try {
      const nav = navigator as NavigatorWithWakeLock;
      const sentinel = await nav.wakeLock?.request('screen');
      if (!sentinel) return;

      if (!mountedRef.current || !enabledRef.current) {
        sentinel.release().catch(() => {});
        return;
      }

      const handleRelease = () => {
        if (sentinelRef.current === sentinel) {
          sentinelRef.current = null;
          if (mountedRef.current) setActive(false);
        }
      };

      sentinel.addEventListener?.('release', handleRelease);
      sentinelRef.current = sentinel;
      setActive(true);
    } catch {
      // Battery-saver, background tab, or browser policy denial: fail quietly without throwing.
      if (mountedRef.current) setActive(false);
    }
  }, [supported]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      enabledRef.current = false;
      void releaseSentinel();
    };
  }, [releaseSentinel]);

  useEffect(() => {
    enabledRef.current = enabled;
    if (!supported) {
      setActive(false);
      return;
    }

    if (enabled) {
      void acquireSentinel();
    } else {
      void releaseSentinel();
      return;
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && enabledRef.current) {
        void acquireSentinel();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [enabled, supported, acquireSentinel, releaseSentinel]);

  const setEnabled = useCallback(
    (next: boolean) => {
      if (!supported) return;
      setEnabledState(Boolean(next));
    },
    [supported],
  );

  const toggle = useCallback(() => {
    if (!supported) return;
    setEnabledState((prev) => !prev);
  }, [supported]);

  return {
    supported,
    enabled,
    active,
    toggle,
    setEnabled,
  };
}
