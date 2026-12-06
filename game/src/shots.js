// Stages the four screenshot scenes by playing the real rules forward
// with the autopilot (the same pattern as the kit starter's shots.js):
// no scene is faked, each one is a real game state reached by forging
// real compounds. The fixed seed makes every staging deterministic.

import { SHOT_SEED, STEP } from './config.js';

/** Advance the clock by `seconds` in fixed steps. */
function advance(world, seconds) {
  const steps = Math.round(seconds / STEP);
  for (let i = 0; i < steps; i += 1) world.step(STEP);
}

/**
 * Re-show the latest fusion as the result banner. Advancing the clock
 * ages the real banner out (it clears after 2.2 s), so the staged shot
 * rebuilds it from the forge log with a fresh age — still a real fusion
 * the game itself recorded, just kept on screen for the picture.
 */
function showLastFusion(world) {
  const last = world.state.log[0];
  if (!last) return;
  world.state.banner = {
    text: `${last.a} + ${last.b} = ${last.fused}`,
    sub: `+${last.points} points`,
    kind: 'forge',
    age: 0.4,
  };
}

export function stageShot(world, name) {
  if (name === 'start') {
    // Title screen: a fresh world, never started.
    return;
  }
  world.start();
  if (name === 'play') {
    // One compound forged, mid-game, banner still showing.
    world.autopilotForge();
    advance(world, 8);
    showLastFusion(world);
    return;
  }
  if (name === 'forge') {
    // Three compounds forged, log filling up, latest fusion on the banner.
    for (let i = 0; i < 3; i += 1) {
      world.autopilotForge();
      advance(world, 5);
    }
    showLastFusion(world);
    return;
  }
  if (name === 'done') {
    // A full winning run: forge all 8 compounds, then the end screen.
    for (let i = 0; i < 20 && !world.state.over; i += 1) {
      world.autopilotForge();
      advance(world, 0.5);
    }
    return;
  }
  // Unknown shot name: leave the title screen up.
  void SHOT_SEED;
}
