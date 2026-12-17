// Accounts service for modioros.com: a Cloudflare Worker with a D1 database bound as DB.
// Settings: ISSUER (Auth0 address, slash at the end), AUDIENCE, ORIGIN (https://modioros.com).
//   GET /me      progress and linked sign-ins     PUT /me    save progress ({ rev, data })
//   DELETE /me   erase the account                POST /link make a code; with { code }, join that account
const enc = new TextEncoder();
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const sha = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
class Stop extends Error { constructor(status, error) { super(error); this.status = status; } }

let keys = { issuer: '', at: 0, list: [] };
async function findKey(issuer, kid) {
  const have = () => keys.issuer === issuer && keys.list.find(k => k.kid === kid && k.kty === 'RSA');
  const age = Date.now() - keys.at;
  if (keys.issuer !== issuer || age > 3600e3 || (!have() && age > 60e3)) {
    const r = await fetch(issuer + '.well-known/jwks.json');
    if (!r.ok) throw new Stop(503, 'sign-in service unavailable');
    keys = { issuer, at: Date.now(), list: (await r.json()).keys || [] };
  }
  return have();
}
export async function whoIs(request, env) {
  const token = (request.headers.get('Authorization') || '').match(/^Bearer ([\w-]+)\.([\w-]+)\.([\w-]+)$/);
  const no = new Stop(401, 'sign in again');
  if (!token) throw no;
  let head, claims;
  try { [head, claims] = [1, 2].map(i => JSON.parse(new TextDecoder().decode(un64(token[i])))); } catch { throw no; }
  if (head.alg !== 'RS256' || !head.kid) throw no;
  const jwk = await findKey(env.ISSUER, head.kid);
  if (!jwk) throw no;
  const key = await crypto.subtle.importKey('jwk', { kty: 'RSA', n: jwk.n, e: jwk.e }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, un64(token[3]), enc.encode(token[1] + '.' + token[2]))) throw no;
  const now = Date.now() / 1000;
  if (claims.iss !== env.ISSUER || ![].concat(claims.aud).includes(env.AUDIENCE) || !(claims.exp > now) || claims.nbf > now + 60 || typeof claims.sub !== 'string' || !claims.sub || claims.sub.length > 255) throw no;
  return claims.sub;
}

const ids = v => Array.isArray(v) && v.length <= 200 && v.every(x => typeof x === 'string' && /^[\w-]{1,60}$/.test(x));
const CHECK = {
  saved: ids, done: ids, guest: v => v === true, ai: v => ['', 'claude', 'chatgpt', 'other'].includes(v),
  build: v => Array.isArray(v) && v.length === 3 && v.every(x => typeof x === 'string' && x.length <= 200),
  earn: v => v && typeof v === 'object' && Object.keys(v).every(k => ['device', 'steps'].includes(k)) && Number.isInteger(v.device) && v.device >= 0 && v.device < 100 && ids(v.steps),
};
export const clean = data => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Stop(400, 'bad data');
  for (const k of Object.keys(data)) if (!Object.hasOwn(CHECK, k) || !CHECK[k](data[k])) throw new Stop(400, 'bad data: ' + k.slice(0, 20));
  return data;
};
async function body(request) {
  const text = await request.text();
  if (text.length > 20000) throw new Stop(413, 'too big');
  if (!text) return {};
  try { const v = JSON.parse(text); if (v && typeof v === 'object') return v; } catch {}
  throw new Stop(400, 'bad request');
}
const provider = sub => sub.split('|').slice(0, sub.startsWith('oauth2|') || sub.startsWith('okta|') || sub.startsWith('oidc|') ? 2 : 1).join('|');

