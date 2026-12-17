// Stand-in for Auth0 and for Cloudflare, so the whole sign-in can be tested on one computer.
import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, existsSync, statSync } from 'node:fs';
import worker from '../worker.mjs';
const site = process.argv[2], S = 'http://127.0.0.1:8201', I = 'http://127.0.0.1:8202/', A = 'http://127.0.0.1:8203';
const sql = new DatabaseSync(':memory:'); sql.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf8'));
const run = (q, v) => { const s = sql.prepare(q); return /RETURNING|^SELECT/.test(q) ? { results: s.all(...v) } : { results: [], meta: s.run(...v) }; };
const DB = { prepare: q => { const mk = v => ({ bind: (...x) => mk(x), first: async () => run(q, v).results[0] ?? null, all: async () => run(q, v), run: async () => run(q, v), go: () => run(q, v) }); return mk([]); },
  batch: async l => { sql.exec('BEGIN'); try { const o = l.map(x => x.go()); sql.exec('COMMIT'); return o; } catch (e) { sql.exec('ROLLBACK'); throw e; } } };
const u = x => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');
const alg = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) };
const pair = await crypto.subtle.generateKey(alg, true, ['sign', 'verify']), evil = await crypto.subtle.generateKey(alg, true, ['sign', 'verify']);
const jwk = { ...await crypto.subtle.exportKey('jwk', pair.publicKey), kid: 'k1', use: 'sig' };
const sign = async (c, key = pair.privateKey, h = {}) => { const m = u({ alg: 'RS256', typ: 'JWT', kid: 'k1', ...h }) + '.' + u(c); return m + '.' + Buffer.from(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, Buffer.from(m))).toString('base64url'); };
const now = () => Math.floor(Date.now() / 1000), good = sub => ({ iss: I, aud: ['https://modioros.com/accounts', I + 'userinfo'], sub, exp: now() + 3600 });
const codes = new Map(); let who = {}, deny = false;
const read = async q => { let b = ''; for await (const c of q) b += c; return b; };
createServer((q, r) => { let p = new URL(q.url, S).pathname; if (p.endsWith('/')) p += 'index.html'; const f = site + p; if (!existsSync(f) || statSync(f).isDirectory()) return r.writeHead(404).end(); r.writeHead(200, { 'Content-Type': { html: 'text/html', js: 'text/javascript', css: 'text/css' }[f.split('.').pop()] || 'application/octet-stream' }).end(readFileSync(f)); }).listen(8201);
createServer(async (q, r) => {
  const l = new URL(q.url, I), p = l.searchParams, h = { 'Access-Control-Allow-Origin': S, 'Access-Control-Allow-Headers': 'Content-Type', 'Content-Type': 'application/json' };
  if (q.method === 'OPTIONS') return r.writeHead(204, h).end();
  if (l.pathname === '/.well-known/jwks.json') return r.writeHead(200, h).end(JSON.stringify({ keys: [jwk] }));
  if (l.pathname === '/set') { who = Object.fromEntries(p); deny = p.has('deny'); return r.writeHead(200, h).end('{}'); }
  if (l.pathname === '/mint') { const c = { ...good('apple|mint'), ...JSON.parse(p.get('c') || '{}') }; return r.writeHead(200, h).end(JSON.stringify(await sign(c, p.has('evil') ? evil.privateKey : undefined, JSON.parse(p.get('h') || '{}')))); }
  if (l.pathname === '/authorize') {
    const t = new URL(p.get('redirect_uri')); t.searchParams.set('state', p.get('state'));
    if (deny) t.searchParams.set('error', 'access_denied'); else { const c = crypto.randomUUID(); codes.set(c, Object.fromEntries(p)); t.searchParams.set('code', c); }
    return r.writeHead(302, { Location: t.href }).end();
  }
  if (l.pathname === '/oauth/token') {
    const b = JSON.parse(await read(q)), a = codes.get(b.code); codes.delete(b.code);
    const c = b.code_verifier && Buffer.from(await crypto.subtle.digest('SHA-256', Buffer.from(b.code_verifier))).toString('base64url');
    if (!a || c !== a.code_challenge || a.code_challenge_method !== 'S256' || a.client_id !== b.client_id || a.redirect_uri !== b.redirect_uri || a.scope !== 'openid') return r.writeHead(403, h).end('{}');
    const sub = who[a.connection] || a.connection + '|1';
    return r.writeHead(200, h).end(JSON.stringify({ access_token: await sign(good(sub)), id_token: await sign({ iss: I, aud: b.client_id, sub, nonce: a.nonce, exp: now() + 3600 }), expires_in: 3600 }));
  }
  r.writeHead(404).end();
}).listen(8202);
createServer(async (q, r) => {
  if (q.url === '/dump') return r.end(JSON.stringify(['accounts', 'identities', 'links'].map(t => sql.prepare('SELECT * FROM ' + t).all())));
  const b = await read(q), o = await worker.fetch(new Request(A + q.url, { method: q.method, headers: q.headers, body: b || undefined }), { DB, ISSUER: I, AUDIENCE: 'https://modioros.com/accounts', ORIGIN: S });
  r.writeHead(o.status, Object.fromEntries(o.headers)).end(Buffer.from(await o.arrayBuffer()));
}).listen(8203, () => console.log('ready'));
