import { PAKET, URUTAN_PAKET, TERKUNCI, rapikanPaket, bacaLelang, bacaPenyusup, bacaMungkin, bacaRebutan } from './soal.js';
import { NAMA_GAME, URUTAN_GAME, RONDE, Penggerak, pulihkan, peringkat, gelar, targetTawar } from './mesin.js';
import { FirebaseBackend, MemoryBackend, sudahDiatur } from './backend.js';
import { BOT, jalankanBot } from './bot.js';
import { bunyi, bukaSuara, bisu, gantiBisu } from './suara.js';
import { gambarNama, gambarSoal } from './gambar.js';
import { periksaPemilik, olahGambar, simpanGambar, simpanSoal, lupakanPaket } from './pemilik.js';
import qrcode from '../vendor/qrcode.mjs';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const simpanan = { get(k, d) { try { return JSON.parse(localStorage['ta_' + k]) ?? d; } catch { return d; } }, set(k, v) { try { localStorage['ta_' + k] = JSON.stringify(v); } catch {} } };
const AVATAR = ['😎', '🐯', '🐸', '🦊', '🐼', '🐙', '🦁', '🐵', '🐔', '🐱', '🦉', '🐢', '🐝', '🦖', '👻', '🤖', '🍜', '☕'];
const VERSI = 11; // samakan dengan angka di sw.js
const MAKS = 8, MIN = 3;
const param = new URLSearchParams(location.search);

const L = { layar: 'depan', nama: simpanan.get('nama', ''), avatar: simpanan.get('avatar', AVATAR[Math.floor(Math.random() * AVATAR.length)]), kodeIsi: (param.get('r') || '').toUpperCase().slice(0, 4), ui: {}, pemain: {}, papan: {}, lepas: [] };
const SETELAN = { game: ['mungkin', 'penyusup', 'lelang'], durasi: 'normal', bukti: 30, paket: ['umum'] };

// ---------- bantu
function kabar(t, lama = 2800) { const k = $('#kabar'); k.textContent = t; k.classList.add('tampil'); clearTimeout(kabar.t); kabar.t = setTimeout(() => k.classList.remove('tampil'), lama); }
const aku = () => L.be && L.be.uid;
const host = () => L.meta && L.meta.host === aku();
const main = () => L.S && L.S.ikut.includes(aku());
const org = (u) => (L.S && L.S.nama[u]) || L.pemain[u] || { nama: '?', avatar: '❔' };
const nm = (u) => esc(org(u).nama);
const kiriman = () => (L.kirim && L.S && L.kirim.p === L.S.pid ? L.kirim.v : undefined);
const sudah = () => kiriman() !== undefined || !!(L.S && L.S.siap[aku()]);
const urutPemain = () => Object.keys(L.pemain).sort((a, b) => (L.pemain[a].masuk || 0) - (L.pemain[b].masuk || 0));
function pesanGalat(e) {
  const c = String((e && (e.code || e.message)) || e);
  if (/operation-not-allowed|configuration-not-found|admin-restricted/.test(c)) return 'Login Anonim belum diaktifkan di Firebase Authentication.';
  if (/permission.denied/i.test(c)) return 'Ditolak Firebase. Pastikan database.rules.json sudah dipasang.';
  if (/invalid-credential|wrong-password|user-not-found|invalid-email/.test(c)) return 'Email atau password salah.';
  if (/too-many-requests/.test(c)) return 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.';
  if (/api-key/.test(c)) return 'API key Firebase belum benar.';
  if (/network|offline/i.test(c)) return 'Tidak ada koneksi internet.';
  return 'Terjadi kendala: ' + c.slice(0, 170);
}
function kirim(v) {
  if (!main()) return;
  L.kirim = { p: L.S.pid, v };
  L.be.set(`rooms/${L.kode}/input/${aku()}`, { p: L.S.pid, v, t: L.be.waktu() }).catch((e) => { if (L.kirim && L.kirim.v === v) L.kirim = null; kabar(pesanGalat(e)); gambar(); });
  gambar();
}

// ---------- masuk & keluar room
const hurufKode = 'ABCDEFGHJKLMNPRSTUVWXYZ';
const kodeBaru = () => Array.from({ length: 4 }, () => hurufKode[Math.floor(Math.random() * hurufKode.length)]).join('');
const dataku = () => ({ nama: L.nama.trim().slice(0, 14), avatar: L.avatar, online: true, masuk: L.be.waktu() });
function cekNama() { if (L.nama.trim()) return true; kabar('Isi nama dulu, ya.'); $('#nama')?.focus(); return false; }
async function siapkanFirebase() { if (!L.fb) L.fb = await FirebaseBackend.buat(); await L.fb.pastikan(); L.be = L.fb; }
async function bukaPaketPemilik() { L.pemilik = await periksaPemilik(L.fb); if (L.mesin && L.pemilik.ok) L.mesin.gambar = L.pemilik.gambar; }

async function buatRoom() {
  if (!cekNama()) return;
  if (!sudahDiatur()) { L.ui.lembar = 'firebase'; return gambar(); }
  await sibuk(async () => {
    await siapkanFirebase();
    for (let i = 0; i < 6; i++) {
      const kode = kodeBaru();
      if (await L.be.get(`rooms/${kode}/meta`) && i < 5) continue;
      await L.be.set('rooms/' + kode, { meta: { host: aku(), dibuat: L.be.waktu() }, pemain: { [aku()]: dataku() }, setelan: simpanan.get('setelan', SETELAN) });
      return pasang(kode);
    }
  });
}
async function gabung(kode, diam) {
  kode = (kode || '').toUpperCase().trim();
  if (!cekNama()) return;
  if (!/^[A-Z]{4}$/.test(kode)) return kabar('Kode room terdiri dari 4 huruf.');
  if (!sudahDiatur()) { L.ui.lembar = 'firebase'; return gambar(); }
  await sibuk(async () => {
    await siapkanFirebase();
    const [meta, pemain] = await Promise.all([L.be.get(`rooms/${kode}/meta`), L.be.get(`rooms/${kode}/pemain`)]);
    if (!meta) { simpanan.set('room', null); if (!diam) kabar(`Room ${kode} tidak ditemukan.`); return; }
    const lama = (pemain || {})[aku()];
    if (!lama && Object.values(pemain || {}).filter((p) => p.online !== false).length >= MAKS) return kabar('Room sudah penuh (8 orang).');
    await L.be.set(`rooms/${kode}/pemain/${aku()}`, { ...dataku(), ...(lama ? { masuk: lama.masuk } : {}) });
    pasang(kode);
  });
}
async function sibuk(f) { if (L.sibuk) return; L.sibuk = true; gambar(); try { await f(); } catch (e) { console.error(e); kabar(pesanGalat(e), 5000); } L.sibuk = false; gambar(); }

function latihan() {
  if (!L.nama.trim()) L.nama = 'Saya';
  L.be = new MemoryBackend();
  const pemain = { [aku()]: { ...dataku(), masuk: 1 } };
  BOT.forEach(([u, nama, avatar], i) => { pemain[u] = { nama, avatar, online: true, masuk: i + 2 }; });
  L.be.set('rooms/COBA', { meta: { host: aku(), dibuat: 1 }, pemain, setelan: simpanan.get('setelan', SETELAN) });
  pasang('COBA');
  L.lepas.push(jalankanBot(L.be, 'COBA', +param.get('cepat') || 1));
}

