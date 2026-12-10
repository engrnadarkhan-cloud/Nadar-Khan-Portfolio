import test from 'node:test';
import assert from 'node:assert/strict';
import { TYPEWRITER_TIMINGS, getNextTypewriterStep } from './typewriter';

const SAMPLE_TITLES = [
  'Civil Engineer & Construction Management Professional',
  'Gold Medalist (BS Civil) • MS CEM (NUST)',
];

test('getNextTypewriterStep types full phrase including last letter before pausing', () => {
  const step1 = getNextTypewriterStep(
    { phraseIndex: 0, charIndex: 0, isDeleting: false },
    SAMPLE_TITLES,
  );
  assert.equal(step1.nextState.charIndex, 1);
  assert.equal(step1.nextState.isDeleting, false);
  assert.equal(step1.delayMs, TYPEWRITER_TIMINGS.typeMs);

  const lastCharIndex = SAMPLE_TITLES[0].length - 1;
  const finishTypingStep = getNextTypewriterStep(
    { phraseIndex: 0, charIndex: lastCharIndex, isDeleting: false },
    SAMPLE_TITLES,
  );
  assert.equal(finishTypingStep.nextState.charIndex, SAMPLE_TITLES[0].length);
  assert.equal(finishTypingStep.nextState.isDeleting, false);
  assert.equal(finishTypingStep.delayMs, TYPEWRITER_TIMINGS.typeMs);

  const pauseAtFullTextStep = getNextTypewriterStep(
    finishTypingStep.nextState,
    SAMPLE_TITLES,
  );
  assert.equal(pauseAtFullTextStep.nextState.charIndex, SAMPLE_TITLES[0].length);
  assert.equal(pauseAtFullTextStep.nextState.isDeleting, true);
  assert.equal(pauseAtFullTextStep.delayMs, TYPEWRITER_TIMINGS.pauseAfterTypeMs);
});

test('getNextTypewriterStep deletes down to 0 then pauses before advancing to next phrase', () => {
  const delStep = getNextTypewriterStep(
    { phraseIndex: 0, charIndex: 5, isDeleting: true },
    SAMPLE_TITLES,
  );
  assert.equal(delStep.nextState.charIndex, 4);
  assert.equal(delStep.nextState.isDeleting, true);
  assert.equal(delStep.delayMs, TYPEWRITER_TIMINGS.deleteMs);

  const zeroStep = getNextTypewriterStep(
    { phraseIndex: 0, charIndex: 1, isDeleting: true },
    SAMPLE_TITLES,
  );
  assert.equal(zeroStep.nextState.charIndex, 0);
  assert.equal(zeroStep.nextState.isDeleting, true);
  assert.equal(zeroStep.delayMs, TYPEWRITER_TIMINGS.deleteMs);

  const advanceStep = getNextTypewriterStep(zeroStep.nextState, SAMPLE_TITLES);
  assert.equal(advanceStep.nextState.phraseIndex, 1);
  assert.equal(advanceStep.nextState.charIndex, 0);
  assert.equal(advanceStep.nextState.isDeleting, false);
  assert.equal(advanceStep.delayMs, TYPEWRITER_TIMINGS.pauseAfterDeleteMs);

  const wrapStep = getNextTypewriterStep(
    { phraseIndex: 1, charIndex: 0, isDeleting: true },
    SAMPLE_TITLES,
  );
  assert.equal(wrapStep.nextState.phraseIndex, 0);
  assert.equal(wrapStep.nextState.isDeleting, false);
  assert.equal(wrapStep.delayMs, TYPEWRITER_TIMINGS.pauseAfterDeleteMs);
});
