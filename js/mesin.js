// MESIN GAME. Berjalan di HP pembuat room; HP lain hanya mengirim pilihan.
// Tidak menyentuh tampilan, sehingga bisa diuji langsung lewat Node (test/simulasi.mjs).
import { PAKET, TERKUNCI } from './soal.js';
import { kunciGambar } from './gambar.js';

export const NAMA_GAME = { lelang: 'Lelang Nekat', penyusup: 'Penyusup', mungkin: 'Paling Mungkin', siapa: 'Siapa Aku?', sapu: 'Sapu Bersih', rebutan: 'Rebutan Selamat' };
export const URUTAN_GAME = ['mungkin', 'siapa', 'penyusup', 'sapu', 'rebutan', 'lelang'];
export const JEDA_PETUNJUK = 9;
export const RONDE = {
  pendek: { mungkin: 3, siapa: 4, penyusup: 2, sapu: 2, rebutan: 2, lelang: 3 },
  normal: { mungkin: 5, siapa: 7, penyusup: 3, sapu: 3, rebutan: 3, lelang: 5 },
  panjang: { mungkin: 8, siapa: 12, penyusup: 5, sapu: 5, rebutan: 4, lelang: 8 },
};
export const BATAS_TAWAR = 20;
const HADIAH = [5, 3, 2, 1];
const D = 1000;

export const acak = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Longgar terhadap ejaan: "mubtada'" = "mubtada", "dzikir" = "zikir", "sholat" = "salat"
export function rapikan(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '')
    .replace(/sy|sh/g, 's').replace(/dz|zh/g, 'z').replace(/dh/g, 'd').replace(/ts|th/g, 't').replace(/kh/g, 'h').replace(/q/g, 'k').replace(/o/g, 'u')
    .replace(/(.)\1+/g, '$1');
}
function jarak(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; }
  return p[b.length];
}
// Kata milik penyusup sendiri tidak pernah dianggap benar (mis. "taubat" vs "tobat" aman, "makmum" vs "imam" salah).
export function tebakanBenar(tebak, jawab, kataSendiri = '') {
  const t = rapikan(tebak), j = rapikan(jawab), s = rapikan(kataSendiri);
  if (!t || t === s) return false;
  if (t === j) return true;
  return j.length >= 6 && jarak(t, j) <= 1 && jarak(t, s) > jarak(t, j);
}

// Urutan acak yang bergiliran antar-bidang, supaya bidang bersoal banyak tidak mendominasi.
function selangSeling(a) {
  const g = {}; for (const o of acak(a)) (g[o.bidang || ''] = g[o.bidang || ''] || []).push(o);
  const h = []; let k = acak(Object.values(g));
  while (k.length) { for (const x of k) h.push(x.pop()); k = acak(k.filter((x) => x.length)); }
  return h;
}

export function ambilSoal(jenis, paketIds, jumlah, terpakai = new Set(), sendiri = []) {
  // Bergiliran antar-paket supaya paket kecil tidak tenggelam oleh paket besar.
  const kunci = (o) => jenis + ':' + (o.q || (o.w ? o.w.join('|') : o.kat + '|' + o.a));
  const kolam = paketIds.map((id) => {
    const p = id === 'sendiri' ? { nama: 'Soal Sendiri', [jenis]: sendiri } : PAKET[id];
    return p ? { nama: p.nama, isi: selangSeling(p[jenis] || []) } : { isi: [] };
  }).filter((k) => k.isi.length);
  const hasil = [], sudah = new Set();
  for (const boleh of [(k) => !terpakai.has(k), () => true]) {
    let maju = true;
    while (hasil.length < jumlah && maju) {
      maju = false;
      for (const k of acak(kolam)) {
        if (hasil.length >= jumlah) break;
        const i = k.isi.findIndex((o) => { const x = kunci(o); return !sudah.has(x) && boleh(x); });
        if (i < 0) continue;
        const [o] = k.isi.splice(i, 1);
        sudah.add(kunci(o)); hasil.push({ ...o, paket: o.bidang ? k.nama + ' · ' + o.bidang : k.nama, kunci: kunci(o) }); maju = true;
      }
    }
  }
  return acak(hasil);
}

