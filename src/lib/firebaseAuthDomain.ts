const HOSTNAME_PATTERN =
  /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;
const IPV4_PATTERN = /^\d+(?:\.\d+){3}$/;
const NUMERIC_TLD_PATTERN = /\.\d+$/;

export function firebaseAuthOrigin(rawDomain: string): string | null {
  const trimmed = rawDomain.trim();
  if (!trimmed || trimmed.length > 253) return null;
  if (!HOSTNAME_PATTERN.test(trimmed)) return null;
  if (IPV4_PATTERN.test(trimmed) || NUMERIC_TLD_PATTERN.test(trimmed)) return null;
  return `https://${trimmed.toLowerCase()}`;
}