async function route(request, env) {
  const path = new URL(request.url).pathname, sub = await whoIs(request, env), db = env.DB, now = Date.now();
  const find = () => db.prepare('SELECT a.id, a.data, a.rev FROM identities i JOIN accounts a ON a.id = i.account WHERE i.sub = ?').bind(sub).first();
  const view = async a => ({ rev: a.rev, data: JSON.parse(a.data), ways: (await db.prepare('SELECT sub FROM identities WHERE account = ?').bind(a.id).all()).results.map(x => provider(x.sub)) });
  let me = await find();
  if (path === '/link' && request.method === 'POST') {
    const { code } = await body(request);
    if (code === undefined) {
      if (!me) throw new Stop(404, 'no account');
      const made = hex(crypto.getRandomValues(new Uint8Array(32)));
      await db.batch([
        db.prepare('DELETE FROM links WHERE expires < ? OR account = ?').bind(now, me.id),
        db.prepare('INSERT INTO links (code, account, expires) VALUES (?, ?, ?)').bind(await sha(made), me.id, now + 600e3),
      ]);
      return { code: made };
    }
    if (typeof code !== 'string' || !/^[0-9a-f]{64}$/.test(code)) throw new Stop(400, 'bad code');
    const link = await db.prepare('DELETE FROM links WHERE code = ? AND expires > ? RETURNING account').bind(await sha(code), now).first();
    if (!link) throw new Stop(410, 'that took too long');
    if (me && me.id !== link.account) throw new Stop(409, 'that sign-in already has its own account');
    if (!me) {
      await db.prepare('INSERT INTO identities (sub, account) SELECT ?, id FROM accounts WHERE id = ? ON CONFLICT (sub) DO NOTHING').bind(sub, link.account).run();
      me = await find();
      if (!me || me.id !== link.account) throw new Stop(409, 'could not link');
    }
    return view(me);
  }
  if (path !== '/me') throw new Stop(404, 'not found');
  if (request.method === 'DELETE') {
    if (me) await db.batch(['links WHERE account', 'identities WHERE account', 'accounts WHERE id'].map(t => db.prepare(`DELETE FROM ${t} = ?`).bind(me.id)));
    return { erased: true };
  }
  if (!['GET', 'PUT'].includes(request.method)) throw new Stop(405, 'not allowed');
  if (request.method === 'GET') return me ? view(me) : { rev: 0, data: {}, ways: [] };
  const sent = await body(request), data = JSON.stringify(clean(sent.data));
  if (!Number.isInteger(sent.rev)) throw new Stop(400, 'bad request');
  if (!me) {
    if (sent.rev !== 0) throw new Stop(409, 'changed elsewhere');
    const id = crypto.randomUUID();
    await db.batch([
      db.prepare('INSERT INTO accounts (id, data, rev, updated) SELECT ?, ?, 1, ? WHERE NOT EXISTS (SELECT 1 FROM identities WHERE sub = ?)').bind(id, data, now, sub),
      db.prepare('INSERT INTO identities (sub, account) SELECT ?, id FROM accounts WHERE id = ?').bind(sub, id),
    ]);
    me = await find();
    if (!me || me.id !== id) throw new Stop(409, 'changed elsewhere');
    return view(me);
  }
  const ok = await db.prepare('UPDATE accounts SET data = ?, rev = rev + 1, updated = ? WHERE id = ? AND rev = ? RETURNING id').bind(data, now, me.id, sent.rev).first();
  if (!ok) throw new Stop(409, 'changed elsewhere');
  return view(await find());
}

export default {
  async fetch(request, env) {
    const headers = { 'Access-Control-Allow-Origin': env.ORIGIN, 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, PUT, POST, DELETE', 'Access-Control-Max-Age': '600', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', Vary: 'Origin' };
    const origin = request.headers.get('Origin');
    if (origin && origin !== env.ORIGIN) return Response.json({ error: 'not allowed' }, { status: 403, headers });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    try { return Response.json(await route(request, env), { headers }); }
    catch (e) {
      if (!(e instanceof Stop)) console.error(e.message);
      return Response.json({ error: e instanceof Stop ? e.message : 'something went wrong' }, { status: e instanceof Stop ? e.status : 500, headers });
    }
  },
};