function pasang(kode) {
  L.kode = kode; L.layar = 'room'; L.ui = {}; L.kirim = null; L.pernah = false;
  if (!L.be.lokal) { simpanan.set('room', { kode, t: Date.now() }); history.replaceState(null, '', '?r=' + kode); }
  const r = 'rooms/' + kode, be = L.be;
  const on = (p, f) => L.lepas.push(be.on(r + '/' + p, (v) => { f(v); gambar(); }, (e) => console.warn(p, e)));
  on('meta', (v) => { L.meta = v; aturPenggerak(); if (!v && L.pernah) keluar(true); });
  on('pemain', (v) => {
    L.pemain = v || {};
    if (L.pemain[aku()]) L.pernah = true;
    else if (L.pernah && !L.pergi) { keluar(true); kabar('Anda sudah tidak berada di room ini.'); }
  });
  on('setelan', (v) => { L.setelan = { ...SETELAN, ...(v || {}) }; L.setelan.game = URUTAN_GAME.filter((x) => Object.values(L.setelan.game).includes(x)); L.setelan.paket = rapikanPaket(Object.values(L.setelan.paket || ['umum'])); });
  on('papan', (v) => { L.papan = v || {}; });
  on('state', (v) => {
    const lama = L.S; L.S = pulihkan(v);
    if (!v) L.kirim = null;
    if (v && lama && v.ph === 'siapa' && lama.pid === v.pid && lama.d.petunjuk.length < v.d.petunjuk.length) bunyi('fase');
    if (v && (!lama || lama.pid !== v.pid || lama.ph !== v.ph)) faseBaru(L.S, lama);
  });
  on('gambar', (v) => { L.gambar = v || {}; });
  on('rahasia/' + aku(), (v) => { L.rahasia = v; });
  if (!be.lokal) L.lepas.push(be.onKoneksi((ya) => {
    L.putus = !ya; gambar();
    if (ya && L.layar === 'room') be.saatPutus(`${r}/pemain/${aku()}/online`, false).then(() => { if (L.pemain[aku()]) return hadir(true); }).catch(() => {});
  }));
  L.jaga = setInterval(jagaHost, 1500);
  layarNyala();
}
function hadir(ya) { if (!L.be || L.be.lokal || L.layar !== 'room' || !L.pernah) return; return L.be.set(`rooms/${L.kode}/pemain/${aku()}/online`, ya).catch(() => {}); }
function aturPenggerak() {
  if (host() && !L.mesin) { L.mesin = new Penggerak(L.be, L.kode); if (L.pemilik && L.pemilik.ok) L.mesin.gambar = L.pemilik.gambar; L.mesin.hidupkan().catch((e) => { console.warn(e); if (L.mesin) { L.mesin.matikan(); L.mesin = null; } }); }
  if (!host() && L.mesin) { L.mesin.matikan(); L.mesin = null; }
}
// Jika pembuat room hilang, pemain online paling awal mengambil alih.
function jagaHost() {
  if (!L.meta || L.putus) return;
  if (host()) { L.hilang = 0; aturPenggerak(); return; }
  const h = L.pemain[L.meta.host];
  if (h && h.online !== false) { L.hilang = 0; return; }
  L.hilang = L.hilang || Date.now();
  if (Date.now() - L.hilang < (!h ? 1500 : L.S ? 5000 : 60000)) return;
  if (urutPemain().find((u) => L.pemain[u].online !== false) === aku()) L.be.set(`rooms/${L.kode}/meta/host`, aku()).then(() => kabar('Anda sekarang memimpin room.')).catch(() => {});
}
function keluar(paksa) {
  const be = L.be, p = `rooms/${L.kode}/pemain/${aku()}`; L.pergi = true;
  if (L.mesin) { L.mesin.matikan(); L.mesin = null; }
  L.lepas.forEach((f) => { try { f(); } catch {} }); L.lepas = []; clearInterval(L.jaga);
  if (!paksa && be && !be.lokal) be.set(p, null).catch(() => {});
  if (!be.lokal) { simpanan.set('room', null); history.replaceState(null, '', location.pathname); }
  Object.assign(L, { layar: 'depan', S: null, meta: null, pemain: {}, papan: {}, rahasia: null, ui: {}, pergi: false, pernah: false, hilang: 0 });
  gambar();
}
async function layarNyala() { try { L.kunciLayar = await navigator.wakeLock.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => {
  if (L.layar !== 'room') return;
  if (document.hidden) { if (L.S) hadir(false); } else { hadir(true); layarNyala(); }
});

function faseBaru(S, lama) {
  L.faseSejak = performance.now();
  L.ui = { lembar: ['aturan'].includes(L.ui.lembar) ? L.ui.lembar : null };
  if (S.ph === 'tawar') L.ui.n = Math.min(5, targetTawar(S.d));
  const d = S.d;
  if (d.akhir && (S.ph === 'sapu' || (S.game === 'sapu' && S.ph === 'hasil'))) bunyi(d.akhir.ok ? 'fase' : 'gagal');
  if (S.ph === 'sapu') { if (d.urut[d.ke] === aku()) setTimeout(() => bunyi('giliran'), 350); }
  else if ((S.ph === 'petunjuk' && d.urut[d.giliran] === aku()) || (S.ph === 'siap' && d.maju === aku()) || (S.ph === 'bela' && d.urut[d.ke] === aku()) || (S.ph === 'tebak' && d.penebak.includes(aku()))) bunyi('giliran');
  else if (S.ph === 'hasil' && S.game === 'lelang' && !d.lewat) bunyi(d.batal ? 'fase' : d.ok ? 'menang' : 'gagal');
  else if (S.ph === 'juara' || S.ph === 'tamat') bunyi('menang');
  else if (!lama || lama.ph !== S.ph) bunyi('fase');
  if (!(lama && lama.ph === 'sapu' && S.ph === 'sapu')) window.scrollTo(0, 0);
}

async function mulaiGame() {
  const online = urutPemain().filter((u) => L.pemain[u].online !== false);
  if (online.length < MIN) return kabar(`Minimal ${MIN} pemain. Paling seru 5-8 orang.`);
  if (!L.mesin || !L.setelan) return kabar('Sebentar, room sedang disiapkan.');
  const antrean = L.setelan.game;
  const t = simpanan.get('terpakai', []);
  const pemain = Object.fromEntries(online.slice(0, MAKS).map((u) => [u, L.pemain[u]]));
  const x = await L.mesin.mulai({ antrean, setelan: L.setelan, pemain, papan: { ...L.papan }, terpakai: new Set(t), sendiri: soalSendiri() });
  if (!x) return kabar('Paket yang dipilih belum punya soal untuk game ini.');
  simpanan.set('terpakai', [...new Set([...t, ...Object.values(x.H.soal).flat().map((o) => o.kunci)])].slice(-450));
}
const baris = (t) => String(t || '').split('\n').filter((x) => x.trim()).length;
const teksSendiri = () => ({ lelang: '', penyusup: '', mungkin: '', rebutan: '', ...simpanan.get('sendiri', {}) });
const soalSendiri = () => { const s = teksSendiri(); return { lelang: bacaLelang(s.lelang), penyusup: bacaPenyusup(s.penyusup), mungkin: bacaMungkin(s.mungkin), rebutan: bacaRebutan(s.rebutan) }; };
function ubahSetelan(x) { const s = { ...L.setelan, ...x }; L.setelan = s; simpanan.set('setelan', s); L.be.set(`rooms/${L.kode}/setelan`, s).catch((e) => kabar(pesanGalat(e))); gambar(); }

// ---------- tampilan
const ATURAN = {
  rebutan: ['Semua mendapat peran acak dalam satu situasi. Tempat selamat hanya untuk <b>separuh pemain</b>.', 'Bergiliran membela diri, masing-masing <b>20 detik</b>.', 'Lalu pilih diam-diam siapa yang selamat, selain dirimu sendiri.', 'Selamat: <b>+3</b>. Setiap pilihanmu yang selamat: <b>+1</b>.', 'Seri di tempat terakhir: pilih ulang sekali. Masih seri: semuanya selamat.'],
  siapa: ['Petunjuk muncul satu per satu, dari sulit ke mudah.', 'Pilih jawaban kapan saja, tetapi <b>hanya sekali</b>.', 'Benar di petunjuk pertama <b>+5</b>, kedua +4, dan seterusnya sampai <b>+1</b>.', 'Salah: 0 poin.'],
  sapu: ['Di papan ada jawaban benar dan jebakan.', 'Bergiliran ketuk satu jawaban yang benar. Benar: <b>+1</b>.', 'Salah atau kehabisan waktu: <b>gugur</b> di ronde itu.', 'Ronde selesai jika semua jawaban benar tersapu atau tinggal satu orang. Yang masih bertahan: <b>+3</b>.'],
  mungkin: ['Muncul satu pertanyaan "Siapa yang paling mungkin...?"', 'Pilih satu teman secara rahasia. Tidak boleh memilih diri sendiri.', 'Pilihanmu sama dengan suara terbanyak: <b>+1</b>.', 'Yang terpilih boleh membela diri.'],
  penyusup: ['Semua mendapat kata yang sama, kecuali penyusup yang katanya mirip. Penyusup <b>tidak diberi tahu</b>.', 'Bergiliran sebut satu petunjuk dengan suara. Jangan terlalu jelas! Setelah bicara, tekan tombolnya. Tidak menekan sampai waktu habis: <b>-5</b>.', 'Diskusi, lalu tuduh satu orang.', 'Tuduhan tepat: <b>+2</b>. Penyusup lolos: <b>+4</b>. Tertangkap tetapi memilih kata mayoritas dengan benar: <b>+3</b>.', 'Pemain 7-8 orang: ada <b>2 penyusup</b>.'],
  lelang: ['Tawar diam-diam: berapa jawaban yang sanggup kamu sebut?', 'Penawar tertinggi wajib maju. Yang lain bertaruh ia berhasil atau gagal.', 'Penantang menjawab dengan suara. Semua soal punya jawaban pasti, dan juri menandai yang disebut pada daftarnya.', 'Setelah itu semua juri memutuskan: berhasil atau belum. Suara terbanyak menang, dan <b>seri berarti berhasil</b>.', 'Berhasil: <b>+tawaran</b>. Gagal: <b>-tawaran</b>. Taruhan tepat: <b>+2</b>.'],
};
const aturan = (g) => `<ol class="aturan">${ATURAN[g].map((x) => `<li>${x}</li>`).join('')}</ol>`;
const tenda = (g, kiri, kanan = '') => `<header class="tenda"><div class="papan-nama"><b>${kiri}</b><small>${kanan}</small><button class="ikon" data-a="lembar" data-v="menu" aria-label="Menu">☰</button></div></header>`;
const orangGrid = (uids, o = {}) => `<div class="orang">${uids.map((u) => {
  const p = org(u), off = L.pemain[u] ? L.pemain[u].online === false : true, isi = `<em>${esc(p.avatar)}</em><span>${esc(p.nama)}</span>${o.kecil ? `<small>${o.kecil(u) || ''}</small>` : ''}`;
  const kls = `org ${o.siap && L.S && L.S.siap[u] ? 'siap' : ''} ${off ? 'off' : ''}`;
  return o.pilih ? `<button class="${kls}" data-a="pilih" data-v="${esc(u)}" aria-pressed="${kiriman() === u}" ${u === aku() ? 'disabled' : ''}>${isi}</button>` : o.aksi && o.aksi(u) ? `<button class="${kls}" data-a="orang" data-v="${esc(u)}">${isi}</button>` : `<div class="${kls}">${isi}</div>`;
}).join('')}</div>`;
const tunggu = (t) => `<p class="ket tengah">${t}</p>`;
const lanjut = (t = 'Lanjut') => main() ? `<div class="kaki"><button class="tbl kuning" data-a="kirim1" ${sudah() ? 'disabled' : ''}>${sudah() ? 'Menunggu yang lain...' : t}</button></div>` : '';
const skorList = (skor, dapat) => `<ul class="daftar">${peringkat(skor, L.S.ikut).map((x) => { const d = dapat && dapat[x.u]; return `<li class="${x.u === aku() ? 'aku' : ''}"><em>${esc(org(x.u).avatar)}</em><span>${nm(x.u)}</span>${d ? `<b class="${d > 0 ? 'plus' : 'min'}">${d > 0 ? '+' : ''}${d}</b>` : ''}<b class="n">${x.skor}</b></li>`; }).join('')}</ul>`;

function vDepan() {
  return `<section class="layar"><header class="tenda" style="padding-bottom:44px"></header>
  <main class="isi masuk"><h1 class="judul"><span>Tongkrongan</span><span>Asik</span></h1>
  <p class="ket tengah">Enam game untuk 5-8 orang. Satu orang satu HP.</p>
  <div class="spanduk" style="display:grid;gap:14px">
    <label class="kol">Nama panggilan<input id="nama" type="text" maxlength="14" autocomplete="nickname" data-i="nama" value="${esc(L.nama)}" placeholder="Misal: Budi"></label>
    <div class="avatar" role="group" aria-label="Pilih avatar">${AVATAR.map((a) => `<button data-a="avatar" data-v="${a}" aria-pressed="${a === L.avatar}">${a}</button>`).join('')}</div>
  </div>
  <div class="spanduk" style="display:grid;gap:12px"><label class="kol">Kode room<input class="kode-in" type="text" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" data-i="kodeIsi" value="${esc(L.kodeIsi)}" placeholder="ABCD"></label>
    <button class="tbl hijau" data-a="gabung" ${L.sibuk ? 'disabled' : ''}>Gabung</button></div>
  <button class="tbl kuning" data-a="buat" ${L.sibuk ? 'disabled' : ''}>${L.sibuk ? 'Menyiapkan...' : 'Buat room baru'}</button>
  <button class="tbl polos" data-a="latihan">Latihan lawan bot</button>
  ${sudahDiatur() ? `<button class="tbl polos" style="box-shadow:none;font-size:15px;color:#c4cbf5" data-a="lembar" data-v="${L.pemilik ? 'kelola' : 'masuk'}">${L.pemilik ? 'Kelola paket Mobile Legends' : 'Masuk sebagai pemilik'}</button>` : ''}
  <p class="ket tengah" style="font-size:13px">Versi ${VERSI}</p></main></section>`;
}

const tautan = () => location.origin + location.pathname + '?r=' + L.kode;
let qrSimpan = {};
function qr() { const t = tautan(); if (!qrSimpan[t]) { const q = qrcode(0, 'M'); q.addData(t); q.make(); qrSimpan[t] = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); } return qrSimpan[t]; }

