import { useEffect, useId, useRef, useState } from 'react';
import { Feather, Trash2 } from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { MAX_NOTE_LENGTH, type ValidNoteKey } from '../../lib/storage';

interface ScratchpadBoxProps {
  noteKey: ValidNoteKey;
  label: string;
  placeholder?: string;
}

export function ScratchpadBox({
  noteKey,
  label,
  placeholder = 'Storybook marginalia: jot missing Mirage boards, Arma Gem plans, chest reminders, or Champion Jewel notes…',
}: ScratchpadBoxProps) {
  const { state, setNote, authGeneration, getAuthGeneration } = useGuideProgress();
  const savedText = state.notes[noteKey] ?? '';
  const [draft, setDraft] = useState(savedText);
  const draftRef = useRef(draft);
  const dirtyRef = useRef(false);
  const draftGenRef = useRef(authGeneration);
  const timerRef = useRef<number | null>(null);
  const textareaId = useId();

  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setDraft(savedText);
    draftRef.current = savedText;
    dirtyRef.current = false;
    draftGenRef.current = authGeneration;
  }, [savedText, noteKey, authGeneration]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (dirtyRef.current && draftGenRef.current === getAuthGeneration()) {
        setNote(noteKey, draftRef.current, draftGenRef.current);
      }
    };
  }, [noteKey, setNote, getAuthGeneration]);

  const flushDraft = (value: string, gen: number) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    dirtyRef.current = false;
    setNote(noteKey, value, gen);
  };

  const handleChange = (value: string) => {
    const clipped = value.slice(0, MAX_NOTE_LENGTH);
    const gen = getAuthGeneration();
    draftGenRef.current = gen;
    draftRef.current = clipped;
    dirtyRef.current = true;
    setDraft(clipped);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      flushDraft(clipped, gen);
    }, 350);
  };

  const handleClear = () => {
    const gen = getAuthGeneration();
    draftGenRef.current = gen;
    draftRef.current = '';
    dirtyRef.current = false;
    setDraft('');
    flushDraft('', gen);
  };

  return (
    <section className="woff-marginalia p-3.5 sm:p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor={textareaId}
          className="inline-flex items-center gap-2 font-storybook text-sm font-bold text-[var(--accent-prism-strong)]"
        >
          <Feather className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </label>
        <div className="flex items-center gap-2">
          <span className="text-xs tabular-nums text-[var(--text-muted)]">
            {draft.length.toLocaleString()} / {MAX_NOTE_LENGTH.toLocaleString()}
          </span>
          {draft.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="woff-btn-ghost woff-touch inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>
      <textarea
        id={textareaId}
        rows={3}
        value={draft}
        maxLength={MAX_NOTE_LENGTH}
        placeholder={placeholder}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={() => {
          if (dirtyRef.current) {
            flushDraft(draftRef.current, draftGenRef.current);
          }
        }}
        className="woff-control w-full resize-y px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
      />
    </section>
  );
}