export function mulai({ antrean, setelan, pemain, papan, terpakai, sendiri, now }) {
  const r = RONDE[setelan.durasi] || RONDE.normal;
  const uids = Object.keys(pemain).filter((u) => pemain[u].online !== false).sort((a, b) => (pemain[a].masuk || 0) - (pemain[b].masuk || 0));
  const soal = {};
  for (const g of antrean) soal[g] = ambilSoal(g, setelan.paket, r[g], terpakai, (sendiri || {})[g] || []);
  antrean = antrean.filter((g) => soal[g].length);
  if (!antrean.length) return null;
  const S = {
    antrean, gi: 0, ikut: uids, nama: {}, papan: papan || {}, stat: {}, bukti: +setelan.bukti || 30, pid: 0, now,
  };
  for (const u of uids) { S.nama[u] = { nama: pemain[u].nama, avatar: pemain[u].avatar }; S.papan[u] = S.papan[u] || 0; S.stat[u] = { nekat: 0, bual: 0, lolos: 0, jeli: 0, dipilih: 0, tahu: 0, sapu: 0, selamat: 0 }; }
  const H = { soal };
  const R = {};
  bukaGame(S, now);
  return { S, H, R };
}

function fase(S, ph, detik, now, tahanPid) {
  S.ph = ph; if (!tahanPid) S.pid++;
  S.mulai = now; S.batas = detik ? now + detik * D : 0; S.siap = {};
}
function bukaGame(S, now) {
  S.game = S.antrean[S.gi]; S.ronde = 0; S.skor = {}; S.d = {};
  for (const u of S.ikut) S.skor[u] = 0;
  fase(S, 'intro', 15, now);
}

function bukaRonde(S, H, R, now) {
  S.ronde++;
  const soal = H.soal[S.game][S.ronde - 1];
  S.jumlah = H.soal[S.game].length;
  for (const k of Object.keys(R)) delete R[k];
  S.d = { paket: soal.paket };
  if (S.game === 'lelang') {
    S.d.q = soal.q; if (soal.n) S.d.n = soal.n;
    if (H.beruntun >= 2 && H.terakhir) S.d.istirahat = H.terakhir;
    fase(S, 'tawar', 30, now);
  } else if (S.game === 'penyusup') {
    const jml = S.ikut.length >= 7 ? 2 : 1;
    const urut = acak(S.ikut);
    H.penyusup = acak(S.ikut).slice(0, jml);
    [H.kata, H.kataP] = acak(soal.w);
    H.pilihan = acak(soal.w.filter((x) => x !== H.kataP));
    for (const u of S.ikut) R[u] = { kata: H.penyusup.includes(u) ? H.kataP : H.kata };
    Object.assign(S.d, { jml, urut, giliran: 0, putaran: 1, putaranMax: S.ikut.length <= 6 ? 2 : 1 });
    fase(S, 'kata', 20, now);
  } else if (S.game === 'siapa') {
    H.jawab = {};
    Object.assign(S.d, { kat: soal.kat, petunjuk: [soal.p[0]], opsi: acak([soal.a, ...acak(soal.l).slice(0, 5)]) });
    fase(S, 'siapa', JEDA_PETUNJUK, now);
  } else if (S.game === 'sapu') {
    // Papan 12 atau 16 kotak: sebagian benar, sisanya jebakan. Kuncinya hanya disimpan di H.
    const total = soal.k.length > 6 ? 16 : 12, benar = acak(soal.k).slice(0, 9), salah = acak(soal.j).slice(0, total - benar.length);
    const kotak = acak([...benar, ...salah]);
    H.benar = benar;
    Object.assign(S.d, { q: soal.q, kotak, jumlah: benar.length, sisa: benar.length, urut: acak(S.ikut), ke: 0 });
    fase(S, 'sapu', 20, now);
  } else if (S.game === 'rebutan') {
    const r = acak(soal.r), peran = {}; S.ikut.forEach((u, i) => { peran[u] = r[i]; });
    H.pilih = {};
    Object.assign(S.d, { q: soal.q, peran, urut: acak(S.ikut), ke: 0, kursi: kursiSelamat(S.ikut.length) });
    fase(S, 'peran', 20, now);
  } else {
    S.d.q = soal.q;
    fase(S, 'pilih', 20, now);
  }
}

