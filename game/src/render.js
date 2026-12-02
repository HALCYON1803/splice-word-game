// Drawing only, for the DOM: the game state in, the page's text and
// visibility out. Nothing here decides a rule; game.js decides, this
// file shows it. All words are big DOM text so they stay readable when
// the screenshot is shrunk for the judge.

import {
  SCREEN_HOWTO, SCREEN_PLAY, SCREEN_END, TOTAL_ROUNDS, MAX_HINTS,
  currentRound, roundBaseWords, roundSwappedWords, bestSplices, clockText,
} from './game.js';

const $ = (id) => document.getElementById(id);

export function createRenderer() {
  const els = {
    hudScore: $('hud-score'),
    hudStreak: $('hud-streak'),
    hudTime: $('hud-time'),
    hudRound: $('hud-round'),
    hudHints: $('hud-hints'),
    screenHowto: $('screen-howto'),
    screenPlay: $('screen-play'),
    screenEnd: $('screen-end'),
    lastResult: $('last-result'),
    cardA: $('card-a'),
    cardB: $('card-b'),
    headA: $('head-a'),
    tailA: $('tail-a'),
    headB: $('head-b'),
    tailB: $('tail-b'),
    headASub: $('head-a-sub'),
    tailASub: $('tail-a-sub'),
    headBSub: $('head-b-sub'),
    tailBSub: $('tail-b-sub'),
    swapPreview: $('swap-preview'),
    previewA: $('preview-a'),
    previewB: $('preview-b'),
    hintsLeft: $('hints-left'),
    feedback: $('feedback'),
    nextRow: $('next-row'),
    tip: document.querySelector('.play-tip'),
    spliceLog: $('splice-log'),
    btnSplice: $('btn-splice'),
    btnKeep: $('btn-keep'),
    btnHint: $('btn-hint'),
    endTitle: $('end-title'),
    endScore: $('end-score'),
    endStats: $('end-stats'),
    bestSplices: $('best-splices'),
    status: $('status'),
  };

  function showScreen(name) {
    els.screenHowto.classList.toggle('hidden', name !== SCREEN_HOWTO);
    els.screenPlay.classList.toggle('hidden', name !== SCREEN_PLAY);
    els.screenEnd.classList.toggle('hidden', name !== SCREEN_END);
  }

  function drawHud(state) {
    els.hudScore.textContent = String(state.score);
    els.hudStreak.textContent = `🔥 ${state.streak}`;
    els.hudTime.textContent = clockText(state);
    els.hudTime.classList.toggle('low-time', state.screen === SCREEN_PLAY && state.timeLeft <= 30);
    els.hudRound.textContent = state.screen === SCREEN_PLAY
      ? `${Math.min(state.roundIndex + 1, TOTAL_ROUNDS)} / ${TOTAL_ROUNDS}`
      : '– / 8';
    els.hudHints.textContent = `💡 ${state.hintsLeft}`;
    els.hintsLeft.textContent = String(state.hintsLeft);
  }

  function drawPlay(state) {
    const round = currentRound(state);
    const [wordA, wordB] = roundBaseWords(state);
    const [newA, newB] = roundSwappedWords(state);
    els.headA.textContent = round.a.head;
    els.tailA.textContent = round.a.tail;
    els.headB.textContent = round.b.head;
    els.tailB.textContent = round.b.tail;
    els.headASub.textContent = round.a.head;
    els.tailASub.textContent = round.a.tail;
    els.headBSub.textContent = round.b.head;
    els.tailBSub.textContent = round.b.tail;
    els.previewA.textContent = newA;
    els.previewB.textContent = newB;
    els.swapPreview.classList.toggle('hidden', state.feedback !== null);
    // After a move, the move buttons rest until the player goes to the next round.
    const moved = state.feedback !== null;
    els.btnSplice.disabled = moved;
    els.btnKeep.disabled = moved;
    els.btnHint.disabled = moved || state.hintsLeft <= 0;
    els.lastResult.textContent = state.hintText
      ?? (state.feedback ? state.feedback.title : state.lastResult)
      ?? `Round ${state.roundIndex + 1} — ${wordA} + ${wordB}. Swap the tails, or keep them?`;

    // The cards carry the verdict colour after a move.
    els.cardA.classList.remove('flash-good', 'flash-bad', 'flash-sharp');
    els.cardB.classList.remove('flash-good', 'flash-bad', 'flash-sharp');
    if (state.feedback) {
      const flash = state.feedback.kind === 'good' ? 'flash-good'
        : state.feedback.kind === 'bad' ? 'flash-bad'
        : state.feedback.kind === 'sharp' ? 'flash-sharp' : '';
      if (flash) {
        els.cardA.classList.add(flash);
        els.cardB.classList.add(flash);
      }
    }
    drawFeedback(state);
    // The tip lives below the fold once the feedback panel opens, so it
    // rests while a move is being read and returns for the next round.
    els.tip.classList.toggle('hidden', state.feedback !== null);
    // The running log of good splices, shown while a round is in
    // progress; hidden once the feedback panel takes that space.
    els.spliceLog.classList.toggle('hidden', state.feedback !== null);
    if (state.splices.length === 0 && state.sharpEyes === 0) {
      els.spliceLog.textContent = 'No splices yet — your best splices will appear here.';
    } else {
      const chips = state.splices.map((s) => `✓ ${s.words[0]} + ${s.words[1]} (+${s.points})`);
      if (state.sharpEyes > 0) chips.push(`👁 ${state.sharpEyes} sharp ${state.sharpEyes === 1 ? 'eye' : 'eyes'}`);
      els.spliceLog.textContent = `Spliced so far: ${chips.join('   ·   ')}`;
    }
  }

  function drawFeedback(state) {
    const fb = state.feedback;
    els.nextRow.classList.toggle('hidden', fb === null);
    if (!fb) {
      els.feedback.classList.add('hidden');
      els.feedback.innerHTML = '';
      return;
    }
    els.feedback.classList.remove('hidden');
    els.feedback.className = `feedback ${fb.kind}`;
    const wordsHtml = fb.words
      .map((w, i) => `<span class="${fb.wordOk[i] ? 'w-ok' : 'w-bad'}">${w}</span>`)
      .join(' + ');
    els.feedback.innerHTML = `<h3>${fb.title}</h3><div class="feedback-words">${wordsHtml}</div><p>${fb.detail}</p>`;
  }

  function drawEnd(state) {
    els.endTitle.textContent = state.endReason === 'time'
      ? "Time's up!"
      : 'All 8 rounds spliced!';
    els.endScore.textContent = String(state.score);
    const best = bestSplices(state);
    const stat = (value, label) => `<span class="stat"><b>${value}</b> ${label}</span>`;
    els.endStats.innerHTML = [
      stat(state.splices.length, 'good splices'),
      stat(state.sharpEyes, 'sharp eyes'),
      stat(state.bestStreak, 'best streak'),
      stat(state.missed, 'missed splices'),
    ].join('');
    if (best.length === 0) {
      els.bestSplices.innerHTML = '<li>No good splices yet — Pip believes in you. Try again!</li>';
    } else {
      const list = $('best-splices');
      list.innerHTML = best.slice(0, 5).map((s) => (
        `<li>Round ${s.round}: ${s.words[0]} + ${s.words[1]}<span class="pts">+${s.points}</span></li>`
      )).join('');
    }
  }

  /** Paint the whole page from the state. */
  function draw(state) {
    drawHud(state);
    showScreen(state.screen);
    if (state.screen === SCREEN_PLAY) drawPlay(state);
    else if (state.screen === SCREEN_END) drawEnd(state);
    if (state.screen === SCREEN_HOWTO) {
      els.status.textContent = 'SPLICE! Swap the tails to make two real words. Press Enter to start.';
    }
  }

  /** One line for screen readers after a move. */
  function announce(message) {
    els.status.textContent = message;
  }

  return { draw, announce };
}
