// The game's rules and state, with no drawing and no browser in it:
// the tray of word tiles, the deck, the forge, the clock, the score and
// the win/lose conditions. step() advances one fixed step. Nothing here
// knows about screens or sound; the caller reacts to what step returns.

import {
  HINT_COST, MAX_DUDS, MAX_HINTS, POINTS_PER_LETTER, TARGET_FORGES,
  TIMER_SECONDS, TRAY_SIZE, WIN_TIME_BONUS_PER_SECOND,
} from './config.js';
import { BASES, COMPOUNDS } from './words.js';
import { mulberry32, shuffled } from './random.js';

export const EVENT_FORGE = 1;
export const EVENT_DUD = 2;
export const EVENT_OVER = 4;
export const EVENT_HINT = 8;

let nextTileId = 1;

function makeTile(word) {
  const tile = { id: nextTileId, word, selected: false, hinted: false };
  nextTileId += 1;
  return tile;
}

/** Every valid ordered pair among the current tray tiles. */
function validPairs(tray) {
  const pairs = [];
  for (let i = 0; i < tray.length; i += 1) {
    for (let j = 0; j < tray.length; j += 1) {
      if (i === j) continue;
      const fused = COMPOUNDS[`${tray[i].word}+${tray[j].word}`];
      if (fused) pairs.push({ a: tray[i], b: tray[j], fused });
    }
  }
  return pairs;
}

export function createWorld(seed) {
  const random = mulberry32(seed);
  const state = {
    screen: 'title',
    tray: [],
    deck: [],
    selected: [],
    log: [],
    score: 0,
    forged: 0,
    duds: 0,
    hints: MAX_HINTS,
    timeLeft: TIMER_SECONDS,
    result: null, // 'win' | 'lose' | null
    resultReason: '',
    banner: null, // { text, kind: 'forge' | 'dud', age }
    hintPair: null,
    hintAge: 0,
    over: false,
  };

  function deal(count) {
    for (let i = 0; i < count; i += 1) {
      if (state.deck.length === 0) break;
      state.tray.push(makeTile(state.deck.pop()));
    }
  }

  // Guarantee the tray always holds at least one forgeable pair, so the
  // game can never stall: if none exists, swap one tile for the mate of
  // another tile on the tray.
  function ensurePair() {
    if (validPairs(state.tray).length > 0) return;
    for (const tile of state.tray) {
      for (const key of Object.keys(COMPOUNDS)) {
        const [first, second] = key.split('+');
        if (first === tile.word && state.deck.includes(second)) {
          const idx = state.tray.findIndex((t) => t.id !== tile.id);
          if (idx >= 0) {
            state.deck.splice(state.deck.indexOf(second), 1);
            state.deck.push(state.tray[idx].word);
            state.tray[idx] = makeTile(second);
            return;
          }
        }
        if (second === tile.word && state.deck.includes(first)) {
          const idx = state.tray.findIndex((t) => t.id !== tile.id);
          if (idx >= 0) {
            state.deck.splice(state.deck.indexOf(first), 1);
            state.deck.push(state.tray[idx].word);
            state.tray[idx] = makeTile(first);
            return;
          }
        }
      }
    }
  }

  function start() {
    nextTileId = 1;
    state.deck = shuffled(BASES, random);
    state.tray = [];
    state.selected = [];
    state.log = [];
    state.score = 0;
    state.forged = 0;
    state.duds = 0;
    state.hints = MAX_HINTS;
    state.timeLeft = TIMER_SECONDS;
    state.result = null;
    state.resultReason = '';
    state.banner = null;
    state.hintPair = null;
    state.over = false;
    state.screen = 'play';
    deal(TRAY_SIZE);
    ensurePair();
  }

  function end(result, reason) {
    if (state.over) return;
    state.over = true;
    state.result = result;
    state.resultReason = reason;
    state.screen = 'done';
    if (result === 'win') {
      state.score += Math.ceil(state.timeLeft) * WIN_TIME_BONUS_PER_SECOND;
    }
  }

  function select(tile) {
    if (state.over || state.screen !== 'play') return;
    tile.selected = !tile.selected;
    if (tile.selected) {
      state.selected.push(tile);
      if (state.selected.length > 2) {
        const dropped = state.selected.shift();
        dropped.selected = false;
      }
    } else {
      state.selected = state.selected.filter((t) => t.id !== tile.id);
    }
  }

  function forge() {
    if (state.over || state.screen !== 'play' || state.selected.length !== 2) return 0;
    const [a, b] = state.selected;
    const fused = COMPOUNDS[`${a.word}+${b.word}`];
    state.selected = [];
    a.selected = false;
    b.selected = false;
    state.hintPair = null;
    if (fused) {
      const points = fused.length * POINTS_PER_LETTER;
      state.score += points;
      state.forged += 1;
      state.log.unshift({ a: a.word, b: b.word, fused, points });
      state.banner = { text: `${a.word} + ${b.word} = ${fused}`, sub: `+${points} points`, kind: 'forge', age: 0 };
      state.tray = state.tray.filter((t) => t.id !== a.id && t.id !== b.id);
      deal(2);
      ensurePair();
      if (state.forged >= TARGET_FORGES) end('win', `Forged all ${TARGET_FORGES} compounds`);
      return EVENT_FORGE;
    }
    state.duds += 1;
    state.banner = { text: `${a.word} + ${b.word} is not a word`, sub: `Dud ${state.duds} of ${MAX_DUDS}`, kind: 'dud', age: 0 };
    if (state.duds >= MAX_DUDS) end('lose', `${MAX_DUDS} duds — the forge went cold`);
    return EVENT_DUD;
  }

  function hint() {
    if (state.over || state.screen !== 'play' || state.hints <= 0) return 0;
    const pairs = validPairs(state.tray);
    if (pairs.length === 0) return 0;
    const pair = pairs[Math.floor(random() * pairs.length)];
    state.hints -= 1;
    state.score = Math.max(0, state.score - HINT_COST);
    state.hintPair = [pair.a.id, pair.b.id];
    state.hintAge = 0;
    return EVENT_HINT;
  }

  /** One autopilot move: pick a valid pair and forge it. Used by shots.js. */
  function autopilotForge() {
    const pairs = validPairs(state.tray);
    if (pairs.length === 0 || state.over) return 0;
    const pair = pairs[0];
    select(pair.a);
    select(pair.b);
    return forge();
  }

  function step(dt) {
    if (state.screen !== 'play' || state.over) return 0;
    state.timeLeft -= dt;
    if (state.banner) {
      state.banner.age += dt;
      if (state.banner.age > 2.2) state.banner = null;
    }
    if (state.hintPair) {
      state.hintAge += dt;
      if (state.hintAge > 2.5) state.hintPair = null;
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      end('lose', 'Time ran out');
      return EVENT_OVER;
    }
    return 0;
  }

  return {
    state,
    start,
    select,
    forge,
    hint,
    step,
    autopilotForge,
    validPairs: () => validPairs(state.tray),
  };
}
