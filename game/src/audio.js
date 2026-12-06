// Tiny synthesized sound effects with WebAudio: no audio files, nothing
// loaded over the network. The context is created on the first user
// gesture (unlock), so the game never plays sound before it is allowed to.

export function createAudio() {
  let ctx = null;
  let muted = false;

  function unlock() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (err) {
        ctx = null;
      }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }

  function tone(freq, at, dur, type = 'sine', vol = 0.12) {
    if (!ctx || muted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, ctx.currentTime + at);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + at);
    osc.stop(ctx.currentTime + at + dur + 0.05);
  }

  return {
    unlock,
    toggleMute() { muted = !muted; },
    get muted() { return muted; },
    click() { tone(660, 0, 0.06, 'triangle', 0.08); },
    hint() { tone(880, 0, 0.08, 'sine', 0.08); tone(1174, 0.08, 0.1, 'sine', 0.08); },
    forge() { tone(523, 0, 0.12); tone(659, 0.09, 0.12); tone(784, 0.18, 0.2); },
    dud() { tone(160, 0, 0.25, 'sawtooth', 0.08); tone(110, 0.1, 0.3, 'sawtooth', 0.08); },
    win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.12, 0.25)); },
    lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.15, 0.3, 'triangle', 0.1)); },
  };
}
