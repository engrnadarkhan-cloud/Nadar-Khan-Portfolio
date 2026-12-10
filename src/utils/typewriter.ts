export interface TypewriterState {
  phraseIndex: number;
  charIndex: number;
  isDeleting: boolean;
}

export interface TypewriterStepResult {
  nextState: TypewriterState;
  delayMs: number;
}

export const TYPEWRITER_TIMINGS = {
  typeMs: 42,
  deleteMs: 24,
  pauseAfterTypeMs: 1800,
  pauseAfterDeleteMs: 280,
};

export function getNextTypewriterStep(
  state: TypewriterState,
  phrases: readonly string[],
): TypewriterStepResult {
  if (phrases.length === 0) {
    return {
      nextState: { phraseIndex: 0, charIndex: 0, isDeleting: false },
      delayMs: TYPEWRITER_TIMINGS.pauseAfterTypeMs,
    };
  }

  const safeIndex = state.phraseIndex % phrases.length;
  const currentPhrase = phrases[safeIndex];

  if (!state.isDeleting) {
    if (state.charIndex < currentPhrase.length) {
      return {
        nextState: {
          phraseIndex: safeIndex,
          charIndex: state.charIndex + 1,
          isDeleting: false,
        },
        delayMs: TYPEWRITER_TIMINGS.typeMs,
      };
    }

    return {
      nextState: {
        phraseIndex: safeIndex,
        charIndex: currentPhrase.length,
        isDeleting: true,
      },
      delayMs: TYPEWRITER_TIMINGS.pauseAfterTypeMs,
    };
  }

  if (state.charIndex > 0) {
    return {
      nextState: {
        phraseIndex: safeIndex,
        charIndex: state.charIndex - 1,
        isDeleting: true,
      },
      delayMs: TYPEWRITER_TIMINGS.deleteMs,
    };
  }

  return {
    nextState: {
      phraseIndex: (safeIndex + 1) % phrases.length,
      charIndex: 0,
      isDeleting: false,
    },
    delayMs: TYPEWRITER_TIMINGS.pauseAfterDeleteMs,
  };
}