function vLobi() {
  const s = L.setelan || SETELAN, h = host(), kunci = h ? '' : 'disabled', ids = urutPemain(), nOn = ids.filter((u) => L.pemain[u].online !== false).length;
  const r = RONDE[s.durasi], ps = soalSendiri(), adaSendiri = Object.values(ps).flat().length;
  const kosong = h ? s.game.filter((g) => !s.paket.some((id) => ((id === 'sendiri' ? ps : PAKET[id] || {})[g] || []).length)).map((g) => NAMA_GAME[g]) : [];
  const cip = (a, v, t, on) => `<button class="cip" data-a="${a}" data-v="${v}" aria-pressed="${on}" ${kunci}>${t}</button>`;
  const papan = Object.values(L.papan).some((x) => x > 0);
  const g = (id, nama, ket, kls) => `<button class="${kls}" data-a="game" data-v="${id}" aria-pressed="${s.game.includes(id)}" ${kunci}><b>${s.game.includes(id) ? '✓ ' : ''}${nama}</b><small>${ket}</small></button>`;
  return `<section class="layar">${tenda('', L.be.lokal ? 'Latihan lawan bot' : 'Room ' + esc(L.kode), `${nOn} pemain`)}
  <main class="isi masuk">
  ${L.be.lokal ? '' : `<div class="spanduk kepala-kode"><div><p class="ket">Kode room</p><p class="besar">${esc(L.kode)}</p><button class="tbl hijau" style="margin-top:8px;font-size:17px;min-height:46px" data-a="bagikan">Bagikan tautan</button></div><div class="qr" role="img" aria-label="Kode QR untuk bergabung">${qr()}</div></div>`}
  ${orangGrid(ids, { kecil: (u) => (u === L.meta?.host ? 'Pemimpin' : L.pemain[u].online === false ? 'Terputus' : ''), aksi: (u) => h && u !== aku() && !L.be.lokal })}
  ${papan ? `<div class="spanduk"><h2 style="font-size:22px;margin-bottom:10px">Klasemen malam ini</h2><ul class="daftar">${peringkat(L.papan, ids).map((x) => `<li class="${x.u === aku() ? 'aku' : ''}"><em>${esc(L.pemain[x.u].avatar)}</em><span>${esc(L.pemain[x.u].nama)}</span><b class="n">${x.skor}</b></li>`).join('')}</ul>${h ? '<button class="tbl polos" style="margin-top:10px" data-a="resetPapan">Mulai klasemen dari nol</button>' : ''}</div>` : ''}
  <div class="spanduk">
    <div class="setel"><h3>Permainan (boleh lebih dari satu)</h3><div class="dg">
      ${[['mungkin', 'Saling tunjuk'], ['siapa', 'Tebak dari petunjuk, makin cepat makin besar'], ['penyusup', 'Saling curiga'], ['sapu', 'Ketuk jawaban benar, hindari jebakan'], ['rebutan', 'Bela peranmu, tempat hanya untuk separuh'], ['lelang', 'Adu gengsi']].map(([id, k]) => g(id, NAMA_GAME[id], `${k}. ${r[id]} ronde`, id)).join('')}</div><p class="ket" style="font-size:14px">${s.game.length > 1 ? `${s.game.length} game dimainkan berurutan. Game terakhir poinnya dobel.` : 'Pilih lebih dari satu untuk main berurutan.'}</p></div>
    <div class="setel"><h3>Paket soal</h3><div class="pilihan">${URUTAN_PAKET.map((id) => cip('paket', id, PAKET[id].ikon + ' ' + PAKET[id].nama, s.paket.includes(id))).join('')}${Object.entries(TERKUNCI).filter(([id]) => PAKET[id] || s.paket.includes(id)).map(([id, p]) => cip('paket', id, p.ikon + ' ' + p.nama, s.paket.includes(id))).join('')}${adaSendiri || s.paket.includes('sendiri') ? cip('paket', 'sendiri', '✍️ Soal Sendiri', s.paket.includes('sendiri')) : ''}</div>
      ${s.paket.includes('pai') ? `<p class="ket" style="font-size:14px">Pendidikan Agama Islam: ${PAKET.pai.bidang.join(', ')}.</p>` : ''}${kosong.length ? `<p class="ket" style="font-size:14px"><b>${kosong.join(', ')}</b> belum punya soal di paket yang dipilih, jadi akan dilewati.</p>` : ''}${h ? '<button class="tbl polos" data-a="lembar" data-v="sendiri">Tulis soal sendiri</button>' : ''}</div>
    <div class="setel"><h3>Durasi</h3><div class="pilihan">${['pendek', 'normal', 'panjang'].map((d) => cip('durasi', d, d[0].toUpperCase() + d.slice(1), s.durasi === d)).join('')}</div></div>
    <div class="setel"><h3>Waktu pembuktian Lelang Nekat</h3><div class="pilihan">${[30, 45, 60].map((d) => cip('bukti', d, d + ' detik', +s.bukti === d)).join('')}</div></div>
  </div></main>
  <div class="kaki">${h ? `<button class="tbl kuning" data-a="mulai" ${nOn < MIN ? 'disabled' : ''}>${nOn < MIN ? `Menunggu pemain (${nOn}/${MIN})` : 'Mulai main'}</button>` : tunggu(`Menunggu ${esc((L.pemain[L.meta?.host] || {}).nama || 'pemimpin')} memulai game`)}</div></section>`;
}

const ml = (d) => d.paket === TERKUNCI.mlbb.nama;
const foto = () => ({ ...(L.gambar || {}), ...((L.rahasia && L.rahasia.g) || {}) });
const ikon = (n, uk, ukFoto) => (L.S && ml(L.S.d) ? gambarNama(n, uk, foto(), ukFoto) : '');
const kartuSoal = (d, isi) => `<div class="spanduk masuk"><span class="paket">${esc(d.paket)}</span><h2>${isi}</h2>${ml(d) ? gambarSoal(d.q, foto()) : ''}</div>`;
const kunciList = (k, tik = []) => `<div class="spanduk"><p class="ket" style="margin-bottom:6px">Semua jawaban (${k.length})${tik.length ? `, ${tik.length} sudah disebut` : ''}</p><ul class="kunci ${k.some((x) => x.length > 24) ? 'satu' : ''}">${k.map((x, i) => { const g = ikon(x, 22, 36); return `<li class="${g ? 'bergambar' : ''} ${tik.includes(i) ? 'disebut' : ''}">${g}${esc(x)}${tik.includes(i) ? ' ✓' : ''}</li>`; }).join('')}</ul></div>`;
const tikSah = () => Object.values(L.S.d.tik || []);
const daftarJuri = (k) => { const c = (kiriman() || {}).c || [], t = tikSah(); return `<div class="tanda ${k.some((x) => x.length > 24) ? 'satu' : ''}">${k.map((x, i) => `<button data-a="tik" data-v="${i}" aria-pressed="${c.includes(i)}" class="${t.includes(i) ? 'sah' : ''}">${ikon(x, 22, 36)}<span>${esc(x)}</span></button>`).join('')}</div>`; };
const kataku = () => { const k = L.rahasia && L.rahasia.kata; if (!main() || !k) return ''; return `<button class="rahasia ${L.ui.lihat ? 'buka' : ''}" data-tahan aria-label="Tahan untuk melihat kata">${L.ui.lihat ? `<span>Katamu</span>${ikon(k, 72, 150)}<span class="besar">${esc(k)}</span>` : '<span class="besar" style="font-size:26px">Tahan untuk melihat katamu</span><span>Jangan sampai teman mengintip</span>'}</button>`; };