const tambah = (S, u, n) => { S.skor[u] = (S.skor[u] || 0) + n; S.d.dapat = S.d.dapat || {}; S.d.dapat[u] = (S.d.dapat[u] || 0) + n; };
export const DENDA_DIAM = 5;
export const kursiSelamat = (n) => Math.max(1, Math.floor(n / 2));
export const targetTawar = (d) => Math.min(d.n || BATAS_TAWAR, BATAS_TAWAR + 5);

export function peringkat(skor, uids) {
  const u = [...uids].sort((a, b) => (skor[b] || 0) - (skor[a] || 0));
  return u.map((x) => ({ u: x, skor: skor[x] || 0, ke: u.findIndex((y) => (skor[y] || 0) === (skor[x] || 0)) + 1 }));
}

// Satu langkah. Mengembalikan true jika ada yang berubah. S, H, R diubah langsung.
export function langkah(S, H, R, input, pemain, now) {
  const inp = (u) => { const i = input && input[u]; return i && i.p === S.pid ? i.v : undefined; };
  const jam = (u) => (input && input[u] && input[u].t) || 0;
  const on = (u) => pemain[u] && pemain[u].online !== false;
  const hadir = S.ikut.filter(on);
  const habis = S.batas && now >= S.batas;
  let ubah = false;
  const tandai = (uids) => { for (const u of uids) if (inp(u) !== undefined && !S.siap[u]) { S.siap[u] = true; ubah = true; } };
  const semua = (uids) => { const h = uids.filter(on); return h.length > 0 && h.every((u) => inp(u) !== undefined); };
  const separuh = () => S.ikut.filter((u) => on(u) && inp(u) !== undefined).length > hadir.length / 2;

  switch (S.ph) {
    case 'intro':
      tandai(S.ikut);
      if (habis || semua(S.ikut)) { if (S.game === 'lelang') { H.terakhir = ''; H.beruntun = 0; } bukaRonde(S, H, R, now); return true; }
      return ubah;

    // ---------- LELANG NEKAT ----------
    case 'tawar': {
      const boleh = S.ikut.filter((u) => u !== S.d.istirahat);
      tandai(boleh);
      if (!(habis || semua(boleh))) return ubah;
      const max = targetTawar(S.d);
      const t = boleh.filter((u) => inp(u) !== undefined).map((u) => ({ u, n: Math.max(0, Math.min(max, Math.floor(+inp(u)) || 0)), t: jam(u) })).sort((a, b) => b.n - a.n || a.t - b.t);
      S.d.tawar = t.map(({ u, n }) => ({ u, n }));
      const juara = t.find((x) => x.n > 0 && on(x.u));
      if (!juara) { S.d.lewat = true; H.beruntun = 0; H.terakhir = ''; fase(S, 'hasil', 12, now); return true; }
      H.beruntun = H.terakhir === juara.u ? H.beruntun + 1 : 1; H.terakhir = juara.u;
      S.d.maju = juara.u; S.d.target = juara.n;
      fase(S, 'taruhan', 15, now);
      return true;
    }
    case 'taruhan': {
      const p = S.ikut.filter((u) => u !== S.d.maju);
      tandai(p);
      if (!(habis || semua(p))) return ubah;
      H.taruhan = {}; for (const u of p) { const v = inp(u); if (v === 'ya' || v === 'tidak') H.taruhan[u] = v; }
      const k = H.soal.lelang[S.ronde - 1];
      for (const u of p) R[u] = { kunci: k.k };
      fase(S, 'siap', 4, now);
      return true;
    }
    case 'siap': if (habis) { S.d.sah = 0; fase(S, 'bukti', S.bukti, now); return true; } return false;
    case 'bukti': {
      // Juri menandai jawaban pada daftar kunci. Jawaban diakui jika ditandai minimal dua juri (satu jika yang menandai kurang dari tiga).
      const n = H.soal.lelang[S.ronde - 1].k.length;
      const isi = S.ikut.filter((u) => u !== S.d.maju).map(inp).filter((v) => v && v.c).map((v) => new Set(Object.values(v.c))).filter((c) => c.size);
      const perlu = isi.length >= 3 ? 2 : 1, tik = [];
      for (let i = 0; i < n; i++) if (isi.filter((c) => c.has(i)).length >= perlu) tik.push(i);
      if (JSON.stringify(tik) !== JSON.stringify(S.d.tik || [])) { S.d.tik = tik; S.d.sah = tik.length; ubah = true; }
      const sah = tik.length;
      if (habis || inp(S.d.maju) === 'stop' || sah >= S.d.target) { fase(S, 'putusan', 40, now); return true; }
      return ubah;
    }
    case 'putusan': {
      // Hasil ditentukan suara juri, bukan hitungan ketukan. Seri = berhasil. Tanpa suara dan hitungan kurang = ronde batal.
      const juri = S.ikut.filter((u) => u !== S.d.maju);
      tandai(juri);
      if (!(habis || semua(juri))) return ubah;
      const suara = {}; for (const u of juri) { const v = inp(u); if (v === 'ya' || v === 'tidak') suara[u] = v; }
      const n = Object.values(suara), ya = n.filter((v) => v === 'ya').length;
      S.d.putusan = suara;
      const k = H.soal.lelang[S.ronde - 1]; S.d.kunci = k.k;
      if (!n.length && S.d.sah < S.d.target) { S.d.batal = true; fase(S, 'hasil', 25, now); return true; }
      const ok = n.length ? ya >= n.length - ya : true;
      S.d.ok = ok; tambah(S, S.d.maju, ok ? S.d.target : -S.d.target);
      S.stat[S.d.maju][ok ? 'nekat' : 'bual']++;
      S.d.taruhan = H.taruhan || {};
      for (const [u, v] of Object.entries(S.d.taruhan)) if ((v === 'ya') === ok) tambah(S, u, 2);
      fase(S, 'hasil', 25, now);
      return true;
    }

    // ---------- PENYUSUP ----------
    case 'kata':
      tandai(S.ikut);
      if (habis || semua(S.ikut)) { fase(S, 'petunjuk', 30, now); return true; }
      return ubah;
    case 'petunjuk': {
      const u = S.d.urut[S.d.giliran];
      if (!(habis || inp(u) !== undefined || !on(u))) return false;
      // Waktu habis tanpa menekan tombol: poin langsung dipotong. HP terputus tidak dihukum.
      if (on(u) && inp(u) === undefined) { S.d.diam = { ...(S.d.diam || {}), [u]: ((S.d.diam || {})[u] || 0) + 1 }; tambah(S, u, -DENDA_DIAM); }
      S.d.giliran++;
      if (S.d.giliran >= S.d.urut.length) {
        if (S.d.putaran < S.d.putaranMax) { S.d.putaran++; S.d.giliran = 0; } else { fase(S, 'diskusi', 60, now); return true; }
      }
      fase(S, 'petunjuk', 30, now);
      return true;
    }
    case 'diskusi': tandai(S.ikut); if (habis || separuh()) { fase(S, 'tuduh', 20, now); return true; } return ubah;
    case 'tuduh': {
      tandai(S.ikut);
      if (!(habis || semua(S.ikut))) return ubah;
      const suara = {}, pilih = {};
      for (const u of S.ikut) { const v = inp(u); if (v && v !== u && S.ikut.includes(v)) { suara[v] = (suara[v] || 0) + 1; pilih[u] = v; } }
      const batas = [...S.ikut].map((u) => suara[u] || 0).sort((a, b) => b - a)[S.d.jml] || 0;
      const tertuduh = S.ikut.filter((u) => (suara[u] || 0) > batas); // seri di garis batas = lolos
      S.d.suara = suara; S.d.pilih = pilih; S.d.tertuduh = tertuduh;
      const kena = tertuduh.filter((u) => H.penyusup.includes(u));
      if (kena.some(on)) { S.d.penebak = kena; if (H.pilihan && H.pilihan.length >= 3) S.d.opsi = H.pilihan; fase(S, 'tebak', 25, now); return true; }
      hitungPenyusup(S, H, () => undefined, now);
      return true;
    }
    case 'tebak':
      tandai(S.d.penebak);
      if (!(habis || semua(S.d.penebak))) return ubah;
      hitungPenyusup(S, H, inp, now);
      return true;

    // ---------- SIAPA AKU? ----------
    case 'siapa': {
      // Jawaban dikunci saat pertama masuk; nilainya 5 pada petunjuk pertama sampai 1 pada petunjuk terakhir.
      H.jawab = H.jawab || {};
      const soal = H.soal.siapa[S.ronde - 1], ke = S.d.petunjuk.length;
      for (const u of S.ikut) { const v = inp(u); if (!H.jawab[u] && S.d.opsi.includes(v)) { H.jawab[u] = { v, ke }; S.siap[u] = true; ubah = true; } }
      const beres = hadir.length > 0 && hadir.every((u) => H.jawab[u]);
      if (!beres && !habis) return ubah;
      if (!beres && ke < soal.p.length) { S.d.petunjuk = [...S.d.petunjuk, soal.p[ke]]; S.mulai = now; S.batas = now + (ke + 1 === soal.p.length ? 12 : JEDA_PETUNJUK) * D; return true; }
      S.d.jawaban = soal.a; S.d.petunjuk = soal.p; S.d.jawab = H.jawab;
      for (const [u, j] of Object.entries(H.jawab)) if (j.v === soal.a) { tambah(S, u, 6 - j.ke); S.stat[u].tahu++; }
      fase(S, 'hasil', 20, now);
      return true;
    }

    // ---------- SAPU BERSIH ----------
    case 'sapu': {
      S.d.buka = S.d.buka || {}; S.d.gugur = S.d.gugur || {};
      const d = S.d, u = d.urut[d.ke], v = inp(u), i = Number.isInteger(v) && v >= 0 && v < d.kotak.length && !d.buka['k' + v] ? v : null;
      if (i === null && !habis) return false;
      const ok = i !== null && H.benar.includes(d.kotak[i]);
      if (i !== null) d.buka['k' + i] = { u, ok };
      d.akhir = { u, ok, ...(i !== null ? { i } : {}) };
      if (ok) { tambah(S, u, 1); S.stat[u].sapu++; d.sisa--; } else d.gugur[u] = true;
      const hidup = d.urut.filter((x) => !d.gugur[x]);
      if (d.sisa <= 0 || hidup.length <= 1) {
        for (const x of hidup) tambah(S, x, 3); // bonus bertahan
        d.selamat = hidup; d.benar = d.kotak.map((x, n) => (H.benar.includes(x) ? n : -1)).filter((n) => n >= 0);
        fase(S, 'hasil', 25, now);
        return true;
      }
      do d.ke = (d.ke + 1) % d.urut.length; while (d.gugur[d.urut[d.ke]]);
      fase(S, 'sapu', 15, now);
      return true;
    }

    // ---------- REBUTAN SELAMAT ----------
    case 'peran': tandai(S.ikut); if (habis || semua(S.ikut)) { fase(S, 'bela', 20, now); return true; } return ubah;
    case 'bela': {
      const u = S.d.urut[S.d.ke];
      if (!(habis || inp(u) !== undefined || !on(u))) return false;
      S.d.ke++;
      if (S.d.ke < S.d.urut.length) fase(S, 'bela', 20, now); else fase(S, 'kursi', 30, now);
      return true;
    }
    case 'kursi': case 'ulang': {
      // Pilihan terkirim setiap diketuk; "ok" berarti sudah dikunci. Saat waktu habis, pilihan yang belum dikunci tetap dihitung.
      const d = S.d, ulang = S.ph === 'ulang', calon = ulang ? d.seri : S.ikut, maks = ulang ? 1 : d.kursi;
      for (const u of S.ikut) { const ok = !!(inp(u) && inp(u).ok); if (ok !== !!S.siap[u]) { if (ok) S.siap[u] = true; else delete S.siap[u]; ubah = true; } }
      if (!(habis || (hadir.length > 0 && hadir.every((u) => S.siap[u])))) return ubah;
      const suara = {}, pilih = {};
      for (const u of S.ikut) { const v = inp(u); const c = [...new Set(Object.values((v && v.c) || {}))].filter((x) => x !== u && calon.includes(x)).slice(0, maks); if (c.length) pilih[u] = c; for (const x of c) suara[x] = (suara[x] || 0) + 1; }
      const n = (u) => suara[u] || 0;
      if (ulang) {
        // Masih seri di kursi terakhir: semua yang seri ikut selamat.
        const batas = d.seri.map(n).sort((a, b) => b - a)[d.sisaKursi - 1];
        d.selamat = [...(d.pasti || []), ...d.seri.filter((u) => n(u) >= batas)];
        return selesaiRebutan(S, H, now);
      }
      H.pilih = pilih; d.suara = suara;
      const urut = S.ikut.filter((u) => n(u) > 0).sort((a, b) => n(b) - n(a));
      if (!urut.length) { d.batal = true; fase(S, 'hasil', 20, now); return true; }
      if (urut.length <= d.kursi || n(urut[d.kursi]) < n(urut[d.kursi - 1])) { d.selamat = urut.slice(0, d.kursi); return selesaiRebutan(S, H, now); }
      const batas = n(urut[d.kursi]);
      d.pasti = urut.filter((u) => n(u) > batas); d.seri = urut.filter((u) => n(u) === batas); d.sisaKursi = d.kursi - d.pasti.length;
      fase(S, 'ulang', 15, now);
      return true;
    }

    // ---------- PALING MUNGKIN ----------
    case 'pilih': {
      tandai(S.ikut);
      if (!(habis || semua(S.ikut))) return ubah;
      const suara = {}, pilih = {};
      for (const u of S.ikut) { const v = inp(u); if (v && v !== u && S.ikut.includes(v)) { suara[v] = (suara[v] || 0) + 1; pilih[u] = v; } }
      const top = Math.max(0, ...Object.values(suara));
      const juara = top >= 2 ? S.ikut.filter((u) => suara[u] === top) : [];
      for (const [u, v] of Object.entries(pilih)) if (juara.includes(v)) S.skor[u] = (S.skor[u] || 0) + 1; // siapa memilih siapa tidak dibuka
      for (const u of juara) S.stat[u].dipilih++;
      S.d.suara = suara; S.d.juara = juara;
      fase(S, 'hasil', 25, now);
      return true;
    }

    // ---------- UMUM ----------
    case 'hasil':
      tandai(S.ikut);
      if (!(habis || separuh())) return ubah;
      if (S.ronde < H.soal[S.game].length) { bukaRonde(S, H, R, now); return true; }
      tutupGame(S, R, now);
      return true;
    case 'juara':
      tandai(S.ikut);
      if (!(habis || separuh())) return ubah;
      if (S.gi + 1 < S.antrean.length) { S.gi++; bukaGame(S, now); } else fase(S, 'tamat', 0, now);
      return true;
    default: return false;
  }
}

