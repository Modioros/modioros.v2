(() => {
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const gap = $('#gap');
if (gap) {
  const hour = tz => +new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', hourCycle: 'h23' }).format(new Date());
  gap.textContent = (hour('Africa/Ndjamena') - hour('America/Chicago') + 24) % 24 + ' AM';
}
const copy = async (text, button) => {
  const was = button.textContent;
  try { await navigator.clipboard.writeText(text); button.textContent = button.dataset.said || 'Copied'; }
  catch (e) { button.textContent = 'Press and hold the text to copy'; }
  setTimeout(() => { button.textContent = was; }, 2500);
};
$$('[data-copy]').forEach(b => b.addEventListener('click', () => copy($(b.dataset.copy).textContent, b)));
const goal = $('#goal');
if (goal) goal.addEventListener('submit', e => {
  e.preventDefault();
  const v = goal.querySelector('input').value.trim();
  location.href = goal.action + (v ? '#' + encodeURIComponent(v) : '');
});
const ask = $('#ask');
if (!ask) return;
const Q = [['What do you want to build?', 'A tutoring club, an app, a song'], ['How will you know it\u2019s done?', 'Ten students show up on the first day'], ['When do you want it done?', 'By January 31']];
const KEY = 'modioros-build', field = $('#answer'), plan = $('#plan');
let a = ['', '', ''], i = 0;
try { const s = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(s) && s.length === 3) a = s.map(String); } catch (e) {}
if (location.hash.length > 1) {
  try { a = [decodeURIComponent(location.hash.slice(1)).slice(0, 200), '', '']; i = 1; } catch (e) {}
  history.replaceState(null, '', location.pathname);
} else if (a.every(Boolean)) i = 3;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} };
const draw = focus => {
  ask.hidden = i > 2; plan.hidden = i < 3;
  if (i < 3) {
    $('#count').textContent = 'Question ' + (i + 1) + ' of 3';
    $('#question').textContent = Q[i][0];
    field.placeholder = Q[i][1]; field.value = a[i];
    $('#next').textContent = i < 2 ? 'Next' : 'Make my plan';
    $('#back').hidden = i === 0;
    if (focus) field.focus();
  } else {
    a.forEach((t, k) => { $('#p' + k).textContent = t; });
    const text = 'I want to build: ' + a[0] + '\nIt is done when: ' + a[1] + '\nI want to finish: ' + a[2] + '\n\nHelp me get there. Ask me one question at a time, keep every step small enough to finish in a day, and start with the first step I can do today.';
    $('#text').textContent = text;
    $('#claude').href = 'https://claude.ai/new?q=' + encodeURIComponent(text);
    $('#chatgpt').href = 'https://chatgpt.com/?q=' + encodeURIComponent(text);
    if (focus) $('#plan h2').focus();
  }
};
ask.addEventListener('submit', e => {
  e.preventDefault();
  const v = field.value.trim();
  if (!v) { $('#hint').textContent = 'Write a few words first. You can change them later.'; field.focus(); return; }
  $('#hint').textContent = ''; a[i] = v; i++; save(); draw(true);
});
$('#back').addEventListener('click', () => { a[i] = field.value.trim(); i--; draw(true); });
$('#edit').addEventListener('click', () => { i = 0; draw(true); });
$('#over').addEventListener('click', () => { a = ['', '', '']; i = 0; save(); draw(true); });
draw(false);
})();
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem('modioros-' + k)); return v ?? d; } catch (e) { return d; } };
const set = (k, v) => { try { localStorage.setItem('modioros-' + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const list = k => { const v = get(k, []); return Array.isArray(v) ? v.filter(x => typeof x === 'string') : []; };
const toggle = (k, id, on) => set(k, on ? [...new Set([...list(k), id])] : list(k).filter(x => x !== id));
// Old addresses go to the page that replaced them
if (document.documentElement.dataset.lost) {
  const root = document.documentElement.dataset.lost, p = location.pathname.slice(root.length).replace(/(index)?\.html$/, '').split('/').filter(Boolean), a = p[0], b = p[1];
  const G = 'guides/', ids = { give: 'give', volunteer: 'volunteer', budget: 'budget', housing: 'housing', grants: 'grants', scholarships: 'scholarships', internships: 'internships', mentors: 'mentors', seniors: 'seniors', family: 'seniors', freelance: 'freelance', marketplace: 'marketplace', thrift: 'marketplace', emergency: 'emergency', accessibility: 'accessibility', 'small-business': 'small-business', 'trade-school': 'trade-school' };
  const to = { insurance: G + '#insurance', consumer: G + '#refunds', crisis: 'help/', 'mental-health': 'help/', legal: G + '#legal', immigration: G + '#immigration', college: G + '#college', tutors: G + '#tutors', opportunity: G + '#internships', readiness: 'lessons/', offers: 'store/', shop: 'store/', mud: 'store/#made', library: 'explore/', search: 'explore/', rankings: 'explore/', restaurants: 'explore/', 'sports-kids': 'explore/', clean: 'explore/', 'domer-os': 'explore/', loading: '', world: 'explore/', research: 'lessons/#check', creative: 'lessons/#story', vault: 'me/', login: 'me/', signin: 'me/', 'sign-in': 'me/', account: 'me/', preferences: 'me/', connections: 'me/', friends: 'me/', 'wallet-preview': 'me/', arcade: 'play/', 'venture-lab': 'ventures/', ventures: 'ventures/' + (b === 'claim' ? '#claim' : ''), newsroom: 'newsroom/open-letter/', learn: b === 'workflows' ? 'lessons/#habit' : 'lessons/#ai', global: 'global/chad/', life: G + (ids[b] ? '#' + ids[b] : '') };
  if (a && Object.hasOwn(to, a)) location.replace(root + to[a]);
}
// Open the guide named in the address
const reveal = () => { const d = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); } };
addEventListener('hashchange', reveal); reveal();
// Search
const find = $('#find');
if (find) {
  const hits = $$('#hits li'), text = hits.map(x => x.textContent.toLowerCase());
  const run = () => {
    const words = find.value.toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    hits.forEach((x, i) => { const on = words.length > 0 && words.every(w => text[i].includes(w)); x.hidden = !on; n += on; });
    $('#tiles').hidden = words.length > 0;
    $('#found').textContent = !words.length ? '' : n ? n + (n === 1 ? ' result' : ' results') : 'Nothing yet for that. Try one shorter word, like rent or school.';
  };
  find.addEventListener('input', run); run();
}
// Save guides, tick lessons
$$('[data-save]').forEach(b => {
  const id = b.dataset.save, show = () => { const on = list('saved').includes(id); b.textContent = on ? 'Saved. Tap to remove' : 'Save to My space'; b.setAttribute('aria-pressed', on); };
  b.addEventListener('click', () => { toggle('saved', id, !list('saved').includes(id)); show(); }); show();
});
$$('[data-done]').forEach(c => { c.checked = list('done').includes(c.dataset.done); c.addEventListener('change', () => toggle('done', c.dataset.done, c.checked)); });
const earn = $('#earnform');
if (earn) {
  const s = $('#device'), boxes = $$('[data-earn]'), was = get('earn', {});
  if (Number.isInteger(was.device) && was.device >= 0 && was.device < s.options.length) s.selectedIndex = was.device;
  boxes.forEach(c => { c.checked = Array.isArray(was.steps) && was.steps.includes(c.dataset.earn); });
  const show = () => { $('#earned').textContent = boxes.filter(c => c.checked).length + ' of 3 steps done'; };
  earn.addEventListener('change', () => { set('earn', { device: s.selectedIndex, steps: boxes.filter(c => c.checked).map(c => c.dataset.earn) }); show(); });
  earn.addEventListener('submit', e => e.preventDefault()); show();
}
// My space
if ($('#me')) {
  const KEYS = ['name', 'build', 'saved', 'done', 'earn', 'guest', 'ai'], msg = t => { $('#memsg').textContent = t; }, el = (t, s) => { const x = document.createElement(t); x.textContent = s; return x; };
  const name = $('#name'), title = $('h1'), plan = $('#myplan'), saved = $('#saved'), empty = [plan.innerHTML, saved.innerHTML];
  const names = new Map(saved.dataset.names.split('|').map(x => x.split('=')));
  const lessons = $('#next').dataset.lessons.split('|').map(x => x.split('=')), ai = $('#ai'), SITES = { claude: ['Claude', 'https://claude.ai/new?q='], chatgpt: ['ChatGPT', 'https://chatgpt.com/?q='] };
  const learn = () => {
    const did = list('done').filter(x => lessons.some(l => l[0] === x)), next = lessons.find(l => !did.includes(l[0])), p = get('build', []), pick = get('ai', '');
    const started = get('guest', false) === true || did.length > 0;
    $('#begin').textContent = started ? (next ? 'Continue learning' : 'See all lessons') : 'Start as a guest';
    $('#nexttitle').textContent = next ? next[1] : 'You finished every lesson';
    $('#lessonsdone').textContent = did.length + ' of ' + lessons.length + ' done';
    $('#nextlink').href = next ? $('#next').dataset.href + next[0] : $('#myplan a').getAttribute('href');
    $('#nextlink').textContent = next ? 'Open the lesson' : 'Work on my plan';
    ai.value = ['claude', 'chatgpt', 'other'].includes(pick) ? pick : '';
    $('#aiready').hidden = !ai.value;
    const text = (next ? 'I am working on this lesson: ' + next[1] + '.' : 'I finished the MoDiorOS starter lessons.') + (Array.isArray(p) && p.length === 3 && p.every(Boolean) ? '\nI want to build: ' + p[0] + '\nIt is done when: ' + p[1] + '\nI want to finish: ' + p[2] : '') + '\n\nTeach me one small step at a time. Ask me a question before you explain, and check that I understood before moving on.';
    $('#aitext').textContent = text;
    const site = SITES[ai.value]; $('#aigo').hidden = !site; $('#aicopy').hidden = !!site;
    if (site) { $('#aigo').href = site[1] + encodeURIComponent(text); $('#aigo').textContent = 'Continue in ' + site[0]; } else $('#aigo').removeAttribute('href');
  };
  ai.addEventListener('change', () => { set('ai', ai.value); learn(); });
  $('#guest').addEventListener('submit', e => {
    e.preventDefault(); set('name', name.value.trim());
    if (!set('guest', true)) { msg('This browser is blocking saved data, so your progress can\u2019t be kept. Private browsing can cause this. You can still read every lesson.'); $('#memsg').scrollIntoView({ block: 'center' }); return; }
    const did = list('done'), next = lessons.find(l => !did.includes(l[0]));
    location.href = $('#next').dataset.href + (next ? next[0] : '');
  });
  const show = () => {
    const who = String(get('name', '') || '').slice(0, 40); if (name.value !== who) name.value = who;
    title.textContent = who ? who + '\u2019s space' : 'My space';
    const p = get('build', []), href = plan.dataset.href || (plan.dataset.href = plan.querySelector('a').getAttribute('href'));
    if (Array.isArray(p) && p.length === 3 && p.every(Boolean)) {
      const a = el('a', 'Open my plan'); a.href = href; a.className = 'btn';
      const h = el('h3', String(p[0])); h.style.overflowWrap = 'anywhere';
      plan.replaceChildren(h, el('p', 'Done when: ' + p[1]), el('p', 'Finish: ' + p[2]), a);
    } else plan.innerHTML = empty[0];
    const ids = list('saved').filter(x => names.has(x));
    if (ids.length) { const u = document.createElement('ul'); u.className = 'hits'; ids.forEach(id => { const li = document.createElement('li'), a = document.createElement('a'); a.href = saved.dataset.href + id; a.append(el('b', names.get(id))); li.append(a); u.append(li); }); saved.replaceChildren(u); } else saved.innerHTML = empty[1];
    learn();
  };
  name.addEventListener('input', () => { set('name', name.value.trim()); show2(); });
  const show2 = () => { const w = name.value.trim(); title.textContent = w ? w + '\u2019s space' : 'My space'; };
  $('#export').addEventListener('click', () => {
    const data = {}; KEYS.forEach(k => { const v = get(k, null); if (v !== null) data[k] = v; });
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ modioros: 1, data })], { type: 'application/json' })); a.download = 'my-modioros-space.json';
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000); msg('Saved as my-modioros-space.json. Send it to your other device and open it there.');
  });
  $('#import').addEventListener('change', async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      if (f.size > 100000) throw 0;
      const d = JSON.parse(await f.text()); if (d.modioros !== 1 || typeof d.data !== 'object' || !d.data) throw 0;
      KEYS.forEach(k => { if (k in d.data) set(k, d.data[k]); }); show(); msg('Done. Your space is on this device now.');
    } catch (x) { msg('That file isn\u2019t a copy of My space. Look for my-modioros-space.json.'); }
    e.target.value = '';
  });
  let sure = false;
  $('#erase').addEventListener('click', e => {
    if (!sure) { sure = true; e.target.textContent = 'Tap again to erase'; setTimeout(() => { sure = false; e.target.textContent = 'Erase everything'; }, 5000); return; }
    [...KEYS, 'base'].forEach(k => { try { localStorage.removeItem('modioros-' + k); sessionStorage.removeItem('modioros-session'); } catch (x) {} }); dispatchEvent(new Event('modioros-erased')); sure = false; e.target.textContent = 'Erase everything'; show(); msg('Everything is erased from this browser.');
  });
  addEventListener('modioros-data', show);
  show();
}
})();
