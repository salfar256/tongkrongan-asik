// Paket terkunci: soal dan gambar disimpan di /paket/mlbb. Rules hanya mengizinkan akun yang UID-nya tertulis di /pemilik.
import { pasangPaket, bacaLelang, bacaPenyusup, bacaMungkin } from './soal.js';
import { kunciGambar } from './gambar.js';

const DI = 'paket/mlbb';
export async function periksaPemilik(fb) {
  const uid = fb.uid; let p = null;
  try { p = await fb.get('pemilik'); } catch { /* ditolak = bukan pemilik */ }
  if (p !== uid) { lupakanPaket(); return { ok: false, uid }; }
  const x = (await fb.get(DI)) || {};
  pasangPaket('mlbb', x.soal || {});
  return { ok: true, uid, gambar: x.gambar || {} };
}
export const lupakanPaket = () => pasangPaket('mlbb', null);

export async function simpanSoal(fb, teks) {
  let x; try { x = JSON.parse(teks); } catch { throw new Error('Berkas soal bukan JSON yang benar.'); }
  const s = {}; for (const k of ['lelang', 'penyusup', 'mungkin', 'siapa', 'rebutan']) s[k] = typeof x[k] === 'string' ? x[k] : '';
  if (!bacaLelang(s.lelang).length && !bacaPenyusup(s.penyusup).length && !bacaMungkin(s.mungkin).length) throw new Error('Berkas ini tidak berisi soal.');
  await fb.set(DI + '/soal', s);
}

// Folder yang dipakai dan bagian gambar yang diambil. Gambar Creep berupa halaman panjang, jadi hanya bagian atasnya.
const potong = {
  hero: (w, h) => { const s = Math.min(w, h); return [(w - s) / 2, 0, s, s]; },
  item: (w, h) => [0, 0, w, h], spell: (w, h) => [0, 0, w, h],
  creep: (w, h) => { const s = Math.min(w, h * 0.27); return [(w - s) / 2, 0, s, s]; },
  peta: (w, h) => [w * 0.025, h * 0.2, w * 0.51, h * 0.275],
};
function kecilkan(img, [x, y, w, h], lebar, mutu) {
  const c = document.createElement('canvas'); c.width = lebar; c.height = Math.round(lebar * h / w);
  const k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(img, x, y, w, h, 0, 0, c.width, c.height);
  return c.toDataURL('image/webp', mutu);
}
export async function olahGambar(berkas, maju) {
  const daftar = [];
  for (const f of berkas) {
    if (!/\.(png|jpe?g|webp)$/i.test(f.name)) continue;
    const bagian = (f.webkitRelativePath || f.name).split('/'), folder = (bagian[bagian.length - 2] || '').toLowerCase(), nama = f.name.replace(/\.[^.]+$/, '');
    if (['hero', 'item', 'spell', 'creep'].includes(folder)) daftar.push([f, kunciGambar(nama), folder]);
    else if (/^map-1\b/i.test(nama)) daftar.push([f, 'peta', 'peta']);
  }
  const hasil = {}; let gagal = 0;
  for (let i = 0; i < daftar.length; i++) {
    const [f, k, j] = daftar[i];
    try {
      const img = await createImageBitmap(f), p = potong[j](img.width, img.height);
      hasil[k] = j === 'peta' ? { b: kecilkan(img, p, 420, 0.7) } : { k: kecilkan(img, p, 72, 0.7), b: kecilkan(img, p, 240, 0.72) };
      img.close();
    } catch { gagal++; }
    if (i % 5 === 0) { maju(i + 1, daftar.length); await new Promise((r) => setTimeout(r)); }
  }
  return { hasil, gagal };
}
export async function simpanGambar(fb, hasil, maju) {
  const k = Object.keys(hasil);
  for (let i = 0; i < k.length; i += 25) {
    maju(Math.min(i + 25, k.length), k.length);
    await fb.update(Object.fromEntries(k.slice(i, i + 25).map((x) => [`${DI}/gambar/${x}`, hasil[x]])));
  }
}
