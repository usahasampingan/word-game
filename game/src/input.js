// Mouse and keyboard input. Clicks are mapped from the page's pixels
// into the fixed 1280x720 logical field, then tested against the same
// rectangles render.js draws, so a click always hits what it looks like
// it hits.

import { FIELD, FORGE_BUTTON, HINT_BUTTON } from './config.js';
import { tileRect } from './render.js';

function toLogical(canvas, clientX, clientY) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (clientX - r.left) * (FIELD.width / r.width),
    y: (clientY - r.top) * (FIELD.height / r.height),
  };
}

function inside(p, r) {
  return p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
}

export function bindInput(canvas, world, audio) {
  canvas.addEventListener('click', (event) => {
    const s = world.state;
    const p = toLogical(canvas, event.clientX, event.clientY);
    if (s.screen === 'title') {
      audio.unlock();
      world.start();
      audio.click();
      return;
    }
    if (s.screen === 'done') {
      world.start();
      audio.click();
      return;
    }
    for (let i = 0; i < s.tray.length; i += 1) {
      if (inside(p, tileRect(i))) {
        world.select(s.tray[i]);
        audio.click();
        return;
      }
    }
    if (inside(p, FORGE_BUTTON)) {
      const event = world.forge();
      if (event === 1) audio.forge();
      else if (event === 2) audio.dud();
      return;
    }
    if (inside(p, HINT_BUTTON)) {
      if (world.hint() === 8) audio.hint();
    }
  });

  window.addEventListener('keydown', (event) => {
    const s = world.state;
    if (event.key === 'Enter') {
      if (s.screen === 'title' || s.screen === 'done') {
        audio.unlock();
        world.start();
        audio.click();
      }
      return;
    }
    if (event.key === 'm' || event.key === 'M') {
      audio.toggleMute();
      return;
    }
    if (s.screen !== 'play' || s.over) {
      if (event.key === 'r' || event.key === 'R') world.start();
      return;
    }
    if (event.key >= '1' && event.key <= '8') {
      const tile = s.tray[Number(event.key) - 1];
      if (tile) {
        world.select(tile);
        audio.click();
      }
    } else if (event.key === 'f' || event.key === 'F') {
      const ev = world.forge();
      if (ev === 1) audio.forge();
      else if (ev === 2) audio.dud();
    } else if (event.key === 'h' || event.key === 'H') {
      if (world.hint() === 8) audio.hint();
    } else if (event.key === 'Escape') {
      s.selected.forEach((t) => { t.selected = false; });
      s.selected = [];
    } else if (event.key === 'r' || event.key === 'R') {
      world.start();
    }
  });
}