const papanSapu = (S, usai) => { const d = S.d, bisa = !usai && d.urut[d.ke] === aku() && !sudah(), benar = Object.values(d.benar || {}); return `<div class="papan">${Object.values(d.kotak).map((x, i) => { const b = d.buka['k' + i], k = b ? (b.ok ? 'betul' : 'salah') : usai && benar.includes(i) ? 'luput' : ''; return `<button data-a="sapu" data-v="${i}" class="${k}" aria-pressed="${kiriman() === i}" ${b || !bisa ? 'disabled' : ''}>${ikon(x, 24, 44)}<span>${esc(x)}</span></button>`; }).join('')}</div>`; };
// Daftar pemain beserta perannya; dipakai untuk melihat, memilih, dan hasil.
const daftarPeran = (S, uids, o = {}) => `<div class="calon">${uids.map((u) => { const isi = `<em>${esc(org(u).avatar)}</em><span><b>${nm(u)}${u === aku() ? ' (kamu)' : ''}</b><small>${esc(S.d.peran[u])}</small></span><i>${o.kanan ? o.kanan(u) : ''}</i>`; return o.pilih ? `<button data-a="calon" data-v="${esc(u)}" aria-pressed="${o.pilih.includes(u)}" ${u === aku() || o.kunci ? 'disabled' : ''}>${isi}</button>` : `<div class="${o.kls ? o.kls(u) : ''}">${isi}</div>`; }).join('')}</div>`;
const situasi = (d) => `<div class="spanduk masuk"><span class="paket">${esc(d.paket)}</span><h2 style="font-size:23px">${esc(d.q)}</h2></div>`;
const pilihKursi = (S, calon, maks, judul) => {
  const v = kiriman() || {}, c = v.c || [];
  return { isi: `${situasi(S.d)}<p class="giliran">${judul}</p>${daftarPeran(S, calon, main() ? { pilih: c, kunci: v.ok, kanan: (u) => (c.includes(u) ? '✓' : '') } : {})}<p class="ket tengah">${S.ikut.filter((u) => S.siap[u]).length} dari ${S.ikut.length} pemain sudah mengunci pilihan.</p>`,
    kaki: main() ? `<div class="kaki"><button class="tbl" data-a="kunciCalon" ${v.ok || c.length < Math.min(maks, calon.filter((u) => u !== aku()).length) ? 'disabled' : ''}>${v.ok ? 'Menunggu yang lain...' : `Kunci pilihan (${c.length}/${maks})`}</button></div>` : '' };
};

