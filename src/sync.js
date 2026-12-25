// Keeps this device and the account the same. Knows nothing about the service behind it: `remote.exchange(uid, join)` reads, joins and writes in one step.
import { merge } from './merge.js';
const KEY = 'atlas-sync-1', copy = o => JSON.parse(JSON.stringify(o));
export const hasAccount = (box = localStorage) => { try { return !!box.getItem(KEY); } catch { return false; } };
export function makeSync({ S, remote, box = localStorage, wait = 4000, online = () => navigator.onLine !== false, now = Date.now, changed = () => {}, status = () => {} }) {
  let uid = null, busy = null, timer = 0, dirty = false, last = 0; const load = () => { try { return JSON.parse(box.getItem(KEY)); } catch { return null; } };
  const keep = base => box.setItem(KEY, JSON.stringify({ uid, base, last })), say = s => status(api.state = s);
  async function run() {
    const me = uid, mem = load(), base = mem?.uid === me ? mem.base : null, start = copy(S.db); let sent = start; dirty = false; say('busy');
    // With no agreed base this is the first meeting: a local "start over" must not wipe the account.
    const agreed = await remote.exchange(me, r => { if (r && !S.isBackup(r)) throw Object.assign(new Error('unreadable'), { code: 'atlas/unreadable' }); if (base && !r) throw Object.assign(new Error('gone'), { code: 'atlas/gone' }); // deleted on another device: do not bring it back
      sent = base || !r ? start : { ...start, epoch: r.epoch || 0 }; return merge(base, sent, r); });
    if (uid !== me) return; // signed out meanwhile
    const cur = copy(S.db); if ((cur.epoch || 0) === (start.epoch || 0)) cur.epoch = sent.epoch || 0; const next = merge(sent, cur, agreed), other = JSON.stringify({ ...next, epoch: 0 }) !== JSON.stringify({ ...S.db, epoch: 0 }); last = now(); keep(agreed); S.adopt(next); say('ok'); if (other) changed();
  }
  const api = { state: 'off', get last() { return last; }, get uid() { return uid; },
    // Another person signs in on this device: their progress replaces what is here, it is never mixed.
    async start(id) { const mem = load(); if (mem && mem.uid !== id) { S.adopt(S.empty()); box.removeItem(KEY); changed(); } uid = id; last = mem?.uid === id ? mem.last || 0 : 0; if (!load()) keep(null); return api.now(); },
    touch() { dirty = true; if (uid) { clearTimeout(timer); timer = setTimeout(() => api.now(), wait); } },
    async now() { clearTimeout(timer); if (!uid) return false; if (!online()) { say('offline'); return false; } if (busy) { await busy; return dirty ? api.now() : api.state === 'ok'; }
      busy = run().then(() => true, e => { dirty = true; api.error = e; say(/unavailable|network|offline/i.test(e?.code + e?.message) ? 'offline' : 'error'); return false; }); const ok = await busy; busy = null; return ok; },
    get pending() { return dirty; },
    // The session ended by itself: keep everything, and remember whose it is.
    pause() { clearTimeout(timer); uid = null; say('off'); },
    // After signing out nothing of this person stays on the device.
    stop({ wipe = true } = {}) { clearTimeout(timer); uid = null; box.removeItem(KEY); if (wipe) S.adopt(S.empty()); dirty = false; say('off'); } };
  return api;
}
