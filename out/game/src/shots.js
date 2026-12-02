// The screenshot scenes behind ?shot=start|play|splice|end. Each one plays
// the real rules forward from a fresh game, so the frame is what a real
// game looks like at that moment — same scene every time, no hand-made
// mock state. After staging, main.js paints twice and sets
// window.__shotReady for the screenshot.
//
//   start  — the how-to-play screen, untouched.
//   play   — round 3 in progress: round 1 spliced well (+25), round 2
//            kept sharp (+5), score 30, streak 2, clock 2:14.
//   splice — the moment after round 5's splice lands: HANDWORK +
//            HOMEMADE, both green, +24 points, streak 1, clock 1:36.
//   end    — the end screen after all 8 rounds played well: score 201,
//            best splices listed, play-again button ready.

import { createGame, startGame, doSplice, doKeep, nextRound, SCREEN_END } from './game.js';

function playPerfectSplice(state) {
  doSplice(state);
  nextRound(state);
}

function playSharpKeep(state) {
  doKeep(state);
  nextRound(state);
}

/**
 * Set `state` to the named scene and return the screen to draw.
 * Any unknown name is the start scene.
 */
export function stageShot(name, state) {
  Object.assign(state, createGame());
  if (name !== 'play' && name !== 'splice' && name !== 'end') {
    return { screen: state.screen };
  }
  startGame(state);
  // Round 1 (valid): SPLICE — SUNLIGHT + MOONSHINE, +25, streak 1.
  playPerfectSplice(state);
  // Round 2 (decoy): KEEP — sharp eye, +5, streak 2.
  playSharpKeep(state);
  if (name === 'play') {
    // Round 3 in progress: TEAPOT + COFFEECUP on the table.
    // Score 30 (25 + 5), streak 2, clock 2:14. The last-result strip
    // already says "SHARP EYE! +5 points" from round 2.
    state.timeLeft = 134; // 2:14
    return { screen: state.screen };
  }
  // Round 3 (valid): SPLICE — TEACUP + COFFEEPOT.
  // 6 + 9 + 8 rare = 23, x2 streak 3 = 46. Score 30 + 46 = 76.
  playPerfectSplice(state);
  // Round 4 (decoy): the player slips and SPLICES — FIREWORM is real
  // but BOOKFLY is not, so it fails and the streak resets. Score stays 76.
  doSplice(state);
  nextRound(state);
  if (name === 'splice') {
    // Round 5 (valid): SPLICE — HANDWORK + HOMEMADE, both real.
    // 8 + 8 + 8 rare = 24, x1 streak 1 = 24. Score 76 + 24 = 100.
    doSplice(state);
    state.timeLeft = 96; // 1:36
    return { screen: state.screen };
  }
  // Round 5 (valid): SPLICE again for the end run. Score 100, streak 1.
  playPerfectSplice(state);
  // Round 6 (valid): SPLICE — STARFISH + GOLDDUST, both rare.
  // 8 + 8 + 16 rare = 32, x1.5 streak 2 = 48. Score 100 + 48 = 148.
  playPerfectSplice(state);
  // Round 7 (decoy): KEEP — sharp eye, +5. Score 153, streak 3.
  playSharpKeep(state);
  // Round 8 (valid): SPLICE — WATERMARK + HALLWAY.
  // 9 + 7 + 8 rare = 24, x2 streak 4 = 48. Score 153 + 48 = 201. Game ends.
  playPerfectSplice(state);
  state.screen = SCREEN_END;
  state.timeLeft = 47; // 0:47 left on the clock when the last round landed
  return { screen: SCREEN_END };
}