const FASE = {
  peran(S) {
    const d = S.d;
    return { isi: `${situasi(d)}${main() ? `<div class="spanduk tengah"><p class="ket">Peranmu</p><h2 style="color:var(--tema2)">${esc(d.peran[aku()])}</h2><p class="ket" style="margin-top:6px">Siapkan alasan kenapa kamu harus selamat.</p></div>` : ''}<p class="ket tengah">Tempat selamat: <b>${d.kursi}</b> dari ${S.ikut.length} orang</p>${daftarPeran(S, d.urut, { kanan: (u) => (S.siap[u] ? '✓' : '') })}`, kaki: lanjut('Saya siap') };
  },
  bela(S) {
    const d = S.d, u = d.urut[d.ke], g = u === aku();
    return { isi: `<div class="spanduk tengah masuk"><div class="muka">${esc(org(u).avatar)}</div><h2>${g ? 'Giliranmu membela diri!' : `Giliran ${nm(u)}`}</h2><p style="margin-top:6px;font-weight:600;color:var(--tema2)">${esc(d.peran[u])}</p><p class="ket" style="margin-top:8px">${esc(d.q)}</p></div>${daftarPeran(S, d.urut, { kls: (x) => (x === u ? 'kini' : d.urut.indexOf(x) < d.ke ? 'lewat' : ''), kanan: (x) => (x === u ? '🎤' : d.urut.indexOf(x) < d.ke ? '✓' : '') })}`, kaki: g ? '<div class="kaki"><button class="tbl" data-a="kirim1">Pembelaan selesai</button></div>' : '' };
  },
  kursi(S) { return pilihKursi(S, S.d.urut, S.d.kursi, `Pilih ${S.d.kursi} orang yang harus selamat`); },
  ulang(S) { return pilihKursi(S, S.d.seri, 1, `Seri! Sisa ${S.d.sisaKursi} tempat. Pilih satu orang`); },
  siapa(S) {
    const d = S.d, p = Object.values(d.petunjuk), v = kiriman() ?? (L.akuPilih && L.akuPilih.p === S.pid ? L.akuPilih.v : undefined);
    return { isi: `<div class="spanduk masuk"><span class="paket">${esc(d.paket)}</span><h2>Siapa atau apa aku?</h2><p class="ket" style="margin:4px 0 10px">Kategori: ${esc(d.kat)}. Jawab sekarang: <b>${6 - p.length} poin</b>.</p><ol class="aturan petunjuk">${p.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>
      ${main() ? `<div class="papan dua-kolom">${Object.values(d.opsi).map((x) => `<button data-a="siapa" data-v="${esc(x)}" aria-pressed="${v === x}" ${sudah() ? 'disabled' : ''}>${ikon(x, 26, 44)}<span>${esc(x)}</span></button>`).join('')}</div><p class="ket tengah">${sudah() ? 'Jawabanmu terkunci. Menunggu yang lain...' : 'Hanya satu kesempatan. Salah berarti 0 poin.'}</p>` : ''}${orangGrid(S.ikut, { siap: 1 })}` };
  },
  sapu(S) {
    const d = S.d, u = d.urut[d.ke], g = u === aku(), a = d.akhir;
    return { isi: `<div class="spanduk masuk"><span class="paket">${esc(d.paket)}</span><h2 style="font-size:24px">${esc(d.q)}</h2><p class="ket" style="margin-top:6px">Tersisa <b>${d.sisa}</b> dari ${d.jumlah} jawaban benar.</p></div>
      <p class="giliran ${g ? 'aku' : ''}">${g ? 'Giliranmu! Ketuk satu jawaban benar.' : `Giliran ${esc(org(u).avatar)} ${nm(u)}`}</p>${papanSapu(S)}
      ${a ? `<p class="ket tengah">${nm(a.u)} ${a.ok ? 'benar, +1' : a.i === undefined ? 'kehabisan waktu dan gugur' : 'salah dan gugur'}.</p>` : ''}
      ${orangGrid(d.urut, { kecil: (x) => (d.gugur[x] ? 'Gugur' : x === u ? 'Memilih' : 'Bertahan') })}` };
  },
  intro(S) { return { isi: `<div class="spanduk masuk"><h2 style="font-size:40px;color:var(--tema);margin-bottom:12px">${NAMA_GAME[S.game]}</h2>${aturan(S.game)}</div>${S.antrean.length > 1 ? `<p class="ket tengah">Game ${S.gi + 1} dari ${S.antrean.length}${S.gi === S.antrean.length - 1 ? '. Poin klasemen dobel!' : ''}</p>` : ''}${orangGrid(S.ikut, { siap: 1 })}`, kaki: lanjut('Saya siap') }; },
  tawar(S) {
    const d = S.d, max = targetTawar(d), n = L.ui.n ?? 5, ist = d.istirahat === aku();
    return { isi: kartuSoal(d, esc(d.q)) + (!main() ? '' : ist ? tunggu('Anda sudah maju dua kali berturut-turut. Istirahat dulu ronde ini.') : `<div class="spanduk"><p class="tengah ket">${d.n ? `Ada ${d.n} jawaban. ` : ''}Berapa yang sanggup kamu sebut dalam ${S.bukti} detik?</p><div class="angka"><button data-a="n" data-v="-1" aria-label="Kurangi">−</button><span class="besar">${n}</span><button data-a="n" data-v="1" aria-label="Tambah" ${n >= max ? 'disabled' : ''}>+</button></div></div>`) + orangGrid(S.ikut, { siap: 1, kecil: (u) => (u === d.istirahat ? 'Istirahat' : '') }),
      kaki: main() && !ist ? `<div class="kaki"><button class="tbl" data-a="tawar" ${kiriman() === n ? 'disabled' : ''}>${kiriman() === n ? (n ? `Tawaran ${n} terkunci` : 'Lewat ronde ini') : sudah() ? `Ubah tawaran jadi ${n}` : n === 0 ? 'Lewat dulu' : `Kunci tawaran ${n}`}</button><p class="ket tengah" style="font-size:14px">${sudah() ? 'Masih bisa diubah selama yang lain belum selesai.' : 'Kalau tidak dikunci sampai waktu habis, dianggap lewat.'}</p></div>` : '' };
  },
  taruhan(S) {
    const d = S.d, maju = d.maju === aku(), v = kiriman();
    return { isi: `<div class="spanduk tengah masuk"><div class="muka">${esc(org(d.maju).avatar)}</div><h2>${maju ? 'Kamu' : nm(d.maju)} harus menyebut ${d.target}!</h2><p class="ket" style="margin-top:8px">${esc(d.q)}</p></div>
      ${main() && !maju ? `<p class="tengah" style="font-weight:600">Menurutmu ${nm(d.maju)} akan...</p><div class="dua"><button class="tbl hijau" data-a="taruh" data-v="ya" ${sudah() && v !== 'ya' ? 'disabled' : ''}>${v === 'ya' ? '✓ ' : ''}Berhasil</button><button class="tbl merah" data-a="taruh" data-v="tidak" ${sudah() && v !== 'tidak' ? 'disabled' : ''}>${v === 'tidak' ? '✓ ' : ''}Gagal</button></div>` : tunggu(maju ? 'Tarik napas. Teman-temanmu sedang bertaruh.' : '')}
      <div class="spanduk"><p class="ket" style="margin-bottom:8px">Semua tawaran</p><ul class="daftar">${d.tawar.map((t) => `<li class="${t.u === aku() ? 'aku' : ''}"><em>${esc(org(t.u).avatar)}</em><span>${nm(t.u)}</span><b class="n">${t.n || 'lewat'}</b></li>`).join('')}</ul></div>` };
  },
  siap(S) { return { isi: `<div style="margin:auto 0" class="tengah"><h2 style="font-size:32px">${S.d.maju === aku() ? 'Kamu maju!' : nm(S.d.maju) + ' maju!'}</h2><div class="cincin" data-mundur data-tetap></div><p class="ket">${esc(S.d.q)}</p></div>` }; },
  bukti(S) {
    const d = S.d, maju = d.maju === aku();
    const angka = `<div class="lawan"><span class="besar">${d.sah || 0}</span><span>dari ${d.target} jawaban</span></div>`;
    if (maju) return { isi: kartuSoal(d, esc(d.q)) + `<div class="spanduk tengah">${angka}<p class="ket">Angka ini hanya hitungan sementara. Juri memutuskan setelah kamu selesai.</p></div>` + tunggu('Jawab dengan suara lantang!'), kaki: `<div class="kaki"><button class="tbl polos" data-a="stop">${L.ui.yakinStop ? 'Ketuk sekali lagi untuk berhenti' : 'Sudah, saya selesai'}</button></div>` };
    return { isi: `<div class="spanduk"><p style="font-weight:600">${nm(d.maju)}: ${esc(d.q)}</p>${angka}</div>
      ${main() && L.rahasia && L.rahasia.kunci ? `<p class="ket tengah">Ketuk jawaban yang disebut. Hijau berarti sudah diakui juri lain juga.</p>${daftarJuri(Object.values(L.rahasia.kunci))}` : ''}` };
  },
  putusan(S) {
    const d = S.d, maju = d.maju === aku(), v = kiriman(), juri = S.ikut.filter((u) => u !== d.maju);
    const b = (x, k, t) => `<button class="tbl ${k}" data-a="putus" data-v="${x}" aria-pressed="${v === x}">${v === x ? '✓ ' : ''}${t}</button>`;
    return { isi: `<div class="spanduk tengah masuk"><div class="muka">${esc(org(d.maju).avatar)}</div><h2>${maju ? 'Juri sedang memutuskan' : `Apakah ${nm(d.maju)} berhasil menyebut ${d.target}?`}</h2><p class="ket" style="margin-top:8px">${esc(d.q)}</p><p style="margin-top:8px">Jawaban yang diakui: <b>${d.sah || 0}</b> dari ${d.target}</p></div>
      ${main() && !maju ? `<div class="dua">${b('ya', 'hijau', 'Berhasil')}${b('tidak', 'merah', 'Belum')}</div><p class="ket tengah">Kalau ada jawaban yang terlewat ditandai, tetap putuskan dengan jujur. Pilihan masih bisa diubah sampai semua juri memilih.</p>` : ''}
      ${orangGrid(juri, { siap: 1 })}${L.rahasia && L.rahasia.kunci ? kunciList(L.rahasia.kunci, tikSah()) : ''}` };
  },
  kata(S) { return { isi: `<div class="spanduk masuk"><span class="paket">${esc(S.d.paket)}</span><h2>Lihat katamu</h2><p class="ket" style="margin-top:6px">Ada ${S.d.jml} penyusup di antara kalian. Bisa jadi kamu sendiri.</p></div>${kataku()}${orangGrid(S.ikut, { siap: 1 })}`, kaki: lanjut('Sudah saya ingat') }; },
  petunjuk(S) {
    const d = S.d, u = d.urut[d.giliran], g = u === aku(), diam = d.diam || {};
    return { isi: `<div class="spanduk tengah masuk"><div class="muka">${esc(org(u).avatar)}</div><h2>${g ? 'Giliranmu!' : 'Giliran ' + nm(u)}</h2><p class="ket" style="margin-top:6px">${g ? 'Sebut satu kata petunjuk dengan suara, lalu ketuk tombol di bawah. Kalau tidak ditekan sampai waktu habis: -5 poin.' : 'Dengarkan petunjuknya baik-baik.'}</p></div>${kataku()}${orangGrid(d.urut, { kecil: (x) => { const i = d.urut.indexOf(x); return diam[x] ? `Diam, -${5 * diam[x]}` : i < d.giliran ? 'Sudah' : i === d.giliran ? 'Bicara' : 'Ke-' + (i + 1); } })}<p class="ket tengah">Putaran ${d.putaran} dari ${d.putaranMax}</p>`, kaki: g ? '<div class="kaki"><button class="tbl" data-a="kirim1">Saya sudah bicara</button></div>' : '' };
  },
  diskusi(S) { return { isi: `<div class="spanduk masuk"><h2>Siapa yang petunjuknya aneh?</h2><p class="ket" style="margin-top:6px">Diskusikan bersama. Voting dimulai jika lebih dari separuh pemain siap.</p></div>${kataku()}${orangGrid(S.ikut, { siap: 1 })}`, kaki: lanjut('Siap voting') }; },
  tuduh(S) { return { isi: `<div class="spanduk masuk"><h2>Tuduh satu orang</h2><p class="ket" style="margin-top:6px">${S.d.jml > 1 ? 'Ada 2 penyusup. Dua orang dengan suara terbanyak tertangkap.' : 'Suara terbanyak tertangkap. Kalau seri, penyusup lolos.'}</p></div>${orangGrid(S.ikut, { siap: 1, pilih: main() })}` }; },
  tebak(S) {
    const g = S.d.penebak.includes(aku());
    return { isi: `<div class="spanduk tengah masuk"><div class="muka">${S.d.penebak.map((u) => esc(org(u).avatar)).join('')}</div><h2>${g ? 'Kamu penyusupnya!' : S.d.penebak.map(nm).join(' dan ') + ' tertangkap!'}</h2><p class="ket" style="margin-top:6px">${g ? 'Katamu berbeda dari yang lain. Pilih kata mereka untuk merebut 3 poin.' : 'Penyusup punya satu kesempatan menebak kata kalian dari beberapa pilihan. Jangan bocorkan!'}</p></div>${!g ? '' : S.d.opsi ? `<div class="opsi">${S.d.opsi.map((x) => `<button class="tbl" data-a="tebakPilih" data-v="${esc(x)}" aria-pressed="${kiriman() === x}" ${sudah() ? 'disabled' : ''}>${ikon(x, 26, 44)}${kiriman() === x ? '✓ ' : ''}${esc(x)}</button>`).join('')}</div>` : `<div class="spanduk"><label class="kol">Kata mereka adalah...<input type="text" maxlength="40" autocomplete="off" data-i="ui.tebak" value="${esc(L.ui.tebak || '')}" ${sudah() ? 'disabled' : ''}></label></div>`}`, kaki: g && !S.d.opsi ? `<div class="kaki"><button class="tbl" data-a="tebak" ${sudah() ? 'disabled' : ''}>${sudah() ? 'Tebakan terkirim' : 'Kirim tebakan'}</button></div>` : '' };
  },
  pilih(S) { return { isi: `<div class="spanduk masuk"><span class="paket">${esc(S.d.paket)}</span><h2><span style="color:var(--tema)">Siapa yang paling mungkin</span> ${esc(S.d.q)}?</h2></div>${orangGrid(S.ikut, { siap: 1, pilih: main() })}` }; },
  hasil(S) {
    const d = S.d; let a = '';
    if (S.game === 'lelang') a = d.lewat ? '<div class="spanduk tengah"><div class="muka">😶</div><h2>Tidak ada yang berani!</h2><p class="ket">Ronde ini lewat tanpa poin.</p></div>'
      : d.batal ? `<div class="spanduk tengah"><div class="muka">⚖️</div><h2>Ronde batal</h2><p class="ket">Tidak ada juri yang memutuskan, jadi tidak ada poin yang berubah.</p></div>`
      : `<div class="spanduk tengah"><span class="cap ${d.ok ? 'ok' : 'no'}">${d.ok ? 'TERBUKTI!' : 'OMONG BESAR!'}</span><h2>${nm(d.maju)} ${d.ok ? 'berhasil' : 'belum berhasil'} menyebut ${d.target}</h2><p class="ket" style="margin-top:6px">${Object.keys(d.putusan || {}).length ? Object.entries(d.putusan).map(([u, v]) => `${nm(u)}: ${v === 'ya' ? 'berhasil' : 'belum'}`).join(', ') : 'Diputuskan dari hitungan juri.'}</p></div><div class="spanduk">${skorList(S.skor, d.dapat)}</div>${d.kunci ? kunciList(Object.values(d.kunci), tikSah()) : ''}`;
    if (S.game === 'siapa') a = `<div class="spanduk tengah"><p class="ket">${esc(d.kat)}</p>${ikon(d.jawaban, 60, 90)}<h2 style="font-size:36px;color:var(--tema)">${esc(d.jawaban)}</h2></div><div class="spanduk"><ul class="daftar">${S.ikut.map((u) => { const j = d.jawab[u], ok = j && j.v === d.jawaban; return `<li class="${u === aku() ? 'aku' : ''}"><em>${esc(org(u).avatar)}</em><span>${nm(u)} <small>${j ? `${esc(j.v)}, petunjuk ke-${j.ke}` : 'tidak menjawab'}</small></span><b class="${ok ? 'plus' : 'min'}">${ok ? '+' + (6 - j.ke) : '0'}</b></li>`; }).join('')}</ul></div><div class="spanduk"><ol class="aturan">${Object.values(d.petunjuk).map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div><div class="spanduk">${skorList(S.skor, d.dapat)}</div>`;
    if (S.game === 'sapu') a = `<div class="spanduk tengah"><h2>${d.selamat.length ? d.selamat.map(nm).join(', ') + (d.sisa > 0 ? ' bertahan terakhir!' : ' menyapu bersih!') : 'Semua gugur!'}</h2><p class="ket" style="margin-top:6px">${d.selamat.length ? 'Bonus bertahan +3.' : ''}</p></div><div class="spanduk"><p style="font-weight:600;margin-bottom:10px">${esc(d.q)}</p>${papanSapu(S, true)}</div><div class="spanduk">${skorList(S.skor, d.dapat)}</div>`;
    if (S.game === 'rebutan') a = d.batal ? '<div class="spanduk tengah"><div class="muka">🤷</div><h2>Tidak ada yang memilih</h2><p class="ket">Ronde ini lewat tanpa poin.</p></div>' : `<div class="spanduk tengah"><span class="cap ok">SELAMAT!</span><h2>${d.selamat.map(nm).join(', ')}</h2><p class="ket" style="margin-top:6px">${esc(d.q)}</p></div>${daftarPeran(S, [...S.ikut].sort((x, y) => d.selamat.includes(y) - d.selamat.includes(x) || (d.suara[y] || 0) - (d.suara[x] || 0)), { kls: (u) => (d.selamat.includes(u) ? 'aman' : ''), kanan: (u) => `${d.suara[u] || 0} suara` })}${d.seri.length ? '<p class="ket tengah">Tempat terakhir ditentukan lewat pilih ulang.</p>' : ''}<div class="spanduk"><p class="ket" style="margin-bottom:8px">Selamat +3, ditambah +1 untuk tiap pilihanmu yang selamat.</p>${skorList(S.skor, d.dapat)}</div>`;
  if (S.game === 'penyusup') a = `<div class="spanduk tengah"><div class="muka">${d.penyusup.map((u) => esc(org(u).avatar)).join('')}</div><h2>${d.penyusup.map(nm).join(' dan ')} penyusupnya!</h2><p style="margin-top:10px">Kata kalian: ${ikon(d.kata, 24, 56)} <b>${esc(d.kata)}</b><br>Kata penyusup: ${ikon(d.kataP, 24, 56)} <b>${esc(d.kataP)}</b></p>${d.penyusup.map((u) => { const t = d.tebakan[u]; return `<p class="ket" style="margin-top:6px">${nm(u)} ${!t ? 'lolos dari tuduhan.' : t.ok ? `tertangkap, tetapi menebak "${esc(t.t)}" dengan benar!` : t.t ? `tertangkap dan salah menebak "${esc(t.t)}".` : 'tertangkap.'}</p>`; }).join('')}${Object.keys(d.diam || {}).length ? `<p style="margin-top:8px;color:var(--merah2);font-weight:600">Diam saja: ${Object.entries(d.diam).map(([u, n]) => `${nm(u)} (-${5 * n})`).join(', ')}</p>` : ''}</div><div class="spanduk"><p class="ket" style="margin-bottom:8px">Siapa menuduh siapa</p><ul class="daftar">${Object.entries(d.pilih).map(([u, v]) => `<li><em>${esc(org(u).avatar)}</em><span>${nm(u)} <small>menuduh</small> ${nm(v)}</span><b>${d.penyusup.includes(v) ? '✓' : ''}</b></li>`).join('')}</ul></div><div class="spanduk">${skorList(S.skor, d.dapat)}</div>`;
    if (S.game === 'mungkin') {
      const cocok = L.pilihanku && L.pilihanku.ronde === S.ronde && L.pilihanku.gi === S.gi && d.juara.includes(L.pilihanku.v);
      a = `<div class="spanduk tengah"><div class="muka">${d.juara.length ? d.juara.map((u) => esc(org(u).avatar)).join('') : '🤷'}</div><h2>${d.juara.length ? d.juara.map(nm).join(' dan ') : 'Suara terpecah!'}</h2><p class="ket" style="margin-top:8px">${d.juara.length ? 'paling mungkin ' + esc(d.q) : 'Tidak ada yang mendapat minimal dua suara.'}</p></div>${d.juara.length ? `<p class="tengah" style="font-weight:600">${d.juara.includes(aku()) ? 'Silakan membela diri!' : 'Ada pembelaan?'}${cocok ? ' Pilihanmu cocok, +1.' : ''}</p>` : ''}<div class="spanduk"><ul class="daftar">${Object.entries(d.suara).sort((x, y) => y[1] - x[1]).map(([u, n]) => `<li class="${u === aku() ? 'aku' : ''}"><em>${esc(org(u).avatar)}</em><span>${nm(u)}</span><b class="n">${n} suara</b></li>`).join('') || '<li><span>Tidak ada suara</span></li>'}</ul></div>`;
    }
    return { isi: `<div class="masuk" style="display:grid;gap:14px">${a}</div>`, kaki: lanjut(S.ronde < S.jumlah ? 'Ronde berikutnya' : 'Lihat pemenang') };
  },
  juara(S) {
    return { isi: `<div class="spanduk masuk"><h2 style="margin-bottom:4px">Hasil ${NAMA_GAME[S.game]}</h2><p class="ket" style="margin-bottom:12px">Peringkat 1-4 yang punya poin naik di klasemen${S.d.kali > 1 ? ', dan kali ini dobel' : ''}.</p><ul class="daftar">${S.d.urutan.map((x) => `<li class="${x.u === aku() ? 'aku' : ''}"><em>${esc(org(x.u).avatar)}</em><span>${nm(x.u)} <small>${x.skor} poin</small></span><b class="n plus">${x.hadiah ? '+' + x.hadiah : ''}</b></li>`).join('')}</ul></div>
      <div class="spanduk"><h2 style="font-size:22px;margin-bottom:10px">Klasemen malam ini</h2>${skorList(S.papan)}</div>`, kaki: lanjut(S.gi + 1 < S.antrean.length ? 'Game berikutnya' : 'Umumkan juara') };
  },
  tamat(S) {
    const p = peringkat(S.papan, S.ikut), pd = [p[1], p[0], p[2]], g = gelar(S);
    return { isi: `<h1 class="judul masuk" style="font-size:44px;margin-top:6px">${p.filter((x) => x.ke === 1).map((x) => nm(x.u)).join(' & ')} juara!</h1><div class="podium">${pd.map((x, i) => (x ? `<div class="p${[2, 1, 3][i]}"><em>${esc(org(x.u).avatar)}</em><span>${nm(x.u)}</span>${x.skor}</div>` : '<i></i>')).join('')}</div>
      ${g.length ? `<div class="spanduk"><ul class="daftar">${g.map((x) => `<li><span>${x.gelar}<br><small>${x.ket}</small></span><b>${x.uids.map(nm).join(', ')}</b></li>`).join('')}</ul></div>` : ''}<div class="spanduk">${skorList(S.papan)}</div>`,
      kaki: `<div class="kaki"><button class="tbl hijau" data-a="bagikanHasil">Bagikan hasil</button>${host() ? '<button class="tbl kuning" data-a="lobi">Kembali ke room</button>' : tunggu('Menunggu pemimpin room untuk main lagi')}</div>` };
  },
};
function vMain() {
  const S = L.S, x = (FASE[S.ph] || (() => ({ isi: '' })))(S);
  const kanan = S.ronde && !['intro', 'juara', 'tamat'].includes(S.ph) ? `Ronde ${S.ronde}/${S.jumlah}` : '';
  return `<section class="layar ${S.ph === 'tamat' ? '' : S.game}">${tenda(S.game, S.ph === 'tamat' ? 'Juara tongkrongan' : NAMA_GAME[S.game], kanan)}
  ${S.batas ? '<div class="jam" data-tetap role="timer"><i></i><b></b></div>' : ''}${main() ? '' : '<p class="pita" style="margin-top:8px">Game sedang berjalan. Kamu ikut di game berikutnya.</p>'}
  <main class="isi" data-key="${S.ph === 'sapu' ? S.gi + '0' + S.ronde : S.pid}${S.ph}">${x.isi}</main>${x.kaki || ''}</section>`;
}