function selesaiRebutan(S, H, now) {
  const d = S.d; d.tepat = {};
  for (const u of d.selamat) { tambah(S, u, 3); S.stat[u].selamat++; }
  for (const [u, c] of Object.entries(H.pilih || {})) { const n = Object.values(c).filter((x) => d.selamat.includes(x)).length; if (n) { d.tepat[u] = n; tambah(S, u, n); } }
  fase(S, 'hasil', 25, now);
  return true;
}

function hitungPenyusup(S, H, inp, now) {
  const d = S.d;
  d.penyusup = H.penyusup; d.kata = H.kata; d.kataP = H.kataP; d.tebakan = {};
  for (const u of H.penyusup) {
    if (!d.tertuduh.includes(u)) { tambah(S, u, 4); S.stat[u].lolos++; continue; }
    const t = String(inp(u) || '').slice(0, 40);
    const ok = d.opsi ? t === H.kata : tebakanBenar(t, H.kata, H.kataP);
    d.tebakan[u] = { t, ok };
    if (ok) { tambah(S, u, 3); S.stat[u].lolos++; }
  }
  for (const [u, v] of Object.entries(d.pilih)) if (!H.penyusup.includes(u) && H.penyusup.includes(v)) { tambah(S, u, 2); S.stat[u].jeli++; }
  fase(S, 'hasil', 30, now);
}

