// Every tuning number and colour in one place. The playfield is a fixed
// 1280x720 logical area; the renderer scales it to the window, so no rule
// below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second. */
export const STEP = 1 / 60;

/** Seconds on the clock; forging TARGET compounds before it runs out wins. */
export const TIMER_SECONDS = 150;
export const TARGET_FORGES = 8;
export const MAX_DUDS = 3;
export const MAX_HINTS = 3;
export const HINT_COST = 15;
export const TRAY_SIZE = 8;

/** Points are 10 per letter of the fused word; winning adds 5 per second left. */
export const POINTS_PER_LETTER = 10;
export const WIN_TIME_BONUS_PER_SECOND = 5;

/** Fixed seed for the staged screenshots, so they render identically. */
export const SHOT_SEED = 20261206;

/** Tray grid geometry (shared by render and input so clicks match drawing). */
export const TRAY = { x: 80, y: 380, cols: 4, tileW: 200, tileH: 76, gapX: 24, gapY: 20 };
export const FORGE_SLOTS = { x: 390, y: 190, slotW: 200, slotH: 84, gap: 40 };
export const FORGE_BUTTON = { x: 900, y: 190, w: 220, h: 84 };
export const HINT_BUTTON = { x: 900, y: 290, w: 220, h: 48 };

export const PALETTE = {
  backdrop: '#14161d',
  panel: '#1d2029',
  panelEdge: '#333a4a',
  title: '#ffd166',
  accent: '#4fc3f7',
  accentDim: '#2a6f8f',
  good: '#7ee081',
  bad: '#ff6b6b',
  tile: '#2b3242',
  tileEdge: '#4a5468',
  tileSelected: '#ffd166',
  tileHint: '#7ee081',
  text: '#f2f4f8',
  muted: '#9aa3b2',
  log: '#c8d0dc',
};
