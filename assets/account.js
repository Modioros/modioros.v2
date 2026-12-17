// Sign-in for My space. Loads only when _source/accounts/config.mjs is filled in.
(() => {
const box = document.querySelector('#account'); if (!box) return;
const C = JSON.parse(box.dataset.config), KEYS = ['build', 'saved', 'done', 'earn', 'guest', 'ai'], BACK = location.origin + location.pathname;
const $ = s => box.querySelector(s), say = t => { $('#accountmsg').textContent = t; };
const read = (s, k) => { try { return JSON.parse(s.getItem('modioros-' + k)); } catch (e) { return null; } };
const write = (s, k, v) => { try { v === null ? s.removeItem('modioros-' + k) : s.setItem('modioros-' + k, JSON.stringify(v)); } catch (e) {} };
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
const random = () => b64(crypto.getRandomValues(new Uint8Array(32)));
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
const local = () => { const d = {}; KEYS.forEach(k => { const v = read(localStorage, k); if (v !== null) d[k] = v; }); return d; };
// What changed here since the last save wins; everything else comes from the account.
const merge = (base, mine, theirs) => {
  const out = {};
  KEYS.forEach(k => {
    let v;
    if (k === 'saved' || k === 'done') {
      const [b, m, t] = [base, mine, theirs].map(x => Array.isArray(x[k]) ? x[k] : []);
      v = [...new Set([...t.filter(x => m.includes(x) || !b.includes(x)), ...m.filter(x => !b.includes(x))])];
    } else v = k in mine && !same(mine[k], base[k]) ? mine[k] : theirs[k] ?? mine[k];
    if (v !== undefined && v !== null) out[k] = v;
  });
  return out;
};
let token = null;
const session = () => { const s = read(sessionStorage, 'session'); return s && s.until > Date.now() ? s.token : null; };
const call = async (method, path, data) => {
  const r = await fetch(C.api + path, { method, headers: { Authorization: 'Bearer ' + token, ...(data && { 'Content-Type': 'application/json' }) }, body: data && JSON.stringify(data) });
  const out = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(out.error || ''), { status: r.status });
  return out;
};
const label = way => { const w = way.split('|'), hit = C.ways.find(x => x[0] === w[0] || x[0] === w[1]); return hit ? hit[1] : 'another sign-in'; };
const draw = ways => {
  box.dataset.state = token ? 'in' : 'out';
  $('#signedin').hidden = !token;
  $('#waystitle').textContent = token ? 'Link another sign-in' : 'Keep your progress on every device';
  if (token) $('#linked').textContent = 'Linked: ' + [...new Set(ways.map(label))].join(', ') + '.';
};
const sync = async () => {
  for (let tries = 0; ; tries++) {
    const now = await call('GET', '/me'), mine = local(), base = Object.keys(mine).length ? read(localStorage, 'base') || {} : {}, data = merge(base, mine, now.data);
    try {
      const done = now.rev && same(KEYS.map(k => data[k]), KEYS.map(k => now.data[k])) ? now : await call('PUT', '/me', { rev: now.rev, data });
      KEYS.forEach(k => write(localStorage, k, done.data[k] ?? null)); write(localStorage, 'base', done.data);
      dispatchEvent(new Event('modioros-data')); draw(done.ways); return;
    } catch (e) { if (e.status !== 409 || tries > 2) throw e; }
  }
};
const start = async way => {
  const go = { state: random(), nonce: random(), verifier: random(), way };
  if (token) go.link = (await call('POST', '/link', {})).code;
  write(sessionStorage, 'go', go);
  if (!same(read(sessionStorage, 'go'), go)) { say('This browser is blocking saved data, so sign-in can\u2019t finish. Try outside private browsing.'); return; }
  const challenge = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(go.verifier)));
  location.assign(C.issuer + 'authorize?' + new URLSearchParams({ response_type: 'code', client_id: C.client, redirect_uri: BACK, scope: 'openid', audience: C.audience, connection: way, state: go.state, nonce: go.nonce, code_challenge: challenge, code_challenge_method: 'S256' }));
};
const finish = async q => {
  const go = read(sessionStorage, 'go'); write(sessionStorage, 'go', null);
  history.replaceState(null, '', location.pathname);
  if (!go || q.get('state') !== go.state) throw new Error('start again');
  if (q.get('error')) throw new Error('cancelled');
  const r = await fetch(C.issuer + 'oauth/token', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ grant_type: 'authorization_code', client_id: C.client, code: q.get('code'), code_verifier: go.verifier, redirect_uri: BACK }) });
  if (!r.ok) throw new Error('start again');
  const t = await r.json(), id = JSON.parse(atob(t.id_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
  if (id.nonce !== go.nonce || id.iss !== C.issuer || ![].concat(id.aud).includes(C.client) || !(id.exp * 1000 > Date.now())) throw new Error('start again');
  const was = session(); token = t.access_token;
  if (go.link) {
    try { await call('POST', '/link', { code: go.link }); }
    catch (e) { token = was; throw e; }
  }
  write(sessionStorage, 'session', { token, until: Date.now() + Math.min(t.expires_in || 0, 86400) * 1000 - 30000 });
};
const out = () => { token = null; write(sessionStorage, 'session', null); draw([]); };
const fail = e => {
  if (e.status === 401) out();
  say(e.status === 409 && /own account/.test(e.message) ? 'That sign-in already has its own MoDiorOS account, so nothing was changed.'
    : e.status === 410 ? 'That took too long. Try linking it again.' : e.status === 401 ? 'Your sign-in ended. Sign in again to save.'
    : e.message === 'cancelled' ? 'Sign-in was cancelled. Your guest progress is still here.' : 'That didn\u2019t work. Your progress is still on this device. Try again.');
};
box.querySelectorAll('[data-way]').forEach(b => b.addEventListener('click', () => { say('Opening ' + b.dataset.name + '\u2026'); start(b.dataset.way).catch(fail); }));
$('#syncnow').addEventListener('click', () => sync().then(() => say('Saved.'), fail));
$('#signout').addEventListener('click', () => { out(); say('Signed out. A copy of your progress stays on this device until you tap Erase everything.'); });
addEventListener('modioros-erased', out);
let sure = false;
$('#unaccount').addEventListener('click', async e => {
  const b = e.currentTarget;
  if (!sure) { sure = true; b.textContent = 'Tap again to delete it'; setTimeout(() => { sure = false; b.textContent = 'Delete my account'; }, 5000); return; }
  sure = false; b.textContent = 'Delete my account';
  try { await call('DELETE', '/me'); write(localStorage, 'base', null); out(); say('Your saved progress is deleted from our service. The copy on this device is still here.'); } catch (x) { fail(x); }
});
(async () => {
  const q = new URLSearchParams(location.search);
  token = session();
  try {
    let said = '';
    if (q.has('state') && (q.has('code') || q.has('error'))) { try { await finish(q); said = 'Your progress is saved to your account.'; } catch (e) { fail(e); if (token) await sync(); else draw([]); return; } }
    if (token) { await sync(); if (said) say(said); } else draw([]);
  } catch (e) { fail(e); if (!token) draw([]); }
})();
})();