function tutupGame(S, R, now) {
  for (const k of Object.keys(R)) delete R[k];
  const kali = S.antrean.length > 1 && S.gi === S.antrean.length - 1 ? 2 : 1;
  const pr = peringkat(S.skor, S.ikut);
  S.d = { kali, urutan: pr.map((x) => ({ ...x, hadiah: x.skor > 0 ? (HADIAH[x.ke - 1] || 0) * kali : 0 })) };
  for (const x of S.d.urutan) S.papan[x.u] = (S.papan[x.u] || 0) + x.hadiah;
  fase(S, 'juara', 30, now);
}

export function gelar(S) {
  const G = [['nekat', 'Raja Nekat', 'paling sering membuktikan tawarannya'], ['bual', 'Omong Besar', 'paling sering gagal membuktikan'], ['lolos', 'Muka Tembok', 'penyusup paling licin'], ['jeli', 'Mata Elang', 'paling jeli mencium penyusup'], ['dipilih', 'Bintang Tongkrongan', 'paling sering ditunjuk ramai-ramai'], ['tahu', 'Si Paling Tahu', 'paling banyak menebak sosok'], ['sapu', 'Sapu Jagat', 'paling banyak menyapu jawaban'], ['selamat', 'Paling Dibutuhkan', 'paling sering selamat']];
  const out = [];
  for (const [k, n, ket] of G) {
    const m = Math.max(0, ...S.ikut.map((u) => (S.stat[u] || {})[k] || 0));
    if (m > 0) out.push({ gelar: n, ket, uids: S.ikut.filter((u) => S.stat[u][k] === m) });
  }
  return out;
}

