// Boot and the main loop: a fixed-step update (60 a second) and a draw
// every animation frame. The world starts on the title screen; a
// `?shot=` parameter stages a screenshot scene instead, by playing the
// real rules forward with the autopilot (see shots.js).

import { FIELD, STEP } from './config.js';
import { createWorld } from './world.js';
import { render } from './render.js';
import { bindInput } from './input.js';
import { createAudio } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const audio = createAudio();

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seed = shot ? 20261206 : (Date.now() % 2147483647);
const world = createWorld(seed);

if (shot) {
  stageShot(world, shot);
} else {
  bindInput(canvas, world, audio);
}

let last = performance.now();
let acc = 0;
let lastEvent = 0;

function frame(now) {
  const dt = Math.min(0.25, (now - last) / 1000);
  last = now;
  acc += dt;
  while (acc >= STEP) {
    acc -= STEP;
    const event = world.step(STEP);
    if (event !== lastEvent) {
      lastEvent = event;
      if (world.state.result === 'win') audio.win();
      else if (world.state.result === 'lose') audio.lose();
    }
  }
  render(ctx, world);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
