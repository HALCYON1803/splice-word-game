// Boot and the one loop: the clock ticks once a second, buttons and keys
// drive the moves, and the renderer paints what is there.
//
// ?shot=start|play|splice|end stages that scene instead of running the
// game, paints it twice and sets window.__shotReady for a screenshot.

import { createGame, startGame, doSplice, doKeep, useHint, nextRound, tickClock, SCREEN_HOWTO, SCREEN_PLAY, SCREEN_END } from './game.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const state = createGame();
const renderer = createRenderer();

function runShot(name) {
  const scene = stageShot(name, state);
  let painted = 0;
  function paint() {
    renderer.draw(state);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
  return scene;
}

function runGame() {
  renderer.draw(state);
  renderer.announce('SPLICE! Swap the tails to make two real words. Press Enter to start.');

  let clockTimer = null;
  function startClock() {
    if (clockTimer !== null) return;
    clockTimer = window.setInterval(() => {
      if (tickClock(state)) {
        window.clearInterval(clockTimer);
        clockTimer = null;
        renderer.draw(state);
        renderer.announce(`Game over. Score ${state.score}.`);
      } else {
        renderer.draw(state);
      }
    }, 1000);
  }

  function afterMove(feedback) {
    renderer.draw(state);
    if (feedback) renderer.announce(`${feedback.title} ${feedback.detail}`);
  }

  function onStart() {
    if (state.screen !== SCREEN_HOWTO && state.screen !== SCREEN_END) return;
    startGame(state);
    startClock();
    renderer.draw(state);
    renderer.announce('Playing. Round 1 of 8. Three minutes on the clock.');
  }

  function onSplice() {
    if (state.screen !== SCREEN_PLAY) return;
    afterMove(doSplice(state));
  }

  function onKeep() {
    if (state.screen !== SCREEN_PLAY) return;
    afterMove(doKeep(state));
  }

  function onHint() {
    if (state.screen !== SCREEN_PLAY) return;
    const tip = useHint(state);
    if (tip === null) return;
    state.hintText = `💡 Pip whispers: ${tip}`;
    renderer.announce(`Hint: ${tip}`);
    renderer.draw(state);
  }

  function onNext() {
    if (state.screen !== SCREEN_PLAY) return;
    if (nextRound(state)) {
      renderer.draw(state);
      if (state.screen === SCREEN_PLAY) {
        renderer.announce(`Round ${state.roundIndex + 1} of 8.`);
      } else {
        window.clearInterval(clockTimer);
        clockTimer = null;
        renderer.announce(`Game over. Score ${state.score}.`);
      }
    }
  }

  document.getElementById('btn-start').addEventListener('click', onStart);
  document.getElementById('btn-again').addEventListener('click', onStart);
  document.getElementById('btn-splice').addEventListener('click', onSplice);
  document.getElementById('btn-keep').addEventListener('click', onKeep);
  document.getElementById('btn-hint').addEventListener('click', onHint);
  document.getElementById('btn-next').addEventListener('click', onNext);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      if (state.screen === SCREEN_HOWTO || state.screen === SCREEN_END) onStart();
      else if (state.screen === SCREEN_PLAY && state.feedback) onNext();
      event.preventDefault();
    } else if (event.key === 's' || event.key === 'S') onSplice();
    else if (event.key === 'k' || event.key === 'K') onKeep();
    else if (event.key === 'h' || event.key === 'H') onHint();
    else if ((event.key === 'n' || event.key === 'N') && state.screen === SCREEN_PLAY && state.feedback) onNext();
  });

  // Leaving the tab pauses the clock rather than letting it run unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && clockTimer !== null) {
      window.clearInterval(clockTimer);
      clockTimer = null;
    } else if (!document.hidden && state.screen === SCREEN_PLAY && clockTimer === null) {
      startClock();
    }
  });
}

if (shot) runShot(shot);
else runGame();
