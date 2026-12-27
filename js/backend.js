// Dua "server" dengan antarmuka yang sama:
//  - FirebaseBackend : main sungguhan antar-HP
//  - MemoryBackend   : latihan lawan bot di satu HP (tanpa internet)
import { firebaseConfig } from './firebase-config.js';

export const sudahDiatur = () => !!(firebaseConfig && firebaseConfig.apiKey && firebaseConfig.databaseURL && !/ISI_/.test(firebaseConfig.apiKey + firebaseConfig.databaseURL));

export class MemoryBackend {
  constructor(uid = 'saya') { this.uid = uid; this.tree = {}; this.subs = new Set(); this.lokal = true; }
  now() { return Date.now(); }
  waktu() { return Date.now(); }
  _get(p) { let n = this.tree; for (const k of p.split('/')) { if (n == null) return null; n = n[k]; } return n === undefined ? null : n; }
  _set(p, v) {
    const ks = p.split('/'); const last = ks.pop(); let n = this.tree;
    for (const k of ks) { if (typeof n[k] !== 'object' || n[k] === null) n[k] = {}; n = n[k]; }
    if (v === null || v === undefined) delete n[last]; else n[last] = structuredClone(v);
  }
  _emit() { for (const s of [...this.subs]) { const v = this._get(s.p); const j = JSON.stringify(v); if (j !== s.j) { s.j = j; s.cb(v && structuredClone(v)); } } }
  async get(p) { return structuredClone(this._get(p)); }
  async set(p, v) { this._set(p, v); this._emit(); }
  async update(m) { for (const [p, v] of Object.entries(m)) this._set(p, v); this._emit(); }
  on(p, cb) { const s = { p, cb, j: undefined }; this.subs.add(s); s.j = JSON.stringify(this._get(p)); cb(structuredClone(this._get(p))); return () => this.subs.delete(s); }
  onKoneksi(cb) { cb(true); return () => {}; }
  async saatPutus() {}
}

export class FirebaseBackend {
  static async buat() {
    const [A, U, D] = await Promise.all([
      import('../vendor/firebase-app.js'), import('../vendor/firebase-auth.js'), import('../vendor/firebase-database.js'),
    ]);
    const b = new FirebaseBackend();
    b.D = D;
    const app = A.initializeApp(firebaseConfig);
    // Disimpan di HP, supaya pemain tetap dikenali setelah aplikasi ditutup lalu dibuka lagi.
    const auth = U.initializeAuth(app, { persistence: U.browserLocalPersistence });
    b.db = D.getDatabase(app);
    if (firebaseConfig.uji) {
      U.connectAuthEmulator(auth, firebaseConfig.uji.auth, { disableWarnings: true });
      D.connectDatabaseEmulator(b.db, '127.0.0.1', firebaseConfig.uji.dbPort);
    }
    await auth.authStateReady();
    b.U = U; b.auth = auth;
    b.offset = 0;
    D.onValue(D.ref(b.db, '.info/serverTimeOffset'), (s) => { b.offset = s.val() || 0; });
    return b;
  }
  get uid() { return this.auth.currentUser ? this.auth.currentUser.uid : null; }
  async pastikan() { if (!this.auth.currentUser) await this.U.signInAnonymously(this.auth); }
  punyaAkun() { return !!(this.auth.currentUser && !this.auth.currentUser.isAnonymous); }
  masuk(email, sandi) { return this.U.signInWithEmailAndPassword(this.auth, email, sandi); }
  keluarAkun() { return this.U.signOut(this.auth); }
  now() { return Date.now() + this.offset; }
  waktu() { return this.D.serverTimestamp(); }
  async get(p) { return (await this.D.get(this.D.ref(this.db, p))).val(); }
  set(p, v) { return this.D.set(this.D.ref(this.db, p), v); }
  update(m) { return this.D.update(this.D.ref(this.db), m); }
  on(p, cb, err) { return this.D.onValue(this.D.ref(this.db, p), (s) => cb(s.val()), (e) => err && err(e)); }
  onKoneksi(cb) { return this.D.onValue(this.D.ref(this.db, '.info/connected'), (s) => cb(!!s.val())); }
  saatPutus(p, v) { return this.D.onDisconnect(this.D.ref(this.db, p)).set(v); }
}
