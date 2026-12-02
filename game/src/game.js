// The rules and the state of SPLICE! — no drawing here, only decisions.
//
// A game is 8 rounds against a 3-minute clock. Each round shows two compound
// words, split head + tail. The player picks one of two moves:
//   SPLICE — swap the tails. Both new words must be real, or the splice
//            fails and the feedback names the fake word(s).
//   KEEP   — leave the words alone. Right on a decoy round (a sharp eye),
//            a missed chance on a real round.
// Scoring: a good splice scores the length of both new words plus +8 for
// each rare word, times a streak multiplier (x1.5 at streak 2, x2 at
// streak 3+). A sharp-eyed KEEP scores +5. Hints (3 per game) whisper
// whether the swap is real. The clock ends the game whenever it hits zero.

import { ROUNDS, swappedWords, baseWords, isRealWord, isRareWord } from './words.js';

export const TOTAL_ROUNDS = ROUNDS.length;
export const GAME_SECONDS = 180;
export const MAX_HINTS = 3;
export const SHARP_EYE_POINTS = 5;
export const RARE_BONUS = 8;

export const SCREEN_HOWTO = 'howto';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

/** Streak multiplier: a hot streak is worth more. */
export function streakMultiplier(streak) {
  if (streak >= 3) return 2;
  if (streak === 2) return 1.5;
  return 1;
}

/** A fresh game state. */
export function createGame() {
  return {
    screen: SCREEN_HOWTO,
    roundIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    hintsLeft: MAX_HINTS,
    timeLeft: GAME_SECONDS,
    /** The feedback box after a move: null until the player moves. */
    feedback: null,
    /** The last finished round's one-line result, shown in the next round. */
    lastResult: null,
    /** Pip's latest hint whisper, shown until the next round. */
    hintText: null,
    /** Every good splice, best first at the end: { words, points, round }. */
    splices: [],
    sharpEyes: 0,
    missed: 0,
    failed: 0,
    /** 'time' when the clock ran out, 'done' when all 8 rounds were played. */
    endReason: null,
    hintUsedThisRound: false,
  };
}

export function currentRound(state) {
  return ROUNDS[state.roundIndex];
}

export function roundBaseWords(state) {
  return baseWords(currentRound(state));
}

export function roundSwappedWords(state) {
  return swappedWords(currentRound(state));
}

/** Start (or restart) a game from the how-to screen. */
export function startGame(state) {
  const fresh = createGame();
  Object.assign(state, fresh, { screen: SCREEN_PLAY });
}

/** One second of clock. Returns true when the clock just ran out. */
export function tickClock(state) {
  if (state.screen !== SCREEN_PLAY) return false;
  if (state.timeLeft <= 0) return false;
  state.timeLeft -= 1;
  if (state.timeLeft <= 0) {
    endGame(state, 'time');
    return true;
  }
  return false;
}

function endGame(state, reason) {
  state.screen = SCREEN_END;
  state.endReason = reason;
  state.feedback = null;
}

function finishRound(state, resultText) {
  state.lastResult = resultText;
  state.feedback = null;
  state.hintText = null;
  state.hintUsedThisRound = false;
  state.roundIndex += 1;
  if (state.roundIndex >= TOTAL_ROUNDS) endGame(state, 'done');
}

function addStreak(state) {
  state.streak += 1;
  if (state.streak > state.bestStreak) state.bestStreak = state.streak;
}

function breakStreak(state) {
  state.streak = 0;
}

/**
 * The SPLICE move: swap the tails and judge the two new words.
 * Returns the feedback object the screen shows.
 */
