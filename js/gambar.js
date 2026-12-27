// Ikon Mobile Legends. Semua ikon di bawah digambar sendiri untuk aplikasi ini, bukan aset resmi game.
import { HERO } from './mlbb.js';

// Foto (jika ada) datang dari paket terkunci milik pemilik, dikirim lewat room sebagai data gambar.
export const kunciGambar = (n) => { const k = String(n).toLowerCase().replace(/[^a-z0-9]/g, ''); return { buffmerah: 'orangebuff', buffbiru: 'purplebuff' }[k] || k; };
const sah = (u) => typeof u === 'string' && /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(u);

const P = {
  T: ['#2f6fd6', '<path d="M12 2.5 20 5.5v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6z" fill="#fff"/><path d="m7.5 10 4.5 3.5 4.5-3.5M8.5 14.5l3.5 2.700 3.5-2.700" stroke="C" stroke-width="2" fill="none"/>'],
  F: ['#d9661a', '<path d="M5 20 17 6" stroke="#fff" stroke-width="2.6"/><path d="M12 5c3-3 7-2 8-1 1 2 1 5-2 8-1-3-3-5-6-7z" fill="#fff"/><path d="M19 20 14 14" stroke="#fff" stroke-width="2.6"/>'],
  A: ['#7a35c9', '<path d="M20 4 9.5 17 7 14.5z" fill="#fff"/><path d="M5 13.5 10.5 19M7.5 16.5 4 20" stroke="#fff" stroke-width="2.4"/>'],
  M: ['#c22a8c', '<path d="M12 2.5 14.2 9.8 21.5 12l-7.3 2.2L12 21.5l-2.2-7.3L2.5 12l7.3-2.2z" fill="#fff"/><circle cx="19" cy="5" r="1.5" fill="#fff"/>'],
  K: ['#c98a00', '<circle cx="12" cy="12" r="6.5" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="12" cy="12" r="1.8" fill="#fff"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5" stroke="#fff" stroke-width="2.2"/>'],
  S: ['#0f9d4c', '<path d="M12 20.5C5 16 3 12 3 8.8 3 6 5 4 7.5 4 9.5 4 11 5 12 6.8 13 5 14.5 4 16.5 4 19 4 21 6 21 8.8c0 3.2-2 7.2-9 11.7z" fill="#fff"/><path d="M6.5 9c0-1.200.8-2 2-2" stroke="C" stroke-width="1.8" fill="none"/>'],
  serang: ['#c7342b', '<path d="M20 3v4L10 17l-3-3L17 3z" fill="#fff"/><path d="M5 13l6 6M7.5 16.5 4 20" stroke="#fff" stroke-width="2.4"/>'],
  sihir: ['#5a3fd0', '<path d="M4 20 13 11" stroke="#fff" stroke-width="2.8"/><circle cx="16" cy="8" r="4.6" fill="#fff"/><circle cx="16" cy="8" r="1.8" fill="C"/>'],
  tahan: ['#33689e', '<path d="M7 3 3 6l2 5 1-1v11h12V10l1 1 2-5-4-3c-1 2-3 3-5 3S8 5 7 3z" fill="#fff"/><path d="M9 13h6M9 17h6" stroke="C" stroke-width="1.8"/>'],
  kilat: ['#1492a8', '<path d="M3 18 9 6l2 8 4-8" fill="none" stroke="#fff" stroke-width="2.6"/><path d="m12 5 6-2 1 6z" fill="#fff"/>'],
  palu: ['#a8611a', '<path d="M11 3h7l3 5-3 5h-7z" fill="#fff"/><path d="M12 9 4 20" stroke="#fff" stroke-width="3"/>'],
  tebas: ['#a9131b', '<path d="M4 5c7-2 13 2 15 9-5-3-10-4-15-9z" fill="#fff"/><path d="M4 21h16M12 15v4" stroke="#fff" stroke-width="2.2"/>'],
  lari: ['#0f8f6f', '<path d="M13 5 21 12l-8 7v-4H9V9h4z" fill="#fff"/><path d="M2 8h5M2 12h5M2 16h5" stroke="#fff" stroke-width="2"/>'],
  bersih: ['#2a8fd0', '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" fill="#fff"/><path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" stroke="C" stroke-width="1.8" fill="none"/>'],
  api: ['#e0561b', '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z" fill="#fff"/>'],
  bola: ['#d0400f', '<circle cx="15.5" cy="8.5" r="5" fill="#fff"/><path d="M11 9 3 14M12 12 5 19M15 13l-5 7" stroke="#fff" stroke-width="2.2"/>'],
  kubah: ['#c99700', '<path d="M3 18a9 9 0 0 1 18 0z" fill="#fff"/><path d="M12 3v3M4.5 6l2 2M19.5 6l-2 2" stroke="#fff" stroke-width="2.2"/>'],
  batu: ['#6b6f86', '<path d="m4 20 2-9 5-6 6 2 3 6v7z" fill="#fff"/><path d="m11 5 1 7-5 4M12 12l6 3" stroke="C" stroke-width="1.7" fill="none"/>'],
  duri: ['#8f2140', '<path d="m12 2 2.5 6L21 6l-3 6 3 6-6.5-2L12 22l-2.5-6L3 18l3-6-3-6 6.5 2z" fill="#fff"/><circle cx="12" cy="12" r="2.4" fill="C"/>'],
  gerbang: ['#3d4fc4', '<path d="M5 21V11a7 7 0 0 1 14 0v10h-3V11a4 4 0 0 0-8 0v10z" fill="#fff"/><path d="M12 11v7m-2-2 2 2.5 2-2.5" stroke="#fff" stroke-width="1.8" fill="none"/>'],
  daun: ['#178a3f', '<path d="M20 4C9 4 4 9 5 18c9 1 15-4 15-14z" fill="#fff"/><path d="M4 21 14 10" stroke="C" stroke-width="1.9"/>'],
  menara: ['#4a5492', '<path d="M7 3h2v2h2V3h2v2h2V3h2v5l-2 2v8h2v3H7v-3h2v-8L7 8z" fill="#fff"/>'],
  monster: ['#5b2c8a', '<path d="M4 4l4 4a8 8 0 0 1 8 0l4-4v9a8 8 0 0 1-16 0z" fill="#fff"/><circle cx="9" cy="13" r="1.5" fill="C"/><circle cx="15" cy="13" r="1.5" fill="C"/>'],
  kura: ['#1b8a78', '<path d="M4 14a8 7 0 0 1 16 0z" fill="#fff"/><circle cx="21" cy="13" r="1.8" fill="#fff"/><path d="M7 15v3M17 15v3" stroke="#fff" stroke-width="2.6"/><path d="M9 14l3-5 3 5" stroke="C" stroke-width="1.5" fill="none"/>'],
  prajurit: ['#4a5492', '<circle cx="12" cy="8" r="4.5" fill="#fff"/><path d="M4 21c0-5 3-7 8-7s8 2 8 7z" fill="#fff"/>'],
  merah: ['#c7342b', '<circle cx="12" cy="12" r="7" fill="none" stroke="#fff" stroke-width="2.4"/><path d="m12 7 3 5-3 5-3-5z" fill="#fff"/>'],
  biru: ['#1f5eff', '<circle cx="12" cy="12" r="7" fill="none" stroke="#fff" stroke-width="2.4"/><path d="m12 7 3 5-3 5-3-5z" fill="#fff"/>'],
  medali: ['#b07a00', '<path d="M7 2h4l1 5 1-5h4l-3 8h-4z" fill="#fff"/><circle cx="12" cy="15.5" r="5.5" fill="#fff"/><path d="m12 12.5 1 2 2 .3-1.5 1.5.4 2.2-1.9-1-1.9 1 .4-2.2L9 14.8l2-.3z" fill="C"/>'],
  peta: ['#23703a', '<path d="M4 20V4h16M4 20h16V4M4 20 20 4" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="4.5" cy="19.5" r="2.5" fill="#fff"/><circle cx="19.5" cy="4.5" r="2.5" fill="#fff"/>'],
};
const NAMA = {
  Flicker: 'kilat', Retribution: 'palu', Execute: 'tebas', Sprint: 'lari', Purify: 'bersih', Inspire: 'api', Aegis: 'kubah', Petrify: 'batu', Vengeance: 'duri', Flameshot: 'bola', Arrival: 'gerbang', Revitalize: 'daun',
  Turtle: 'kura', Lord: 'monster', Lithowanderer: 'monster', turret: 'menara', minion: 'prajurit', 'buff merah': 'merah', 'buff biru': 'biru', 'push turret': 'menara', farming: 'prajurit',
  Warrior: 'medali', Elite: 'medali', Master: 'medali', Grandmaster: 'medali', Epic: 'medali', Legend: 'medali', Mythic: 'medali', 'Gold Lane': 'peta', 'EXP Lane': 'peta', jungler: 'peta', roamer: 'peta',
  Tank: 'T', Fighter: 'F', Assassin: 'A', Mage: 'M', Marksman: 'K', Support: 'S',
};
for (const n of ['Blade of Despair', 'Endless Battle', "Berserker's Fury", 'Windtalker', 'Malefic Roar', "Haas's Claws", 'Demon Hunter Sword', 'Sea Halberd', 'Rose Gold Meteor', 'Corrosion Scythe', 'Sky Piercer']) NAMA[n] = 'serang';
for (const n of ['Lightning Truncheon', 'Holy Crystal', 'Blood Wings', 'Genius Wand', 'Divine Glaive', 'Glowing Wand', 'Ice Queen Wand', 'Enchanted Talisman', 'Clock of Destiny', 'Feather of Heaven']) NAMA[n] = 'sihir';
for (const n of ['Immortality', 'Antique Cuirass', "Athena's Shield", 'Dominance Ice', 'Blade Armor', 'Cursed Helmet', 'Thunder Belt', 'Oracle']) NAMA[n] = 'tahan';
const KECIL = Object.fromEntries(Object.entries(NAMA).map(([k, v]) => [k.toLowerCase(), v]));