function vLembar() {
  const l = L.ui.lembar; if (!l) return '';
  const tutup = '<button class="tbl polos" data-a="lembar" data-v="">Tutup</button>';
  let isi = '';
  if (l === 'menu') isi = `<h2>Menu</h2><button class="tbl polos" data-a="suara">Suara: ${bisu ? 'mati' : 'nyala'}</button><button class="tbl polos" data-a="lembar" data-v="aturan">Cara main</button>${L.S && host() ? `<button class="tbl polos" data-a="lobi">Hentikan game, kembali ke room</button>` : ''}<button class="tbl merah" data-a="keluar">${L.ui.yakin === 'keluar' ? 'Ketuk sekali lagi untuk keluar' : 'Keluar dari room'}</button>${tutup}`;
  if (l === 'aturan') isi = Object.keys(ATURAN).filter((g) => !L.S || L.S.ph === 'tamat' || g === L.S.game).map((g) => `<div class="${g}"><h2 style="color:var(--tema);margin-bottom:8px">${NAMA_GAME[g]}</h2>${aturan(g)}</div>`).join('') + tutup;
  if (l === 'firebase') isi = `<h2>Main online belum aktif</h2><p>Isi <b>js/firebase-config.js</b> dengan konfigurasi project Firebase. Langkahnya ada di README.</p><p class="ket">Sementara itu, latihan lawan bot sudah bisa dimainkan.</p><button class="tbl kuning" data-a="latihan">Latihan lawan bot</button>${tutup}`;
  if (l === 'masuk') isi = `<h2>Masuk sebagai pemilik</h2><p class="ket">Khusus pemilik paket terkunci. Pemain lain tidak perlu masuk.</p>
    <label class="kol">Email<input id="email" type="email" autocomplete="username" data-bebas></label><label class="kol">Password<input id="sandi" type="password" autocomplete="current-password" data-bebas></label>
    <button class="tbl kuning" data-a="masukPemilik" ${L.sibuk ? 'disabled' : ''}>${L.sibuk ? 'Memeriksa...' : 'Masuk'}</button>${tutup}`;
  if (l === 'kelola' && L.pemilik) { const p = L.pemilik, m = PAKET.mlbb, n = Object.keys(p.gambar || {}).length;
    isi = !p.ok ? `<h2>Akun ini belum menjadi pemilik</h2><p>Di Firebase, buka <b>Realtime Database &gt; Data</b>, lalu tambahkan <b>pemilik</b> dengan nilai:</p><p><code>${esc(p.uid)}</code></p><button class="tbl kuning" data-a="cekPemilik" ${L.sibuk ? 'disabled' : ''}>Periksa lagi</button><button class="tbl polos" data-a="keluarPemilik">Keluar dari akun</button>${tutup}`
    : `<h2>Paket Mobile Legends</h2><p>${m.lelang.length + m.penyusup.length + m.mungkin.length + m.siapa.length + m.rebutan.length} soal dan ${n} gambar tersimpan. Hanya akun ini yang bisa membukanya.</p>
      ${L.ui.proses ? `<p role="status"><b>${esc(L.ui.proses)}</b></p>` : `<label class="pilah">Masukkan gambar: pilih folder MLBB<input type="file" data-berkas="gambar" webkitdirectory multiple></label><label class="pilah">Masukkan soal: pilih berkas soal-mlbb.json<input type="file" data-berkas="soal" accept=".json,application/json"></label>`}
      <button class="tbl polos" data-a="keluarPemilik" ${L.ui.proses ? 'disabled' : ''}>Keluar dari akun</button>${tutup}`; }
  if (l === 'orang' && L.pemain[L.ui.org]) isi = `<h2>${esc(L.pemain[L.ui.org].avatar)} ${esc(L.pemain[L.ui.org].nama)}</h2><button class="tbl hijau" data-a="jadiHost" ${L.pemain[L.ui.org].online === false ? 'disabled' : ''}>Jadikan pemimpin room</button><button class="tbl merah" data-a="tendang">Keluarkan dari room</button>${tutup}`;
  if (l === 'sendiri') { const t = L.ui.sendiri; isi = `<h2>Tulis soal sendiri</h2><p class="ket">Satu baris satu soal. Tersimpan di HP ini dan muncul sebagai paket "Soal Sendiri".</p>
    <label class="kol">Paling Mungkin<textarea data-i="ui.sendiri.mungkin" placeholder="lupa bawa dompet\nketiduran di motor">${esc(t.mungkin)}</textarea></label>
    <label class="kol">Penyusup (sebaiknya 5 kata sejenis, pisahkan dengan | )<textarea data-i="ui.sendiri.penyusup" placeholder="kopi | teh | susu | sirup | jus jeruk">${esc(t.penyusup)}</textarea></label>
    <label class="kol">Lelang Nekat (soal # semua jawaban, pisahkan dengan ; )<textarea data-i="ui.sendiri.lelang" placeholder="Sebutkan warna lampu lalu lintas # Merah; Kuning; Hijau">${esc(t.lelang)}</textarea></label>
    <label class="kol">Rebutan Selamat (situasi # minimal 8 peran, pisahkan dengan ; )<textarea data-i="ui.sendiri.rebutan" placeholder="Perahu bocor, sekoci hanya muat separuh # Dokter; Tukang bakso; Nelayan; Guru; Montir; Penyanyi; Satpam; Petani">${esc(t.rebutan)}</textarea></label>
    <button class="tbl hijau" data-a="simpanSendiri">Simpan soal</button>${tutup}`; }
  return isi ? `<div class="lembar" data-a="tutupLatar"><div role="dialog" aria-modal="true">${isi}</div></div>` : '';
}

