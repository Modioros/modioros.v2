# Run: python3 _source/accounts/test/test.py  (needs Node 22, Playwright and Chrome)
import json, re, shutil, subprocess, sys, tempfile, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright
root = Path(__file__).resolve().parents[3]; tmp = Path(tempfile.mkdtemp()) / 'site'
shutil.copytree(root, tmp, ignore=shutil.ignore_patterns('.git'))
cfg = tmp / '_source/accounts/config.mjs'; t = cfg.read_text()
for k, v in (('issuer', 'http://127.0.0.1:8202/'), ('client', 'test-client'), ('api', 'http://127.0.0.1:8203')): t = re.sub(k + r": '[^']*'", k + ": '" + v + "'", t, count=1)
cfg.write_text(t); subprocess.run(['node', '_source/write.mjs', '.'], cwd=tmp, check=True, stdout=subprocess.DEVNULL)
srv = subprocess.Popen(['node', '--no-warnings', str(root / '_source/accounts/test/server.mjs'), str(tmp)], stdout=subprocess.PIPE); srv.stdout.readline()
S, I, A = 'http://127.0.0.1:8201', 'http://127.0.0.1:8202', 'http://127.0.0.1:8203'; bad = 0
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
def ok(n, x):
    global bad; bad += not x; print('PASS' if x else 'FAIL', n)
def api(m, p, tok=None, data=None, origin=S):
    h = {'Content-Type': 'application/json', **({'Origin': origin} if origin else {}), **({'Authorization': 'Bearer ' + tok} if tok else {})}
    try:
        with op.open(urllib.request.Request(A + p, method=m, headers=h, data=None if data is None else json.dumps(data).encode())) as r: return r.status, json.loads(r.read() or b'{}')
    except urllib.error.HTTPError as e: return e.code, json.loads(e.read() or b'{}')
def get(u): return json.loads(op.open(u).read())
def mint(c=None, h=None, evil=False): return get(I + '/mint?' + urllib.parse.urlencode({'c': json.dumps(c or {}), 'h': json.dumps(h or {}), **({'evil': 1} if evil else {})}))
dump = lambda: get(A + '/dump')
try:
    good = mint(); ok('good token accepted', api('GET', '/me', good)[0] == 200)
    for n, k in (('no token', None), ('forged signature', mint(evil=True)), ('expired', mint({'exp': 1})), ('wrong issuer', mint({'iss': 'https://evil.example/'})), ('wrong audience', mint({'aud': 'other'})), ('alg none', mint(h={'alg': 'none'})), ('unknown key', mint(h={'kid': 'zz'})), ('no exp', mint({'exp': None}))): ok('refused: ' + n, api('GET', '/me', k)[0] == 401)
    ok('refused: other website', api('GET', '/me', good, origin='https://evil.example')[0] == 403)
    for n, d in (('unknown field', {'name': 'Amina'}), ('script in list', {'done': ['<img>']}), ('huge list', {'done': ['a'] * 201}), ('bad plan', {'build': ['a']})): ok('refused data: ' + n, api('PUT', '/me', good, {'rev': 0, 'data': d})[0] == 400)
    ok('refused: too big', api('PUT', '/me', good, {'rev': 0, 'data': {}, 'x': 'a' * 21000})[0] == 413)
    ok('first save', api('PUT', '/me', good, {'rev': 0, 'data': {'done': ['start']}})[1].get('rev') == 1)
    ok('old copy cannot overwrite', api('PUT', '/me', good, {'rev': 0, 'data': {}})[0] == 409)
    other = mint({'sub': 'apple|other'}); ok('accounts are separate', api('GET', '/me', other)[1]['data'] == {})
    code = api('POST', '/link', good, {})[1]['code']; ok('code not stored in plain text', code not in json.dumps(dump()))
    ok('link works once', api('POST', '/link', other, {'code': code})[0] == 200 and api('POST', '/link', mint({'sub': 'apple|third'}), {'code': code})[0] == 410)
    api('DELETE', '/me', good); ok('delete removes everything', dump() == [[], [], []])
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); errs = []
        def person():
            c = b.new_context(viewport={'width': 360, 'height': 780}); c.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort()); g = c.new_page()
            g.on('pageerror', lambda e: errs.append(str(e))); g.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'Content Security' in m.text else None); return g
        def says(g, x): g.wait_for_function('x => document.querySelector("#accountmsg").textContent.includes(x)', arg=x, timeout=8000); return True
        a = person(); a.goto(S + '/me/'); a.fill('#name', 'Amina'); a.click('#begin'); a.wait_for_url('**/lessons/**'); a.check('[data-done=start]'); a.goto(S + '/me/')
        ok('no sideways scroll', a.evaluate('document.documentElement.scrollWidth<=innerWidth'))
        get(I + '/set?deny=1'); a.click('[data-way=apple]'); ok('cancel keeps guest progress', says(a, 'cancelled') and a.inner_text('#lessonsdone') == '1 of 5 done')
        get(I + '/set'); a.click('[data-way=apple]'); ok('guest becomes Apple account', says(a, 'saved to your account') and 'Apple' in a.inner_text('#linked') and a.inner_text('#lessonsdone') == '1 of 5 done')
        ok('address is clean', a.url == S + '/me/'); ok('name never sent', 'Amina' not in json.dumps(dump()))
        a.click('[data-way=google-oauth2]'); ok('second sign-in linked', says(a, 'saved to your account') and 'Google' in a.inner_text('#linked') and 'Apple' in a.inner_text('#linked')); ok('still one account', len(dump()[0]) == 1 and len(dump()[1]) == 2)
        a.screenshot(path='/tmp/signin.png', full_page=True)
        d = person(); d.goto(S + '/lessons/'); d.check('[data-done=ai]'); d.goto(S + '/me/'); d.click('[data-way=google-oauth2]'); ok('new device gets both sets of progress', says(d, 'saved') and d.inner_text('#lessonsdone') == '2 of 5 done')
        a.click('#syncnow'); says(a, 'Saved.'); ok('first device catches up', a.inner_text('#lessonsdone') == '2 of 5 done')
        d.goto(S + '/lessons/'); d.uncheck('[data-done=start]'); d.goto(S + '/me/'); d.wait_for_selector('#signedin:not([hidden])'); d.click('#syncnow'); says(d, 'Saved.'); a.click('#syncnow'); a.wait_for_timeout(600); ok('unticking carries over', a.inner_text('#lessonsdone') == '1 of 5 done')
        e = person(); get(I + '/set?okta=okta|school|9'); e.goto(S + '/me/'); e.click('[data-way=okta]'); ok('Okta account', says(e, 'saved') and 'Okta' in e.inner_text('#linked'))
        e.click('[data-way=apple]'); ok('cannot take over an account in use', says(e, 'already has its own') and len(dump()[0]) == 2 and len(dump()[1]) == 3)
        f = person(); f.goto(S + '/me/?code=x&state=y'); ok('made-up return link refused', says(f, 'work') and f.is_hidden('#signedin'))
        a.click('#erase'); a.click('#erase'); ok('erase signs out here, account stays', a.is_hidden('#signedin') and a.inner_text('#lessonsdone') == '0 of 5 done' and len(dump()[0]) == 2)
        d.click('#unaccount'); d.click('#unaccount'); ok('delete my account', says(d, 'deleted') and len(dump()[0]) == 1 and len(dump()[1]) == 1)
        ok('no script or security errors', not errs); print(errs) if errs else None; b.close()
finally: srv.kill()
print('All passed' if not bad else f'{bad} FAILED'); sys.exit(bool(bad))
