// Menjalankan ratusan game tanpa tampilan. Jalankan: node test/simulasi.mjs
import assert from 'node:assert/strict';
import { PAKET, URUTAN_PAKET, rapikanPaket } from '../js/soal.js';
import { mulai, langkah, pulihkan, tebakanBenar, ambilSoal, peringkat } from '../js/mesin.js';

// --- bank soal
let total = 0;
for (const p of Object.values(PAKET)) for (const j of ['lelang', 'penyusup', 'mungkin']) {
  const ids = p[j].map((o) => o.q || o.a + o.b); total += ids.length;
  assert.equal(new Set(ids).size, ids.length, 'soal ganda di ' + p.id);
  if (j === 'lelang') for (const o of p[j]) if (o.n) assert.equal(o.k.length, o.n, `kunci tidak sesuai jumlah: ${o.q} (${o.k.length} vs ${o.n})`);
  if (j === 'penyusup') for (const o of p[j]) { assert(!tebakanBenar(o.b, o.a, o.b) && !tebakanBenar(o.a, o.b, o.a), 'terlalu mirip ' + o.a); assert(tebakanBenar(o.a, o.a, o.b), o.a); }
}
for (const id of URUTAN_PAKET) console.log(id.padEnd(10), PAKET[id].lelang.length, PAKET[id].penyusup.length, PAKET[id].mungkin.length);
console.log('total', total);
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
  let { S, H, R } = mulai({ antrean: g % 3 ? ['mungkin', 'penyusup', 'lelang'] : ['lelang'], setelan: { durasi: 'pendek', paket, bukti: 30 }, pemain, papan: null, terpakai: new Set(), now });
  const input = {}; let k = 0;
  while (S.ph !== 'tamat') {
    assert(++k < 20000, 'macet di ' + S.ph);
    now += 250 + r(800);
    if (Math.random() < 0.02) { const u = 'u' + r(n); pemain[u].online = !pemain[u].online; }
    const u = S.ikut[r(n)], lain = S.ikut[r(n)];
    if (Math.random() < 0.5) {
      const v = { tawar: r(30) - 3, taruhan: r(2) ? 'ya' : 'tidak', bukti: u === S.d.maju ? undefined : { n: r(8) }, putusan: r(2) ? 'ya' : 'tidak', petunjuk: u === S.d.urut?.[S.d.giliran] ? 1 : ['bicara', 'diam'][r(2)], tuduh: lain, pilih: lain, tebak: r(2) ? H.kata : 'x' }[S.ph];
      if (S.ph !== 'bukti' || v) input[u] = { p: S.pid, v: v === undefined ? 1 : v, t: now };
    }
    const lama = S.ph;
    langkah(S, H, R, input, pemain, now);
    if (S.ph === 'hasil' && lama !== 'hasil' && S.game === 'penyusup') { for (const x of H.penyusup) S.d.tertuduh.includes(x) ? kena++ : lolos++; assert.equal(H.penyusup.length, n >= 7 ? 2 : 1); assert(S.d.tertuduh.length <= S.d.jml); }
    if (!['hasil', 'juara', 'tamat'].includes(S.ph) && S.game === 'penyusup') assert(!JSON.stringify(S).includes('"penyusup":['), 'identitas bocor');
    if (S.ph === 'taruhan') { assert(S.d.target <= (S.d.n || 25)); assert.notEqual(S.d.maju, S.d.istirahat); }
    S = pulihkan(fb(S)); H = fb(H); R = fb(R) || {};
    S.jumlah && assert(S.ronde <= S.jumlah);
  }
  tamat++;
  for (const x of S.d.urutan || []) assert(x.skor > 0 || x.hadiah === 0);
}
// --- aturan khusus
const siapkan = (g, n = 5) => { const pm = {}; for (let i = 0; i < n; i++) pm['u' + i] = { nama: 'P' + i, avatar: 'x', masuk: i, online: true }; const x = mulai({ antrean: [g], setelan: { durasi: 'pendek', paket: ['umum'], bukti: 30 }, pemain: pm, papan: null, terpakai: new Set(), now: 0 }); return { ...x, pm, inp: {}, t: 0, isi(u, v) { this.inp[u] = { p: this.S.pid, v, t: this.t }; }, jalan(d = 0) { this.t += d; langkah(this.S, this.H, this.R, this.inp, this.pm, this.t); }, sampai(ph) { let k = 0; while (this.S.ph !== ph) { assert(++k < 50); this.jalan(61000); } } }; };
function lelang(hitung, suara, sebelum = () => {}) {
  const g = siapkan('lelang'); g.sampai('tawar'); g.isi('u0', 5); g.sampai('bukti'); sebelum(g);
  hitung.forEach((n, i) => n !== null && g.isi('u' + (i + 1), { n })); g.jalan(100); assert.equal(g.S.ph === 'bukti' || g.S.ph === 'putusan', true);
  g.sampai('putusan'); suara.forEach((v, i) => v && g.isi('u' + (i + 1), v)); g.jalan(100); if (g.S.ph !== 'hasil') { assert(suara.some((v) => !v), 'terkunci padahal semua sudah memilih'); g.jalan(41000); } return g.S;
}
assert.equal(lelang([2, 1, 5, null], ['ya', 'ya', 'ya', 'tidak']).skor.u0, 5, 'juri lambat menghitung, tetapi mayoritas menyatakan berhasil');
assert.equal(lelang([5, 5, 5, 5], ['ya', 'ya', 'tidak', 'tidak']).d.ok, true, 'seri = berhasil');
assert.equal(lelang([3, 3, 3, 3], ['tidak', 'tidak', 'tidak', 'ya']).skor.u0, -5);
{ const S = lelang([null, null, null, null], [null, null, null, null]); assert(S.d.batal && S.skor.u0 === 0, 'tanpa juri = batal'); }
{ const g = siapkan('lelang'); g.sampai('tawar'); g.isi('u0', 5); g.sampai('bukti'); g.pm.u0.online = false; g.jalan(1000); assert.equal(g.S.ph, 'bukti', 'layar penantang mati tidak menghentikan pembuktian'); }
{ const g = siapkan('penyusup'); g.sampai('petunjuk'); const [a, b, c, d, e] = g.S.d.urut;
  g.jalan(31000); assert(g.S.d.diam[a], 'waktu habis = diam');
  g.isi(b, 1); g.jalan(100); assert(!g.S.d.diam[b]);
  for (const u of [a, b, d]) g.isi(u, 'bicara'); g.jalan(100); assert(!g.S.d.diam[c], 'lupa menekan, tetapi mayoritas mendengar');
  for (const u of [a, b, c]) g.isi(u, 'diam'); g.jalan(100); assert.equal(g.S.d.giliran, 3); g.isi(d, 1); g.jalan(100); assert(g.S.d.diam[d], 'mengaku bicara, tetapi mayoritas menyatakan diam');
  g.pm[e].online = false; g.jalan(100); assert(!g.S.d.diam[e], 'terputus tidak dihukum'); g.pm[e].online = true;
  for (const u of g.S.d.urut) { g.isi(g.S.d.urut[g.S.d.giliran], 1); g.jalan(100); } g.sampai('hasil'); assert.equal(g.S.d.dapat[a], (g.H.penyusup.includes(a) ? 4 : 0) - 5); }
console.log('aturan khusus: lolos');
assert.deepEqual(peringkat({ a: 5, b: 5, c: 1 }, ['a', 'b', 'c']).map((x) => x.ke), [1, 1, 3]);
console.log(`simulasi: ${tamat} game tamat; penyusup lolos ${lolos}, tertuduh ${kena}`);