// ---------- pembaruan DOM hemat: elemen lama dipertahankan agar input dan animasi tidak terputus
function cocokkan(a, b) {
  if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName || (a.dataset && a.dataset.key !== b.dataset.key)) { a.replaceWith(b); return; }
  if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; return; }
  if (a.nodeType !== 1) return;
  if ('tetap' in a.dataset && 'tetap' in b.dataset) return;
  for (const { name } of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
  for (const { name, value } of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  if (a.nodeName === 'INPUT' && ('bebas' in a.dataset || a.type === 'file')) return;
  if (a.nodeName === 'INPUT') { if (a !== document.activeElement && a.value !== b.getAttribute('value')) a.value = b.getAttribute('value') || ''; return; }
  if (a.nodeName === 'TEXTAREA') return;
  const x = [...a.childNodes], y = [...b.childNodes];
  y.forEach((n, i) => (x[i] ? cocokkan(x[i], n) : a.append(n)));
  x.slice(y.length).forEach((n) => n.remove());
}
let terakhir = '';
function gambar() {
  const html = (L.baru && !L.S ? '<button class="pita" data-a="perbarui" style="border:0;width:100%;min-height:48px">Ada versi baru. Ketuk untuk memperbarui.</button>' : '') + (L.layar === 'depan' ? vDepan() : (L.putus ? '<p class="pita">Koneksi terputus. Mencoba menyambung lagi...</p>' : '') + (!L.meta ? '<p class="memuat">Masuk ke room...</p>' : L.S ? vMain() : vLobi())) + vLembar();
  if (html === terakhir) return; terakhir = html;
  const t = document.createElement('div'); t.id = 'app'; t.innerHTML = html;
  cocokkan($('#app'), t); jam();
}
let detikLama = null;
function jam() {
  const S = L.S; if (!S || !S.batas) return;
  const sisa = Math.max(0, S.batas - L.be.now()), dtk = Math.ceil(sisa / 1000), j = $('.jam');
  if (j) { j.querySelector('i').style.transform = `scaleX(${Math.min(1, sisa / (S.batas - S.mulai))})`; const b = j.querySelector('b'); if (b.textContent !== String(dtk)) b.textContent = dtk; j.classList.toggle('genting', dtk <= 5); }
  const m = $('[data-mundur]'); if (m) m.textContent = Math.max(1, dtk);
  const kunci = S.pid + S.ph + dtk;
  if (kunci !== detikLama) { detikLama = kunci; if (dtk > 0 && dtk <= 5 && ['bukti', 'siap', 'tawar', 'tuduh', 'pilih', 'petunjuk', 'putusan', 'siapa', 'sapu', 'bela', 'kursi', 'ulang'].includes(S.ph)) bunyi('tik'); }
}
setInterval(jam, 100);

// ---------- aksi
const AKSI = {
  perbarui: () => location.reload(),
  avatar(v) { L.avatar = v; simpanan.set('avatar', v); }, buat: buatRoom, gabung: () => gabung(L.kodeIsi), latihan,
  lembar(v) { L.ui.lembar = v || null; L.ui.yakin = null; if (v === 'sendiri') L.ui.sendiri = { ...teksSendiri() }; },
  masukPemilik() {
    const email = $('#email').value.trim(), sandi = $('#sandi').value; if (!email || !sandi) return kabar('Isi email dan password.');
    sibuk(async () => { if (!L.fb) L.fb = await FirebaseBackend.buat(); await L.fb.masuk(email, sandi); simpanan.set('pemilik', 1); await bukaPaketPemilik(); L.ui.lembar = 'kelola'; });
  },
  cekPemilik: () => sibuk(async () => { await bukaPaketPemilik(); if (!L.pemilik.ok) kabar('Belum terbaca. Pastikan nilainya sama persis.'); }),
  keluarPemilik: () => sibuk(async () => { await L.fb.keluarAkun(); lupakanPaket(); L.pemilik = null; L.ui.lembar = null; simpanan.set('pemilik', null); }),
  suara: gantiBisu, mulai: () => sibuk(mulaiGame),
  game(v) { let g = L.setelan.game; g = g.includes(v) ? g.filter((x) => x !== v) : URUTAN_GAME.filter((x) => x === v || g.includes(x)); if (!g.length) return kabar('Pilih minimal satu game.'); ubahSetelan({ game: g }); }, durasi(v) { ubahSetelan({ durasi: v }); }, bukti(v) { ubahSetelan({ bukti: +v }); },
  paket(v) { let p = L.setelan.paket; p = p.includes(v) ? p.filter((x) => x !== v) : [...p, v]; if (!p.length) return kabar('Pilih minimal satu paket soal.'); ubahSetelan({ paket: p }); },
simpanSendiri() { simpanan.set('sendiri', L.ui.sendiri); const n = Object.values(soalSendiri()).flat().length; L.ui.lembar = null; const p = L.setelan.paket; if (n && !p.includes('sendiri')) ubahSetelan({ paket: [...p, 'sendiri'] }); if (!n && p.includes('sendiri')) ubahSetelan({ paket: p.length > 1 ? p.filter((x) => x !== 'sendiri') : ['umum'] }); const luput = baris(L.ui.sendiri.lelang) - soalSendiri().lelang.length, kurang = baris(L.ui.sendiri.rebutan) - soalSendiri().rebutan.length; kabar(luput > 0 ? `${n} soal tersimpan. ${luput} soal Lelang Nekat dilewati karena belum ada jawabannya.` : kurang > 0 ? `${n} soal tersimpan. ${kurang} situasi Rebutan Selamat dilewati karena perannya kurang dari 8.` : `${n} soal tersimpan.`, luput > 0 || kurang > 0 ? 6000 : 2800); },
  orang(v) { L.ui.org = v; L.ui.lembar = 'orang'; },
  jadiHost() { L.be.set(`rooms/${L.kode}/meta/host`, L.ui.org).catch((e) => kabar(pesanGalat(e))); L.ui.lembar = null; },
  tendang() { L.be.set(`rooms/${L.kode}/pemain/${L.ui.org}`, null).catch((e) => kabar(pesanGalat(e))); L.ui.lembar = null; },
  resetPapan() { L.be.set(`rooms/${L.kode}/papan`, null); },
  async bagikan() { const text = `Ayo main Tongkrongan Asik! Kode room: ${L.kode}`; await bagi(text, tautan()); },
  async bagikanHasil() { const S = L.S; await bagi(`🏆 Tongkrongan Asik\n${peringkat(S.papan, S.ikut).map((x) => `${x.ke}. ${org(x.u).nama}: ${x.skor}`).join('\n')}${gelar(S).map((g) => `\n${g.gelar}: ${g.uids.map((u) => org(u).nama).join(', ')}`).join('')}`); },
  lobi() { L.ui.lembar = null; if (L.mesin) L.mesin.keLobi().catch((e) => kabar(pesanGalat(e))); },
  keluar() { if (L.ui.yakin === 'keluar') return keluar(); L.ui.yakin = 'keluar'; },
  kirim1() { kirim(1); }, stop() { if (L.ui.yakinStop) kirim('stop'); else L.ui.yakinStop = true; }, n(v) { L.ui.n = Math.max(0, Math.min(targetTawar(L.S.d), (L.ui.n ?? 5) + +v)); bunyi('ketuk'); },
  tawar() { kirim(L.ui.n ?? 5); }, putus(v) { bunyi('ketuk'); kirim(v); }, taruh(v) { if (!sudah()) kirim(v); },
  tik(v) { const i = +v, c = (kiriman() || {}).c || [], b = c.includes(i) ? c.filter((x) => x !== i) : [...c, i]; bunyi('ketuk'); kirim({ n: b.length, c: b }); },
  siapa(v) { if (sudah()) return; bunyi('ketuk'); L.akuPilih = { p: L.S.pid, v }; kirim(v); }, sapu(v) { if (sudah()) return; kirim(+v); },
  calon(v) {
    const k = kiriman() || {}, maks = L.S.ph === 'ulang' ? 1 : L.S.d.kursi; if (k.ok) return;
    let c = k.c || []; c = c.includes(v) ? c.filter((x) => x !== v) : maks === 1 ? [v] : [...c, v];
    if (c.length > maks) return kabar(`Maksimal ${maks} orang. Ketuk salah satu untuk membatalkannya.`);
    bunyi('ketuk'); kirim({ ok: false, c });
  },
  kunciCalon() { bunyi('ketuk'); kirim({ ok: true, c: (kiriman() || {}).c || [] }); },
  tebakPilih(v) { bunyi('ketuk'); if (!sudah()) kirim(v); },
  pilih(v) { if (L.S.game === 'mungkin') L.pilihanku = { ronde: L.S.ronde, gi: L.S.gi, v }; bunyi('ketuk'); kirim(v); },
  tebak() { const t = (L.ui.tebak || '').trim(); if (!t) return kabar('Tulis tebakanmu dulu.'); kirim(t); },
};
async function bagi(text, url) {
  try { if (navigator.share) return await navigator.share(url ? { text, url } : { text }); } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url ? text + '\n' + url : text); kabar('Tersalin. Tinggal tempel di grup.'); } catch { kabar(url || text, 6000); }
}
const AKSI_GAME = new Set(['calon', 'kunciCalon', 'sapu', 'siapa', 'kirim1', 'stop', 'n', 'tawar', 'taruh', 'tik', 'pilih', 'tebak', 'tebakPilih', 'putus']);
const kunciFase = () => (L.S ? L.S.pid + L.S.ph : '');
document.addEventListener('pointerdown', () => { L.tekanDi = kunciFase(); }, true);
document.addEventListener('click', (e) => {
  bukaSuara();
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  // Cegah ketukan yang ditujukan ke layar sebelumnya mengenai tombol di fase baru.
  if (L.S && AKSI_GAME.has(b.dataset.a) && (performance.now() - L.faseSejak < 700 || (e.detail > 0 && L.tekanDi !== kunciFase()))) return;
  if (b.dataset.a === 'tutupLatar') { if (e.target === b) { L.ui.lembar = null; gambar(); } return; }
  AKSI[b.dataset.a]?.(b.dataset.v); gambar();
});
document.addEventListener('input', (e) => {
  const k = e.target.dataset.i; if (!k) return;
  const ks = k.split('.'), last = ks.pop(); let o = L; for (const x of ks) o = o[x];
  if (k === 'kodeIsi') e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '');
  o[last] = e.target.value; if (k === 'nama') simpanan.set('nama', L.nama);
});
document.addEventListener('change', async (e) => {
  const jenis = e.target.dataset && e.target.dataset.berkas; if (!jenis) return;
  const f = [...e.target.files]; if (!f.length) return;
  const kata = (t) => { L.ui.proses = t; gambar(); };
  try {
    if (jenis === 'soal') { kata('Menyimpan soal...'); await simpanSoal(L.fb, await f[0].text()); }
    else { const { hasil, gagal } = await olahGambar(f, (i, n) => kata(`Menyiapkan gambar ${i} dari ${n}`)); if (!Object.keys(hasil).length) throw new Error('Tidak ada gambar yang dikenali. Pilih folder MLBB yang berisi Hero, Item, Spell, dan Creep.'); await simpanGambar(L.fb, hasil, (i, n) => kata(`Mengunggah ${i} dari ${n}`)); if (gagal) kabar(`${gagal} gambar tidak terbaca dan dilewati.`); }
    await bukaPaketPemilik(); kabar('Tersimpan di paket terkunci.');
  } catch (x) { console.error(x); kabar(pesanGalat(x), 6000); }
  kata(null);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.target.id === 'sandi' || e.target.id === 'email')) AKSI.masukPemilik();
  if (e.key === 'Escape' && L.ui.lembar) { L.ui.lembar = null; gambar(); }
  if (e.key === 'Enter' && e.target.dataset?.i === 'kodeIsi') AKSI.gabung();
  if (e.key === 'Enter' && e.target.dataset?.i === 'ui.tebak') AKSI.tebak();
  if ((e.key === ' ' || e.key === 'Enter') && 'tahan' in (e.target.dataset || {})) { e.preventDefault(); L.ui.lihat = true; gambar(); }
});
const tutupKata = () => { if (L.ui.lihat) { L.ui.lihat = false; gambar(); } };
document.addEventListener('pointerdown', (e) => { if (e.target.closest('[data-tahan]')) { L.ui.lihat = true; gambar(); } });
for (const n of ['pointerup', 'pointercancel', 'keyup', 'blur']) window.addEventListener(n, tutupKata);
document.addEventListener('contextmenu', (e) => { if (e.target.closest('[data-tahan],.hitung')) e.preventDefault(); });

