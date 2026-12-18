import {initializeApp} from "firebase/app";
import {getAuth, signInAnonymously, onAuthStateChanged} from "firebase/auth";
import {getDatabase, ref, update, set, remove, onValue, get} from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBO6HZYWdXQwAWNpfm_LPrSZVGdYMlLLLQ",
  authDomain: "loup-garou-2bd06.firebaseapp.com",
  databaseURL: "https://loup-garou-2bd06-default-rtdb.firebaseio.com",
  projectId: "loup-garou-2bd06",
  storageBucket: "loup-garou-2bd06.firebasestorage.app",
  messagingSenderId: "833634773096",
  appId: "1:833634773096:web:9e40a113a944a9307e73dd"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);
let errFn = () => {};
const ready = new Promise((res, rej) => {
  onAuthStateChanged(auth, u => { if (u) res(u.uid); });
  signInAnonymously(auth).catch(e => { errFn(e); rej(e); });
});
ready.catch(() => {});
const P = (code, ...rest) => ref(db, ["games", code, ...rest].join("/"));
const on = (r, cb) => { let un = () => {}, dead = false;
  ready.then(() => { if (dead) return; un = onValue(r, s => cb(s.val()), e => errFn(e)); }).catch(() => {});
  return () => { dead = true; un(); }; };
const AR = (...r) => ref(db, ["admin", ...r].join("/"));
const w = fn => ready.then(fn);
window.FB = {
  ready,
  onError: fn => { errFn = fn; },
  gameSet: (c, d) => w(() => update(P(c, "meta"), d)),
  gameOn: (c, cb) => on(P(c, "meta"), cb),
  joinsOn: (c, cb) => on(P(c, "joins"), v => cb(v || {})),
  joinPut: (c, t, d) => w(() => update(P(c, "joins", t), d)),
  joinDel: (c, t) => w(() => remove(P(c, "joins", t))),
  joinOn: (c, t, cb) => on(P(c, "joins", t), cb),
  cardPut: (c, t, d) => w(() => update(P(c, "cards", t), d)),
  cardDel: (c, t) => w(() => remove(P(c, "cards", t))),
  cardOn: (c, t, cb) => on(P(c, "cards", t), cb),
  votesOn: (c, cb) => on(P(c, "votes"), v => cb(v || {})),
  actsOn: (c, cb) => on(P(c, "acts"), v => cb(v || {})),
  actPut: (c, t, d) => w(() => set(P(c, "acts", t), d)),
  gmPut: (t, d) => w(() => set(ref(db, "gm/" + t), d)),
  gmGet: t => w(() => get(ref(db, "gm/" + t))).then(s => s.val()),
  gmTokSet: (c, t) => w(() => set(P(c, "gmtok"), t)),
  claim: (c, uid, t) => w(() => set(P(c, "claims", uid), { tok: t })),
  votePut: (c, t, d) => w(() => update(P(c, "votes", t), d)),
  adminSalt: () => w(() => get(AR("salt"))).then(s => s.val()),
  adminLogin: h => w(uid => set(AR("login", uid), h)),
  adminLogout: () => w(uid => remove(AR("login", uid))),
  adminSetup: (salt, h) => w(async uid => { await set(AR("salt"), salt); await set(AR("cfg"), h); await set(AR("login", uid), h); }),
  adminChange: (salt, h) => w(async uid => { await set(AR("salt"), salt); await set(AR("cfg"), h); await set(AR("login", uid), h); }),
  idxPut: (c, d) => w(() => update(AR("idx", c), d)),
  idxList: () => w(() => get(AR("idx"))).then(s => s.val() || {}),
  adminGame: c => w(async () => { const [m, j] = await Promise.all([get(P(c, "meta")), get(P(c, "joins"))]); return { meta: m.val(), joins: j.val() || {} }; }),
  adminDel: c => w(async () => { await remove(AR("idx", c)); await remove(P(c)); }),
};