// Firebase membuang objek/array kosong dan nilai null; pulihkan sebelum dipakai.
export function pulihkan(S) {
  if (!S) return S;
  for (const k of ['siap', 'skor', 'papan', 'stat', 'nama', 'd']) S[k] = S[k] || {};
  S.ikut = S.ikut || [];
  if (['tuduh', 'tebak', 'hasil'].includes(S.ph)) for (const k of ['suara', 'pilih', 'tebakan', 'dapat']) S.d[k] = S.d[k] || {};
  for (const k of ['buka', 'gugur', 'jawab']) if (['siapa', 'sapu'].includes(S.game)) S.d[k] = S.d[k] || {};
  if (S.game === 'rebutan') for (const k of ['suara', 'tepat', 'dapat', 'peran']) S.d[k] = S.d[k] || {};
  for (const k of ['tertuduh', 'pasti', 'seri', 'juara', 'tawar', 'selamat', 'kotak']) S.d[k] = S.d[k] || [];
  return S;
}

// Menjalankan mesin di atas backend. Hanya aktif di HP pembuat room.
export class Penggerak {
  constructor(be, kode) { this.be = be; this.r = 'rooms/' + kode; this.input = {}; this.pemain = {}; this.S = null; this.H = {}; this.R = {}; this.lepas = []; this.mati = false; this.gambar = null; this.gLama = '[]'; }
  async hidupkan() {
    const [S, H, R] = await Promise.all(['state', 'host', 'rahasia'].map((x) => this.be.get(this.r + '/' + x)));
    if (this.mati) return;
    this.S = pulihkan(S); this.H = H || {}; this.R = R || {};
    this.lepas.push(this.be.on(this.r + '/input', (v) => { this.input = v || {}; this.denyut(); }));
    this.lepas.push(this.be.on(this.r + '/pemain', (v) => { this.pemain = v || {}; }));
    this.jam = setInterval(() => this.denyut(), 250);
  }
  matikan() { this.mati = true; clearInterval(this.jam); this.lepas.forEach((f) => f()); this.lepas = []; }
  denyut() {
    if (this.mati || !this.S || this.sibuk) return;
    const rLama = JSON.stringify(this.R), hLama = JSON.stringify(this.H);
    if (langkah(this.S, this.H, this.R, this.input, this.pemain, this.be.now())) this.simpan(rLama !== JSON.stringify(this.R), hLama !== JSON.stringify(this.H));
  }
  simpan(r = true, h = true) {
    const bersih = (x) => JSON.parse(JSON.stringify(x));
    const m = { [this.r + '/state']: bersih(this.S) };
    if (r) { const R = bersih(this.R); this.lampirkan(R); m[this.r + '/rahasia'] = R; }
    const g = this.gambarUmum(), gj = JSON.stringify(Object.keys(g));
    if (gj !== this.gLama) { this.gLama = gj; m[this.r + '/gambar'] = Object.keys(g).length ? g : null; }
    if (h) m[this.r + '/host'] = bersih(this.H);
    return this.be.update(m).catch((e) => { console.warn('simpan gagal', e); });
  }
  // Gambar hanya dikirim saat dibutuhkan. Gambar kata rahasia ikut jalur rahasia pemain itu sendiri.
  foto(n, uk) { const x = this.gambar && this.gambar[kunciGambar(n)]; return x && x[uk]; }
  pakaiFoto() { return this.gambar && this.S && this.S.d.paket === TERKUNCI.mlbb.nama; }
  lampirkan(R) {
    if (!this.pakaiFoto()) return;
    for (const x of Object.values(R)) {
      const g = {};
      if (x.kata && this.foto(x.kata, 'b')) g[kunciGambar(x.kata)] = this.foto(x.kata, 'b');
      for (const n of x.kunci || []) if (this.foto(n, 'k')) g[kunciGambar(n)] = this.foto(n, 'k');
      if (Object.keys(g).length) x.g = g;
    }
  }
  gambarUmum() {
    const g = {}, S = this.S; if (!this.pakaiFoto()) return g;
    if (S.game === 'lelang' && /\bmap\b/i.test(S.d.q || '') && this.foto('peta', 'b')) g.peta = this.foto('peta', 'b');
    if (S.game === 'siapa' || S.game === 'sapu') for (const n of [...(S.d.opsi || []), ...(S.d.kotak || [])]) if (this.foto(n, 'k')) g[kunciGambar(n)] = this.foto(n, 'k');
    if (S.ph === 'tebak') for (const n of S.d.opsi || []) if (this.foto(n, 'k')) g[kunciGambar(n)] = this.foto(n, 'k');
    if (S.ph === 'hasil') for (const n of [S.d.kata, S.d.kataP, ...Object.values(S.d.kunci || {})]) if (n && this.foto(n, 'k')) g[kunciGambar(n)] = this.foto(n, 'k');
    return g;
  }
  async mulai(opsi) {
    const x = mulai({ ...opsi, now: this.be.now() });
    if (!x) return null;
    this.S = x.S; this.H = x.H; this.R = x.R;
    // pid melanjutkan waktu supaya input game lama tidak terbaca sebagai input game baru
    this.S.pid = Math.floor(this.be.now() / 1000);
    await this.simpan();
    return x;
  }
  async keLobi() {
    const papan = this.S ? this.S.papan : null;
    this.S = null; this.H = {}; this.R = {};
    const m = { [this.r + '/state']: null, [this.r + '/host']: null, [this.r + '/rahasia']: null, [this.r + '/input']: null };
    if (this.gLama !== '[]') { m[this.r + '/gambar'] = null; this.gLama = '[]'; } // hanya jika paket bergambar pernah dipakai
    if (papan) m[this.r + '/papan'] = papan;
    await this.be.update(m);
  }
}
