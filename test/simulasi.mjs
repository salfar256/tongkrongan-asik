// Menjalankan ratusan game tanpa tampilan. Jalankan: node test/simulasi.mjs
import assert from 'node:assert/strict';
import { JENIS, PAKET, URUTAN_PAKET, rapikanPaket, bacaLelang } from '../js/soal.js';
import { mulai, langkah, pulihkan, tebakanBenar, ambilSoal, peringkat } from '../js/mesin.js';

// --- bank soal
let total = 0;
for (const p of Object.values(PAKET)) for (const j of JENIS) {
  const ids = p[j].map((o) => o.q || (o.w ? o.w.join() : o.kat + o.a)); total += ids.length;
  assert.equal(new Set(ids).size, ids.length, 'soal ganda di ' + p.id);
  if (j === 'lelang') for (const o of p[j]) { assert(o.k.length >= 4 && o.n === o.k.length, 'kunci kurang: ' + o.q); assert.equal(new Set(o.k).size, o.n, 'kunci ganda: ' + o.q); }
  if (j === 'sapu') for (const o of p[j]) assert(o.j.length >= 5 && !o.j.some((x) => o.k.includes(x)), 'jebakan: ' + o.q);
  if (j === 'siapa') for (const o of p[j]) assert(o.p.length === 5 && o.l.length >= 5 && !o.l.includes(o.a), 'sosok: ' + o.a);
  if (j === 'penyusup') for (const o of p[j]) assert(o.w.length === 5 && new Set(o.w).size === 5, 'kelompok kata: ' + o.w);
}
for (const id of URUTAN_PAKET) console.log(id.padEnd(10), PAKET[id].lelang.length, PAKET[id].penyusup.length, PAKET[id].mungkin.length, 'siapa', PAKET[id].siapa.length, 'sapu', PAKET[id].sapu.length);
console.log('total', total);
assert.deepEqual(bacaLelang('A # x; y\nB\nC ## contoh\nD#2#p;q'), [{ q: 'A', n: 2, k: ['x', 'y'] }, { q: 'D', n: 2, k: ['p', 'q'] }]);
assert(tebakanBenar('mubtada', "mubtada'", 'khabar')); assert(tebakanBenar('zikir', 'dzikir', 'shalawat')); assert(!tebakanBenar('', 'kopi')); assert(!tebakanBenar('teh', 'kopi', 'teh'));
assert.equal(ambilSoal('mungkin', ['pai'], 999).length, PAKET.pai.mungkin.length);
assert.deepEqual(rapikanPaket(['umum', 'nahwu', 'fiqh', 'hilang']), ['umum', 'pai']);
assert(new Set(ambilSoal('lelang', ['pai'], 8).map((o) => o.bidang)).size >= 8);
console.log('bidang PAI:', PAKET.pai.bidang.join(', '));

