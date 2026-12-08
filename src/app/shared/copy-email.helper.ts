import { DestroyRef, inject, signal } from '@angular/core';

/** Creates an accessible clipboard copy controller with automatic timer cleanup. */
export function createEmailCopier() {
  const destroyRef = inject(DestroyRef);
  const copied = signal(false);
  let resetTimer: ReturnType<typeof setTimeout> | undefined;

  destroyRef.onDestroy(() => {
    if (resetTimer !== undefined) {
      clearTimeout(resetTimer);
    }
  });

  const copy = async (email: string): Promise<void> => {
    if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      copied.set(true);
      if (resetTimer !== undefined) {
        clearTimeout(resetTimer);
      }
      resetTimer = setTimeout(() => {
        copied.set(false);
        resetTimer = undefined;
      }, 2500);
    } catch {
      // Plain-text email remains selectable if clipboard permission is unavailable.
    }
  };

  return { copied: copied.asReadonly(), copy };
}
