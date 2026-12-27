let ac = null; export let bisu = false;
try { bisu = localStorage.ta_bisu === '1'; } catch {}
export function gantiBisu() { bisu = !bisu; try { localStorage.ta_bisu = bisu ? '1' : ''; } catch {} }
export function bukaSuara() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch {} }
function nada(f, mulai, lama, tipe = 'triangle', v = 0.16) {
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + mulai;
  o.type = tipe; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + lama);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + lama);
}
const LAGU = {
  tik: () => nada(880, 0, 0.06, 'square', 0.05), ketuk: () => nada(520, 0, 0.07), fase: () => { nada(440, 0, 0.12); nada(660, 0.1, 0.18); },
  giliran: () => { nada(660, 0, 0.12); nada(880, 0.12, 0.12); nada(1100, 0.24, 0.25); }, menang: () => [523, 659, 784, 1047].forEach((f, i) => nada(f, i * 0.11, 0.3)),
  gagal: () => [392, 349, 311, 233].forEach((f, i) => nada(f, i * 0.16, 0.3, 'sawtooth', 0.08)),
};
const GETAR = { giliran: [80, 60, 160], ketuk: 15, menang: [60, 40, 60], gagal: 250, tik: 0, fase: 40 };
export function bunyi(n) { if (bisu) return; try { if (ac) LAGU[n](); if (GETAR[n]) navigator.vibrate && navigator.vibrate(GETAR[n]); } catch {} }