const svg = (k, uk) => { const [w, isi] = P[k]; return `<svg class="ik" width="${uk}" height="${uk}" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="-3" y="-3" width="30" height="30" fill="${w}"/>${isi.replaceAll('"C"', `"${w}"`)}</svg>`; };

// Gambar untuk satu nama (hero, spell, item, objektif). Kosong jika tidak dikenal.
export function gambarNama(n, uk = 24, foto = {}, ukFoto = uk) {
  const f = foto[kunciGambar(n)]; if (sah(f)) return `<img class="ik" src="${f}" width="${ukFoto}" height="${ukFoto}" alt="">`;
  const h = HERO[n]; if (h) return svg(h[0], uk);
  const k = KECIL[String(n).toLowerCase()]; return k ? svg(k, uk) : '';
}

// Peta tiga jalur generik.
export const petaBesar = () => `<svg class="peta" viewBox="0 0 200 200" role="img" aria-label="Peta tiga jalur"><rect width="200" height="200" rx="10" fill="#1f6b3a"/><path d="M0 60 140 200H0zM60 0l140 140V0z" fill="#185a30"/><path d="M-10 60C60 70 130 140 140 210" transform="matrix(0 1 1 0 0 0)" stroke="#3aa0d8" stroke-width="15" fill="none" opacity=".75"/>
<path d="M28 172V28h144M28 172h144V28M28 172 172 28" stroke="#d9b777" stroke-width="13" fill="none" stroke-linejoin="round"/>
${[[28, 128], [28, 84], [72, 172], [116, 172], [66, 134]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#1f5eff" stroke="#fff" stroke-width="2.5"/>`).join('')}${[[172, 72], [172, 116], [128, 28], [84, 28], [134, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#e3262f" stroke="#fff" stroke-width="2.5"/>`).join('')}
<path d="M14 160h28v28H14z" fill="#1f5eff" stroke="#fff" stroke-width="3"/><path d="M158 12h28v28h-28z" fill="#e3262f" stroke="#fff" stroke-width="3"/><path d="m60 52 9 9-9 9-9-9zM140 130l9 9-9 9-9-9z" fill="#ffd21e" stroke="#fff" stroke-width="2.5"/></svg>`;

// Gambar pendamping pertanyaan.
export function gambarSoal(q, foto = {}) {
  if (/\bmap\b/i.test(q)) return sah(foto.peta) ? `<img class="peta" src="${foto.peta}" alt="Peta">` : petaBesar();
  const deret = (a) => `<div class="deret">${a.map((k) => svg(k, 44)).join('')}</div>`;
  const r = { tank: 'T', fighter: 'F', assassin: 'A', mage: 'M', marksman: 'K', support: 'S' };
  const m = q.match(/hero (tank|fighter|assassin|mage|marksman|support)/i); if (m) return deret([r[m[1].toLowerCase()]]);
  if (/battle spell/i.test(q)) return deret(['kilat', 'palu', 'tebas', 'lari', 'bersih', 'api']);
  if (/item attack/i.test(q)) return deret(['serang']); if (/item magic/i.test(q)) return deret(['sihir']); if (/item defense/i.test(q)) return deret(['tahan']);
  if (/rank/i.test(q)) return deret(['medali']);
  if (/hero/i.test(q)) return deret(['T', 'F', 'A', 'M', 'K', 'S']);
  return '';
}