export function doSplice(state) {
  if (state.screen !== SCREEN_PLAY || state.feedback) return null;
  const round = currentRound(state);
  const [wordA, wordB] = swappedWords(round);
  const realA = isRealWord(wordA);
  const realB = isRealWord(wordB);
  if (realA && realB) {
    const rareCount = (isRareWord(wordA) ? 1 : 0) + (isRareWord(wordB) ? 1 : 0);
    const base = wordA.length + wordB.length + rareCount * RARE_BONUS;
    const mult = streakMultiplier(state.streak + 1);
    const points = Math.round(base * mult);
    addStreak(state);
    state.score += points;
    state.splices.push({ words: [wordA, wordB], points, round: state.roundIndex + 1 });
    const rareNote = rareCount > 0 ? ` Includes ${rareCount} rare word${rareCount > 1 ? 's' : ''} (+${rareCount * RARE_BONUS})!` : '';
    const streakNote = mult > 1 ? ` Streak bonus x${mult} — ${state.streak} in a row!` : ` Streak: ${state.streak} in a row!`;
    state.feedback = {
      kind: 'good',
      title: `SPLICED! +${points} points`,
      words: [wordA, wordB],
      wordOk: [true, true],
      detail: `${wordA} and ${wordB} are both real words.${rareNote}${streakNote}`,
    };
    return state.feedback;
  }
  // At least one new word is fake: name it, plainly.
  breakStreak(state);
  state.failed += 1;
  const fakes = [];
  if (!realA) fakes.push(wordA);
  if (!realB) fakes.push(wordB);
  const fakeText = fakes.length === 2
    ? `${fakes[0]} and ${fakes[1]} are not real words.`
    : `${fakes[0]} is not a real word.`;
  state.feedback = {
    kind: 'bad',
    title: 'Not a real splice!',
    words: [wordA, wordB],
    wordOk: [realA, realB],
    detail: `${fakeText} This was a decoy round — KEEP was the smart move. Streak reset.`,
  };
  return state.feedback;
}

/**
 * The KEEP move: leave the words alone. Right on a decoy, a missed
 * chance on a real round.
 */
export function doKeep(state) {
  if (state.screen !== SCREEN_PLAY || state.feedback) return null;
  const round = currentRound(state);
  const [wordA, wordB] = baseWords(round);
  if (!round.valid) {
    addStreak(state);
    state.sharpEyes += 1;
    state.score += SHARP_EYE_POINTS;
    const [newA, newB] = swappedWords(round);
    const fakeNames = [newA, newB].filter((w) => !isRealWord(w));
    const fakeText = fakeNames.length === 2
      ? `${fakeNames[0]} and ${fakeNames[1]} are not real words.`
      : `${fakeNames[0]} is not a real word.`;
    state.feedback = {
      kind: 'sharp',
      title: `SHARP EYE! +${SHARP_EYE_POINTS} points`,
      words: [wordA, wordB],
      wordOk: [true, true],
      detail: `You smelled the decoy! Swapping would have made ${fakeText} Streak ${state.streak} in a row!`,
    };
  } else {
    breakStreak(state);
    state.missed += 1;
    const [newA, newB] = swappedWords(round);
    state.feedback = {
      kind: 'missed',
      title: 'Missed a real splice!',
      words: [newA, newB],
      wordOk: [true, true],
      detail: `${newA} and ${newB} are both real words — SPLICE would have scored. No points this round.`,
    };
  }
  return state.feedback;
}

/** Spend a hint: Pip whispers whether this round's swap is real. */
export function useHint(state) {
  if (state.screen !== SCREEN_PLAY || state.hintsLeft <= 0 || state.feedback) return null;
  state.hintsLeft -= 1;
  state.hintUsedThisRound = true;
  return currentRound(state).tip;
}

/** Move on after the feedback has been read. */
export function nextRound(state) {
  if (state.screen !== SCREEN_PLAY || !state.feedback) return false;
  finishRound(state, state.feedback.title);
  return true;
}

/** The best splices, best first, for the end screen. */
export function bestSplices(state) {
  return [...state.splices].sort((a, b) => b.points - a.points);
}

/** Clock as M:SS. */
export function clockText(state) {
  const minutes = Math.floor(state.timeLeft / 60);
  const seconds = state.timeLeft % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}