// --- simulasi, setiap langkah melewati "Firebase tiruan" yang membuang nilai kosong
const fb = (x) => { if (x === null || typeof x !== 'object') return x; const o = Array.isArray(x) ? [] : {}; let n = 0; for (const [k, v] of Object.entries(x)) { const w = fb(v); if (w !== null && w !== undefined) { o[k] = w; n++; } } return n ? o : null; };
const r = (n) => Math.floor(Math.random() * n);
let lolos = 0, kena = 0, tamat = 0;
for (let g = 0; g < 600; g++) {
  const n = 3 + r(6), pemain = {}; for (let i = 0; i < n; i++) pemain['u' + i] = { nama: 'P' + i, avatar: 'x', masuk: i, online: true };
  let now = 1e6; const paket = URUTAN_PAKET.filter(() => r(2)); if (!paket.length) paket.push('umum');
  let { S, H, R } = mulai({ antrean: g % 3 ? ['mungkin', 'siapa', 'penyusup', 'sapu', 'lelang'] : [['lelang'], ['sapu'], ['siapa']][g % 9 / 3], setelan: { durasi: 'pendek', paket, bukti: 30 }, pemain, papan: null, terpakai: new Set(), now });
  const input = {}; let k = 0;
  while (S.ph !== 'tamat') {
    assert(++k < 20000, 'macet di ' + S.ph);
    now += 250 + r(800);
    if (Math.random() < 0.02) { const u = 'u' + r(n); pemain[u].online = !pemain[u].online; }
    const u = S.ikut[r(n)], lain = S.ikut[r(n)];
    if (Math.random() < 0.5) {
      const v = { siapa: S.d.opsi && S.d.opsi[r(S.d.opsi.length)], sapu: r(16), tawar: r(30) - 3, taruhan: r(2) ? 'ya' : 'tidak', bukti: u === S.d.maju ? undefined : { n: 1, c: [r(8), r(8)] }, putusan: r(2) ? 'ya' : 'tidak', petunjuk: u === S.d.urut?.[S.d.giliran] ? 1 : undefined, tuduh: lain, pilih: lain, tebak: r(2) ? H.kata : 'x' }[S.ph];
      if (S.ph !== 'bukti' || v) input[u] = { p: S.pid, v: v === undefined ? 1 : v, t: now };
    }
    const lama = S.ph;
    langkah(S, H, R, input, pemain, now);
    if (S.ph === 'hasil' && lama !== 'hasil' && S.game === 'penyusup') { for (const x of H.penyusup) S.d.tertuduh.includes(x) ? kena++ : lolos++; assert.equal(H.penyusup.length, n >= 7 ? 2 : 1); assert(S.d.tertuduh.length <= S.d.jml); }
    if (!['hasil', 'juara', 'tamat'].includes(S.ph) && S.game === 'penyusup') assert(!JSON.stringify(S).includes('"penyusup":['), 'identitas bocor');
    if (S.ph === 'taruhan') { assert(S.d.target <= (S.d.n || 25)); assert.notEqual(S.d.maju, S.d.istirahat); }
    if (['siapa', 'sapu'].includes(S.ph)) assert(!('jawaban' in S.d) && !('benar' in S.d) && !('jawab' in S.d && Object.keys(S.d.jawab).length), 'kunci bocor');
    S = pulihkan(fb(S)); H = fb(H); R = fb(R) || {};
    S.jumlah && assert(S.ronde <= S.jumlah);
  }
  tamat++;
  for (const x of S.d.urutan || []) assert(x.skor > 0 || x.hadiah === 0);
}
// --- aturan khusus
const siapkan = (g, n = 5) => { const pm = {}; for (let i = 0; i < n; i++) pm['u' + i] = { nama: 'P' + i, avatar: 'x', masuk: i, online: true }; const x = mulai({ antrean: [g], setelan: { durasi: 'pendek', paket: ['umum'], bukti: 30 }, pemain: pm, papan: null, terpakai: new Set(), now: 0 }); if (g === 'lelang') x.H.soal.lelang[0] = { ...PAKET.umum.lelang.find((o) => o.q.includes('planet')), paket: 'Umum', kunci: 'x' }; return { ...x, pm, inp: {}, t: 0, isi(u, v) { this.inp[u] = { p: this.S.pid, v, t: this.t }; }, jalan(d = 0) { this.t += d; langkah(this.S, this.H, this.R, this.inp, this.pm, this.t); }, sampai(ph) { let k = 0; while (this.S.ph !== ph) { assert(++k < 50); this.jalan(61000); } } }; };
function lelang(hitung, suara, sebelum = () => {}) {
  const g = siapkan('lelang'); g.sampai('tawar'); g.isi('u0', 5); g.sampai('bukti'); sebelum(g);
  hitung.forEach((n, i) => n !== null && g.isi('u' + (i + 1), { n, c: Array.from({ length: n }, (_, x) => x) })); g.jalan(100); assert.equal(g.S.ph === 'bukti' || g.S.ph === 'putusan', true);
  g.sampai('putusan'); suara.forEach((v, i) => v && g.isi('u' + (i + 1), v)); g.jalan(100); if (g.S.ph !== 'hasil') { assert(suara.some((v) => !v), 'terkunci padahal semua sudah memilih'); g.jalan(41000); } return g.S;
}
assert.equal(lelang([2, 1, 5, null], ['ya', 'ya', 'ya', 'tidak']).skor.u0, 5, 'juri lambat menghitung, tetapi mayoritas menyatakan berhasil');
assert.equal(lelang([5, 5, 5, 5], ['ya', 'ya', 'tidak', 'tidak']).d.ok, true, 'seri = berhasil');
assert.equal(lelang([3, 3, 3, 3], ['tidak', 'tidak', 'tidak', 'ya']).skor.u0, -5);
{ const S = lelang([null, null, null, null], [null, null, null, null]); assert(S.d.batal && S.skor.u0 === 0, 'tanpa juri = batal'); }
{ const g = siapkan('lelang'); g.sampai('tawar'); g.isi('u0', 5); g.sampai('bukti'); g.pm.u0.online = false; g.jalan(1000); assert.equal(g.S.ph, 'bukti', 'layar penantang mati tidak menghentikan pembuktian'); }
{ const g = siapkan('penyusup'); g.sampai('petunjuk'); const [a, b, c, d, e] = g.S.d.urut;
  g.jalan(31000); assert.equal(g.S.skor[a], -5, 'langsung dipotong');
  for (const u of [a, c, d, e]) g.isi(u, 'apa saja'); g.jalan(100); assert.equal(g.S.d.giliran, 1, 'pemain lain tidak bisa mengakhiri giliran');
  g.isi(b, 1); g.jalan(100); assert.equal(g.S.skor[b], 0); g.isi(c, 1); g.jalan(100); g.isi(d, 1); g.jalan(100);
  g.pm[e].online = false; g.jalan(100); assert.equal(g.S.skor[e], 0, 'terputus tidak dihukum'); g.pm[e].online = true;
  g.jalan(31000); assert.equal(g.S.skor[a], -10, 'putaran kedua dihitung lagi');
  for (const u of [b, c, d, e]) { g.isi(u, 1); g.jalan(100); } g.sampai('hasil'); assert.equal(g.S.d.dapat[a], (g.H.penyusup.includes(a) ? 4 : 0) - 10); }
{ const S = lelang([4, 3, 2, 1], ['ya', 'ya', 'ya', 'ya']); assert.deepEqual(S.d.tik, [0, 1, 2], 'jawaban diakui jika ditandai dua juri'); }
{ const g = siapkan('penyusup'); g.sampai('kata'); const x = g.H.penyusup[0]; assert.equal(g.H.pilihan.length, 4); assert(g.H.pilihan.includes(g.H.kata) && !g.H.pilihan.includes(g.H.kataP)); g.sampai('tuduh'); for (const u of g.S.ikut) g.isi(u, u === x ? g.S.ikut.find((y) => y !== x) : x); g.jalan(100); assert.equal(g.S.ph, 'tebak'); assert.equal(g.S.d.opsi.length, 4); g.isi(x, g.H.kata); const awal = g.S.skor[x]; g.jalan(100); assert.equal(g.S.skor[x], awal + 3); }
{ const g = siapkan('siapa'); g.sampai('siapa'); const b = g.H.soal.siapa[0].a, x = g.S.d.opsi.find((o) => o !== b); assert.equal(g.S.d.opsi.length, 6);
  g.isi('u0', b); g.isi('u1', x); g.jalan(100); g.isi('u1', b); g.jalan(9000); assert.equal(g.S.d.petunjuk.length, 2); g.isi('u2', b); g.jalan(100); for (let i = 0; i < 3; i++) g.jalan(9000); assert.equal(g.S.d.petunjuk.length, 5); g.isi('u3', b); g.jalan(100); g.jalan(12000);
  assert.equal(g.S.ph, 'hasil'); assert.deepEqual(['u0', 'u1', 'u2', 'u3', 'u4'].map((u) => g.S.skor[u]), [5, 0, 4, 1, 0]); }
{ const g = siapkan('sapu', 3); g.sampai('sapu'); const pilih = (ok) => g.S.d.kotak.findIndex((x, i) => g.H.benar.includes(x) === ok && !(g.S.d.buka || {})['k' + i]); const [a, b, c] = g.S.d.urut;
  g.isi(b, pilih(true)); g.jalan(100); assert.equal(g.S.d.ke, 0, 'bukan gilirannya'); g.isi(a, pilih(true)); g.jalan(100); assert.equal(g.S.skor[a], 1); g.isi(b, pilih(false)); g.jalan(100); assert(g.S.d.gugur[b]); g.jalan(16000); assert(g.S.d.gugur[c]); assert.equal(g.S.ph, 'hasil'); assert.equal(g.S.skor[a], 4); }
{ const fs = await import('node:fs'); const b = (f, r) => fs.readFileSync(new URL(f, import.meta.url), 'utf8').match(r)[1]; assert.equal(b('../js/app.js', /VERSI = (\d+)/), b('../sw.js', /tongkrongan-(\d+)/), 'versi app.js dan sw.js harus sama'); }
console.log('aturan khusus: lolos');
assert.deepEqual(peringkat({ a: 5, b: 5, c: 1 }, ['a', 'b', 'c']).map((x) => x.ke), [1, 1, 3]);
console.log(`simulasi: ${tamat} game tamat; penyusup lolos ${lolos}, tertuduh ${kena}`);