gambar();
// Lanjutkan room yang tadi jika aplikasi tertutup atau dimuat ulang (maksimal 6 jam).
const lama = simpanan.get('room', null);
if (sudahDiatur() && simpanan.get('pemilik')) {
  try { L.fb = await FirebaseBackend.buat(); if (L.fb.punyaAkun()) await bukaPaketPemilik(); else simpanan.set('pemilik', null); } catch (e) { console.warn(e); }
  gambar();
}
if (L.layar === 'depan' && lama && Date.now() - lama.t < 6 * 3600e3 && L.nama && sudahDiatur() && (!L.kodeIsi || L.kodeIsi === lama.kode)) gabung(lama.kode, true);
// Pembaruan otomatis: di halaman depan langsung dimuat ulang, di room ditawarkan lewat tombol, saat bermain ditunda.
if ('serviceWorker' in navigator && (location.protocol === 'https:' || param.has('sw'))) {
  const sw = navigator.serviceWorker; let pernah = !!sw.controller;
  sw.addEventListener('controllerchange', () => {
    if (!pernah) { pernah = true; return; }
    if (L.layar === 'depan' && !L.ui.lembar && !L.sibuk) return location.reload();
    L.baru = true; gambar();
  });
  sw.register('sw.js', { updateViaCache: 'none' }).then((r) => {
    document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); });
    setInterval(() => r.update().catch(() => {}), 10 * 60e3);
  }).catch(() => {});
}
