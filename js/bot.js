// Bot untuk mode latihan: mengisi pilihan secara acak dengan jeda manusiawi.
import { targetTawar } from './mesin.js';
const r = (n) => Math.floor(Math.random() * n);
export const BOT = [['b1', 'Andi', '🐯'], ['b2', 'Budi', '🐸'], ['b3', 'Citra', '🦊'], ['b4', 'Dedi', '🐼'], ['b5', 'Eko', '🐙']];

export function jalankanBot(be, kode, cepat = 1) {
  const root = 'rooms/' + kode; let S = null; const jadwal = new Set(); const timer = [];
  const kirim = (u, pid, v) => { if (S && S.pid === pid) be.set(`${root}/input/${u}`, { p: pid, v, t: be.now() }); };
  const lepas = be.on(root + '/state', (s) => {
    S = s; if (!s) { jadwal.clear(); return; }
    const kunci = s.pid + s.ph; if (jadwal.has(kunci)) return; jadwal.add(kunci);
    const pid = s.pid, d = s.d || {};
    const nanti = (u, v, dari = 1500, acak = 4000) => timer.push(setTimeout(() => kirim(u, pid, typeof v === 'function' ? v() : v), (dari + r(acak)) / cepat));
    for (const [u] of BOT) {
      if (!s.ikut.includes(u)) continue;
      const lain = s.ikut.filter((x) => x !== u);
      switch (s.ph) {
        case 'intro': nanti(u, 1, 500, 2000); break;
        case 'kata': case 'diskusi': nanti(u, 1, s.ph === 'diskusi' ? 9000 : 1500); break;
        case 'tawar': if (u !== d.istirahat) nanti(u, 1 + r(Math.min(9, targetTawar(d)))); break;
        case 'taruhan': if (u !== d.maju) nanti(u, r(2) ? 'ya' : 'tidak'); break;
        case 'bukti': if (u !== d.maju) for (let i = 1; i <= Math.min(d.target, 10); i++) timer.push(setTimeout(() => kirim(u, pid, { n: i, c: Array.from({ length: i }, (_, x) => x) }), (i * 2400 + r(900)) / cepat)); break;
        case 'putusan': if (u !== d.maju) nanti(u, (d.sah || 0) >= d.target ? 'ya' : 'tidak', 2500, 3000); break;
        case 'petunjuk': if (d.urut[d.giliran] === u) nanti(u, 1, 2500, 2000); break;
        case 'tuduh': case 'pilih': nanti(u, lain[r(lain.length)]); break;
        case 'tebak': if ((d.penebak || []).includes(u)) nanti(u, d.opsi ? d.opsi[r(d.opsi.length)] : 'entahlah', 2500); break;
        case 'siapa': be.get(root + '/host').then((h) => { const b = h.soal.siapa[s.ronde - 1].a; nanti(u, () => (Math.random() < 0.55 ? b : d.opsi[r(d.opsi.length)]), 5000, 38000); }); break;
        case 'sapu': if (d.urut[d.ke] === u) be.get(root + '/host').then((h) => { const buka = d.buka || {}, c = d.kotak.map((x, i) => i).filter((i) => !buka['k' + i]), b = c.filter((i) => h.benar.includes(d.kotak[i])); const p = Math.random() < 0.8 ? b : c; nanti(u, p[r(p.length)], 2000, 3000); }); break;
        case 'peran': nanti(u, 1, 2500, 3000); break;
        case 'bela': if (d.urut[d.ke] === u) nanti(u, 1, 5000, 4000); break;
        case 'kursi': nanti(u, { ok: true, c: lain.sort(() => Math.random() - 0.5).slice(0, d.kursi) }, 4000, 5000); break;
        case 'ulang': { const c = d.seri.filter((x) => x !== u); nanti(u, { ok: true, c: c.length ? [c[r(c.length)]] : [] }, 2500, 3000); break; }
        case 'hasil': case 'juara': if (Math.random() < 0.34) nanti(u, 1, 9000, 6000); break;
      }
    }
  });
  return () => { lepas(); timer.forEach(clearTimeout); };
}
