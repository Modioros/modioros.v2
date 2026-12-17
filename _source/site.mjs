// Builds every file of modioros.com. No framework, no server: run `node write.mjs` to write the pages.
import * as more from './more.mjs';
import * as local from './local.mjs';

export const build = (SITE = 'https://modioros.com/') => {
const rnd = s => () => (s = s * 16807 % 2147483647) / 2147483647;
const n = x => Math.round(x * 10) / 10;
const box = (x, y, w, h) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;
const P = (d, fill) => `<path fill="${fill}" d="${d}"/>`;
const L = (d, stroke, w) => `<path fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" d="${d}"/>`;

const chicago = (seed = 11, tall = 575) => {
  const r = rnd(seed); let back = '', front = '', win = ''; const snow = ['', '', ''];
  for (let x = -20; x < 700;) { const w = 48 + r() * 56, h = 70 + r() * 130; back += box(x, 372 - h, w + 1, h + 8); x += w; }
  for (let x = -10; x < 690;) {
    const w = 44 + r() * 46, tower = x < tall && x + w >= tall, h = tower ? 290 : 44 + r() * 120;
    front += box(x, 372 - h, w, h + 8);
    if (tower) front += box(x + w * .24, 326 - h, 5, 48) + box(x + w * .66, 326 - h, 5, 48);
    for (let i = x + 9; i < x + w - 10; i += 14) for (let y = 384 - h; y < 358; y += 17) if (r() > .58) win += box(i, y, 5, 8);
    x += w + (r() > .6 ? 8 + r() * 16 : 0);
  }
  for (let i = 0; i < 170; i++) { const x = r() * 820, y = 8 + r() * 370; if (r() > x / 900) snow[i % 3] += `M${n(x)} ${n(y)}h.1`; }
  return P(back, '#2b4884') + P(front, '#0c1937') + P(win, '#ffd98a') + snow.map((d, i) => L(d, '#fff', 3 + i * 1.6)).join('') + P('M-30 420V374q145-12 290-3t250-2 200 5L760 420z', '#fff');
};

const ndjamena = () => {
  const r = rnd(7); let back = '', front = '', door = '', palms = '', tree = '';
  for (let x = 905; x < 1620;) {
    const w = 40 + r() * 60, h = 30 + r() * 44;
    if (x > 1135 || x + w < 955) { back += box(x + 8, 356 - h, w * .7, h + 20); front += box(x, 372 - h, w, h + 4); door += box(x + w * .3, 356, 8, 18) + box(x + w * .65, 382 - h, 7, 7); }
    x += w + 3 + r() * 26;
  }
  for (const [x, h] of [[925, 84], [1172, 104], [1344, 90], [1512, 112]]) {
    palms += `M${x} 374q7 ${-h / 2} 2 ${-h}`;
    for (const [a, b] of [[-30, 10], [-26, -8], [-12, -20], [12, -20], [28, -8], [32, 10]]) palms += `M${x + 2} ${374 - h}q${a / 2} ${b - 10} ${a} ${b}`;
  }
  for (const x of [1262, 1432, 1580]) tree += `M${x - 3} 374v-44h6v44zM${x - 44} 336q6-26 44-28t46 28z`;
  const mosque = box(980, 300, 120, 76) + 'M1004 302a36 38 0 0 1 72 0z' + box(1038, 250, 4, 16) + [956, 1108].map(x => box(x, 206, 16, 170) + box(x - 4, 244, 24, 6) + `M${x - 2} 206l10-28 10 28z`).join('');
  return '<circle cx="1040" cy="262" r="104" fill="#fecb00"/>' + P(back, '#c9812f') + P(mosque, '#7a3f16') + P(front, '#8f4d1c') + P(door, '#ffd98a') + P(tree, '#4a2a10') + L(palms, '#4a2a10', 6) + P('M905 420q40-44 120-46t260 3 330-3V420z', '#f2c27c');
};

const panorama = `<svg viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice" role="img" aria-label="One skyline: a snowy night in Chicago on the left, sunrise in N'Djamena on the right"><defs><linearGradient id="d"><stop stop-color="#14264f"/><stop offset=".42" stop-color="#1d3a78"/><stop offset=".6" stop-color="#8fc1e3"/><stop offset=".78" stop-color="#ffd98a"/><stop offset="1" stop-color="#ffb866"/></linearGradient><linearGradient id="u" x2="0" y2="1"><stop stop-color="#14264f"/><stop offset=".75" stop-color="#14264f" stop-opacity="0"/></linearGradient></defs><path fill="url(#d)" d="M0 0h1600v420H0z"/><path fill="url(#u)" d="M0 0h1600v420H0z"/>${P(box(700, 380, 310, 40), '#4f93c9')}${ndjamena()}${chicago()}</svg>`;
const sunrise = `<svg viewBox="820 0 780 420" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Sunrise over N'Djamena, with the Grand Mosque, palms and market roofs beside the river"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#14264f"/><stop offset=".38" stop-color="#4f93c9"/><stop offset=".72" stop-color="#ffd98a"/><stop offset="1" stop-color="#ffb866"/></linearGradient></defs><path fill="url(#s)" d="M820 0h780v420H820z"/>${P(box(820, 380, 190, 40), '#4f93c9')}${ndjamena()}</svg>`;
const night = `<svg viewBox="0 0 1380 420" preserveAspectRatio="xMidYMax slice" role="img" aria-label="First snow falling on the Chicago skyline at night">${chicago()}<g transform="translate(690)">${chicago(29, -99)}</g></svg>`;

const css = `:root{color-scheme:light dark;--night:#14264f;--deep:#0c1937;--sun:#fecb00;--bg:light-dark(#fff,#0c1937);--ink:light-dark(#10203f,#eef4fb);--soft:light-dark(#475878,#b6c4dc);--field:light-dark(#b3ddf2,#1d3a78);--link:light-dark(#a80a28,#ffd98a)}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:400 18px/1.6 Archivo,system-ui,-apple-system,"Segoe UI",sans-serif;overflow-x:clip}
a{color:var(--link);text-underline-offset:.2em}
:focus-visible{outline:3px solid currentColor;outline-offset:3px}
h1,h2{font-weight:800;font-stretch:112%;line-height:1.05;text-wrap:balance;margin:0 0 .5em}
h1{font-size:clamp(40px,7.4vw,84px)}h2{font-size:clamp(30px,4.6vw,48px)}h3{font-size:21px;line-height:1.3;margin:0 0 .3em}
p{margin:0 0 1em;max-width:62ch}p:last-child{margin-bottom:0}
.in{max-width:1120px;margin:auto;padding-inline:20px}
.skip{position:absolute;left:-999px}.skip:focus{left:12px;top:12px;z-index:2;background:#fff;color:#10203f;padding:12px 16px}
.bar,.hero,.head,.night{background:var(--night);color:#fff}
.bar .in{display:flex;flex-wrap:wrap;align-items:center;gap:0 24px;padding-block:10px}
.bar a{color:#fff;text-decoration:none;min-height:44px;display:inline-flex;align-items:center}
.bar a:first-child{font-weight:800;font-size:21px;font-stretch:112%;margin-right:auto}
@media(max-width:560px){.bar a:first-child{flex-basis:100%}}
.bar a:hover,.bar a[aria-current]{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:7px;text-decoration-color:var(--sun)}
.hero,.head{overflow:hidden}
.hero .in,.head .in{padding-block:clamp(40px,7vw,88px) clamp(28px,4vw,44px)}
.lead{font-size:clamp(20px,2.4vw,25px);line-height:1.45;max-width:38ch}
figure{margin:0}figure svg{display:block;width:100%;height:clamp(230px,30vw,440px)}
figcaption{background:var(--deep);color:#dce6f8;font-size:16px}
.hero figcaption .in{display:flex;justify-content:space-between;gap:20px;padding-block:14px}
figcaption b{font-weight:inherit}
section,.page{padding-block:clamp(48px,7vw,92px)}.hero,.head{padding:0}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 24px;border:0;border-radius:4px;background:var(--sun);color:#10203f;font:700 18px/1.2 Archivo,system-ui,sans-serif;text-decoration:none;cursor:pointer}
.btn:hover{background:#ffdd4d}.line,.line:hover{background:none;color:inherit;box-shadow:inset 0 0 0 2px currentColor}
.row{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.two{display:grid;gap:28px 72px}@media(min-width:820px){.two{grid-template-columns:1.25fr 1fr;align-items:end}}
.quote{font:500 clamp(36px,6vw,68px)/1.08 Newsreader,Georgia,serif;margin:0;max-width:none;text-wrap:balance}
.field{background:var(--field)}
input{flex:1 1 300px;height:56px;padding:0 16px;border:2px solid var(--ink);border-radius:4px;background:var(--bg);color:inherit;font:inherit}
.note{font-size:16px;color:var(--soft);margin-top:14px}.field .note{color:inherit}
.night a{color:var(--sun)}
.foot{background:var(--deep);color:#dce6f8;font-size:16px;padding-block:32px 48px}.foot a{color:#fff;display:inline-flex;min-height:44px;align-items:center}.foot nav{display:flex;flex-wrap:wrap;gap:0 24px;margin-bottom:8px}
.letter{max-width:690px;margin:auto;padding:clamp(40px,7vw,72px) 20px;font:400 20px/1.65 Newsreader,Georgia,serif}.letter p{margin-bottom:1.15em;max-width:none}.letter .lead{font-size:24px;line-height:1.5;max-width:none}
.big{font:800 clamp(26px,4.6vw,36px)/1.2 Archivo,system-ui,sans-serif;color:var(--link);margin:1.4em 0;text-wrap:balance}
.ask{list-style:none;margin:0;padding:0}.ask li{border-top:2px solid var(--ink);padding:22px 0;display:grid;gap:30px 48px}@media(min-width:820px){.ask li{grid-template-columns:1fr 1fr}}.ask p{margin:0 0 10px}
.copy{min-height:44px;padding:0 16px;font-size:16px}
.steps{margin:0;padding-left:1.3em}.steps li{margin-bottom:14px;padding-left:6px;max-width:60ch}
.plan{border:2px solid var(--ink);border-radius:4px;background:var(--bg);padding:clamp(20px,4vw,36px);max-width:760px}.plan dt{font-size:16px;color:var(--soft)}.plan dd{margin:0 0 16px;font-size:22px;line-height:1.35;font-weight:700;overflow-wrap:anywhere}
[hidden]{display:none!important}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`;

const js = `(() => {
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
const Q = [['What do you want to build?', 'A tutoring club, an app, a song'], ['How will you know it\\u2019s done?', 'Ten students show up on the first day'], ['When do you want it done?', 'By January 31']];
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
    const text = 'I want to build: ' + a[0] + '\\nIt is done when: ' + a[1] + '\\nI want to finish: ' + a[2] + '\\n\\nHelp me get there. Ask me one question at a time, keep every step small enough to finish in a day, and start with the first step I can do today.';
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
`;

const NAV = [['newsroom/open-letter/', 'The letter'], ['learn/', 'Learn'], ['build/', 'Build'], ['explore/', 'Explore']];
const FOOT = [...NAV, ['help/', 'Find help'], ['guides/', 'Guides'], ['lessons/', 'Lessons'], ['store/', 'Store'], ['ventures/', 'Ventures'], ['play/', 'Play'], ['me/', 'My space'], ['business/', 'For schools and teams'], ['global/chad/', 'Chad'], ['about/', 'About'], ['privacy/', 'Privacy'], ['fr/', 'Français'], ['ar/', 'العربية']];
const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; base-uri 'none'; form-action 'self'">`;
const page = (path, title, desc, body, { up, attrs = 'lang="en"', extra = '', account = false } = {}) => {
  const root = up ?? '../'.repeat(path.split('/').length - 1), home = root || './';
  return `<!doctype html>
<html ${attrs}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${account ? csp.replace("base-uri", `connect-src ${more.REACH}; base-uri`) : csp}
<title>${title}</title><meta name="description" content="${desc}">
<link rel="canonical" href="${SITE}${path}"><meta property="og:type" content="website"><meta property="og:url" content="${SITE}${path}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${SITE}assets/share.jpg"><meta name="twitter:card" content="summary_large_image">${extra}
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%2314264f' d='M0 0h32v32H0z'/%3E%3Ccircle cx='16' cy='20' r='8' fill='%23fecb00'/%3E%3Cpath fill='%23fff' d='M0 23h32v9H0z'/%3E%3C/svg%3E">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&amp;family=Newsreader:opsz,wght@6..72,400..600&amp;display=swap"><link rel="stylesheet" href="${root}assets/site.css"><script defer src="${root}assets/site.js"></script>${account ? `<script defer src="${root}assets/account.js"></script>` : ''}</head>
<body><a class="skip" href="#main">Skip to content</a>
<header class="bar"><nav class="in" aria-label="Main"><a href="${home}">MoDiorOS</a>${NAV.map(([h, t]) => `<a href="${root}${h}"${h === path ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></header>
<main id="main">${body(root)}</main>
<footer class="foot"><div class="in"><nav aria-label="Footer">${FOOT.map(([h, t]) => `<a href="${root}${h}"${h === 'fr/' ? ' lang="fr"' : h === 'ar/' ? ' lang="ar"' : ''}>${t}</a>`).join('')}</nav><p>MoDiorOS, founded by Mahamat Djour. Building from Chad for the world.</p></div></footer>
</body></html>
`;
};
const head = (h1, lead) => `<div class="head"><div class="in"><h1>${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div></div>`;

const home = r => `<div class="hero"><div class="in"><h1>Human potential without borders</h1><p class="lead">MoDiorOS is an edtech platform to teach and help our communities' youngest and brightest build their communities.</p><p class="row"><a class="btn" href="${r}newsroom/open-letter/">Read the open letter</a><a class="btn line" href="${r}build/">Build something</a></p></div>
<figure>${panorama}<figcaption><div class="in"><span>Midnight in Chicago</span><span><b id="gap">7 AM</b> in N'Djamena</span></div></figcaption></figure></div>
<section><div class="in two"><p class="quote">No one does it alone. And no one can do it alone.</p><div><p>That line is from an open letter to artificial intelligence by our founder, Mahamat Djour. It's about who gets heard, who gets left out, and what we owe the people we live next to.</p><p><a href="${r}newsroom/open-letter/">Read the whole letter</a></p><p><a href="${r}help/">Need help in Chicago right now?</a></p></div></div></section>
<section class="field"><div class="in"><h2 id="q">What do you want to build?</h2><form id="goal" action="${r}build/" class="row"><input aria-labelledby="q" maxlength="200" autocomplete="off" placeholder="A tutoring club, an app, a song"><button class="btn">Start</button></form><p class="note">Answer three short questions and leave with a plan for any AI you already use. Your answers stay in your browser.</p></div></section>
<section><div class="in two"><h2>Start with a question, not a credential</h2><div><p>Learning is for everyone. We're planning a small pilot for students in N'Djamena who are preparing for the Bac.</p><p><a href="${r}learn/">See how we learn</a></p></div></div></section>
<section class="close"><div class="in"><ul class="tiles"><li><a href="${r}guides/"><b>Guides</b><span>One first step for money, school, work and home</span></a></li><li><a href="${r}store/"><b>Store</b><span>Free tools now, Mo's own goods next</span></a></li><li><a href="${r}ventures/"><b>Ventures</b><span>Everything Mo is building</span></a></li></ul><p class="note"><a href="${r}explore/">Search everything</a></p></div></section>
<section class="night"><div class="in"><p class="quote">Receive what you need. Give what you can. Leave something for the next person.</p></div></section>`;

const letter = () => `<div class="head"><div class="in"><h1>An open letter to artificial intelligence, from Gen Z</h1><p>Mahamat Djour, founder of MoDiorOS. Chicago, December 2026</p></div><figure>${night}</figure></div>
<article class="letter">
<p class="lead">Yeah, I'm gonna call it artificial intelligence. You're not gonna change what I call something that I've known since I was in elementary school. It's confusing. Now we have superintelligence, and artificial intelligence, and every artificial thing... is just artificial. It's just that simple.</p>
<p>When I moved to the U.S., I was taught math. I was taught geometry. I was taught algebra. I was taught foundations, with principles and proofs. What we're being taught now, and what our kids are being taught, and my siblings, and your brothers, and your community, is nonsense. It's not nonsense in terms of what the technology is. It's nonsense in the sense that they're trying to complicate what the school systems were designed to do really well.</p>
<p>I live in a community where corporations benefit from me and my community being poor. The most famous part of my community also has a store. And at this store, they sell all these really nice scarves, all these really nice amenities, and since the holiday time is here, they're making so much money on the deals and promos they're running across their Disneyland of a store on State, in the Loop. Now, take a guess what this corporation could possibly be, that sets up a prison system in our community, that for anyone that looks like you and me, that's our cage, that's our muse, that's our entertainment to our community.</p>
<p>Why does it feel like there's such a big divide between being Black and being African, yet in the U.S., they just see us as a color? Why are communities that are trying to foster community destroyed by corporations that put up nice promotions for their stores, and won't even take the money back to the community? Why do I feel like I could live in a community, and look like everyone else in the community, yet I don't belong in the community?</p>
<p>So as you take time to do your holiday shopping and support these really big organizations, just remember: no one asked you to buy them anything. No one asked you to give them anything. Everyone's just asking each other to do their part in the community during the holiday season.</p>
<p>We just had our first snow. It was beautiful. Made it feel like every Disney movie, in Chicago. Yet something is missing. We still have the same problems of homelessness, and people that can't get back home because they don't have the right Ventra card.</p>
<p>When was the last time you had to do something while you were starving or thirsty? When was the last time you walked anywhere without your phone? When was the last time you didn't have contact with your family and still got to where you had to go?</p>
<p class="big">No one does it alone. And no one can do it alone.</p>
<p>It takes a village to raise a village. It takes a village to raise whatever. Nature versus nurture, this versus that, doesn't matter right now. We are sitting at the crux of something very dangerous: superintelligence, unemployment, and political instability. No one is listening to each other.</p>
<p>We had a fancy G20 summit to discuss all the views, and all the ways that immigrants can be exploited, and technologies can be used, and education systems rebuilt, and infrastructure spending. Who is asking for this, and why aren't they being heard?</p>
<p>Everybody outside of each other's communities thinks they can fix the community. If you don't live in my community, you don't understand my community. If I don't live in your community, I don't understand your community. It's that simple.</p>
<p>So during these 15 days, while the rest of the world figures out whether we're heading towards <i>1984</i>, or any dystopian book you can think of, the only thing we can do, as the people that live in our communities, is prepare to take care of our future generations.</p>
<p>My siblings love TV. My siblings love playing board games. My siblings love scrolling through social media. We all love what we love, but we could do it in our communities, within our homes, and just want to feel safe while we do the things we're supposed to do during the holiday season with our families.</p>
<p>My name is Mahamat Djour, and I am the founder of MoDiorOS. MoDiorOS is an edtech platform to teach and help our communities' youngest and brightest build their communities.</p>
</article>`;

const prompts = [
  ['Meet a new idea', 'Explain [topic] as if I am seeing it for the first time. Use one example from daily life.', 'Explique-moi [sujet] comme si je le découvrais. Prends un exemple de la vie quotidienne.'],
  ['Check what you know', 'Ask me five questions about [topic], one at a time. Tell me what I got wrong and why.', 'Pose-moi cinq questions sur [sujet], une par une. Dis-moi ce que j\'ai faux et pourquoi.'],
  ['Make your work better', 'Here is my answer. Do not rewrite it. Show me the weakest part and ask me how I would fix it.', 'Voici ma réponse. Ne la réécris pas. Montre-moi le point le plus faible et demande-moi comment je le corrigerais.']];
const learn = r => head('Start with a question, not a credential', 'Learning is for everyone. You can begin tonight, with the phone you have and the AI you already use.') +
`<div class="page"><div class="in"><h2>Three things to ask any AI</h2><p>Put your own subject in the brackets. Each one is in English and French.</p><ul class="ask">${prompts.map(([t, en, fr], i) => `<li><div><h3>${t}</h3><p id="e${i}">${en}</p><button class="btn line copy" type="button" data-copy="#e${i}">Copy in English</button></div><div lang="fr"><h3>En français</h3><p id="f${i}">${fr}</p><button class="btn line copy" type="button" data-copy="#f${i}">Copier en français</button></div></li>`).join('')}</ul><h2 class="gapup">Keep your progress</h2><p>Start a guest account to save your lessons, guides and plan. No email and no password.</p><p><a class="btn" href="../me/">Learn as a guest</a></p></div></div>
<section class="field"><div class="in two"><div><h2>A small pilot is the beginning, not the finish line</h2><p>We plan to start with students in N'Djamena, Chad, who are preparing for the Bac, the national exam at the end of secondary school. The pilot hasn't started yet.</p><p><a href="${r}global/chad/">What it would take</a></p></div><ol class="steps"><li><b>Listen.</b> Talk with 20 students and 15 parents about how they study now.</li><li><b>Test.</b> Try 14 days of practice questions with a small group.</li><li><b>Decide.</b> Grow it only if it helps.</li></ol></div></section>`;

const make = () => head('Build something', 'Three short questions. Then take your plan to any AI and start today.') +
`<div class="page field"><div class="in"><form id="ask"><p class="note" id="count">Question 1 of 3</p><h2><label for="answer" id="question">What do you want to build?</label></h2><div class="row"><input id="answer" maxlength="200" autocomplete="off" placeholder="A tutoring club, an app, a song"><button class="btn" id="next">Next</button><button class="btn line" type="button" id="back" hidden>Back</button></div><p class="note" id="hint" role="status"></p></form>
<div class="plan" id="plan" hidden><h2 tabindex="-1">Your plan</h2><dl><dt>I want to build</dt><dd id="p0"></dd><dt>It's done when</dt><dd id="p1"></dd><dt>I want to finish</dt><dd id="p2"></dd></dl><p hidden id="text"></p><p class="row"><a class="btn" id="claude" href="https://claude.ai/new" rel="noopener">Open in Claude</a><a class="btn line" id="chatgpt" href="https://chatgpt.com/" rel="noopener">Open in ChatGPT</a><button class="btn line" type="button" data-copy="#text">Copy for another AI</button></p><p class="row"><button class="btn line copy" type="button" id="edit">Change my answers</button><button class="btn line copy" type="button" id="over">Start over</button></p></div>
<p class="note">Your answers are saved only in this browser. They leave it when you open your plan in an AI.</p><noscript><p>This page needs JavaScript to build your plan.</p></noscript></div></div>`;

const about = r => head('Building from Chad for the world') +
`<div class="page"><div class="in two"><div><p>I started MoDiorOS because I wanted kids like me, especially in Chad, to have access to the same opportunities as everyone else.</p><p>My journey through education and finance in America taught me what access can unlock. Egypt gave me another way to tell my story through music, memory and friendship.</p><p>MoDiorOS brings those experiences together: a place to learn, create, build and connect.</p></div><div><p><b>Mahamat Djour</b><br>Founder</p><p><a href="${r}newsroom/open-letter/">Read my open letter to artificial intelligence</a></p></div></div></div>
<section class="night"><div class="in"><p class="quote">Technology should expand agency, not replace it.</p></div></section>`;

const privacy = () => head('Privacy') +
`<div class="page"><div class="in"><h2>What we collect</h2><p>This site has no ads and no tracking. We don't collect your name, your email or what you type. A guest account is only a note in your own browser, so we can't see it or recover it.</p>${more.SIGNIN ? `<h2>If you sign in</h2><p>Signing in is optional. Auth0, a company owned by Okta, handles it, and Apple, Google or your school tells Auth0 who you are. Auth0 may keep your name and email. Our own service keeps your plan, saved guides, finished lessons and an ID number, and not your name or email. Delete my account in <a href="../me/">My space</a> erases what our service keeps. To have the Auth0 record removed too, <a href="mailto:${more.MAIL}">email us</a>.</p>` : ''}<h2>What stays with you</h2><p>Your plan, your name in My space, saved guides and finished lessons stay in your own browser. To erase them, open <a href="../me/">My space</a> and choose Erase everything.</p><h2>What others may see</h2><p>The company that hosts these pages keeps ordinary server logs, and the lettering loads from Google Fonts. If you open your plan in Claude or ChatGPT, that company's privacy policy applies. If you email us, we see your address and what you wrote.</p></div></div>`;

const lost = () => head("That page isn't here", 'We rebuilt this site in December 2026, and some old pages are gone.') + `<div class="page"><div class="in"><p class="row"><a class="btn" href="/">Go to the home page</a><a class="btn line" href="/newsroom/open-letter/">Read the open letter</a></p></div></div>`;
const hop = (to, label = 'Read the open letter to artificial intelligence', title = 'Open letter') => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0; url=${to}"><meta name="robots" content="noindex"><title>${title} | MoDiorOS</title></head><body><p><a href="${to}">${label}</a></p></body></html>\n`;

const urls = ['', ...FOOT.map(x => x[0]), 'tv/', ...['fr/', 'ar/', 'es/'].map(x => 'global/chad/' + x)];
return {
  'index.html': page('', 'MoDiorOS: human potential without borders', "An edtech platform to teach and help our communities' youngest and brightest build their communities.", home),
  'newsroom/open-letter/index.html': page('newsroom/open-letter/', 'An open letter to artificial intelligence, from Gen Z', 'By Mahamat Djour, founder of MoDiorOS. No one does it alone. And no one can do it alone.', letter),
  'learn/index.html': page('learn/', 'Learn | MoDiorOS', 'Start with a question, not a credential. Three things to ask any AI, in English and French.', learn),
  'build/index.html': page('build/', 'Build something | MoDiorOS', 'Answer three short questions and leave with a plan for any AI you already use.', make),
  'about/index.html': page('about/', 'About | MoDiorOS', 'Why Mahamat Djour started MoDiorOS: building from Chad for the world.', about),
  'privacy/index.html': page('privacy/', 'Privacy | MoDiorOS', 'Guest accounts stay in your browser. No ads and no tracking.', privacy),
  '404.html': page('', "That page isn't here | MoDiorOS", 'This page has moved or is gone.', lost, { up: '/', attrs: 'lang="en" data-lost="/"' }),
  'explore/index.html': page('explore/', 'Explore | MoDiorOS', 'Search every guide, lesson, venture and tool on MoDiorOS.', more.explore),
  'guides/index.html': page('guides/', 'Guides | MoDiorOS', 'One first step and one trusted place to go, for money, school, work and home.', more.guides(head)),
  'lessons/index.html': page('lessons/', 'Lessons | MoDiorOS', 'Short lessons, three steps each.', more.lessons(head)),
  'store/index.html': page('store/', 'Store | MoDiorOS', 'Free tools today, and clothing, pottery and jewelry being made by Mo.', more.store(head)),
  'ventures/index.html': page('ventures/', 'Ventures | MoDiorOS', 'One vision, many ventures: what is open, being made, and still an idea.', more.ventures(head)),
  'me/index.html': page('me/', 'My space | MoDiorOS', 'Learn as a guest. Keep your plan, guides and progress with no email or password.', more.me(head), { account: more.SIGNIN }),
  'business/index.html': page('business/', 'For schools and teams | MoDiorOS', 'Start with one real task. Workshops, pilots and creative projects.', more.business(head)),
  'fr/index.html': page('fr/', 'MoDiorOS en français', 'MoDiorOS aide les jeunes à apprendre et à construire leur communauté.', more.fr, { attrs: 'lang="fr"' }),
  'ar/index.html': page('ar/', 'MoDiorOS بالعربية', 'يساعد MoDiorOS الشباب على التعلّم وبناء مجتمعاتهم.', more.ar, { attrs: 'lang="ar" dir="rtl"' }),
  'play/index.html': more.play(csp),
  'help/index.html': page('help/', 'Find help in Chicago | MoDiorOS', 'A place to sleep, free food, someone to talk to, a way home. Free, day and night.', local.help(head)),
  ...Object.fromEntries(Object.entries(local.CHAD).map(([c, v]) => [`global/chad/${v[0]}index.html`, page(`global/chad/${v[0]}`, v[2] + ' | MoDiorOS', v[4], local.chad(c, sunrise), { attrs: `lang="${c}"${c === 'ar' ? ' dir="rtl"' : ''}`, extra: local.alternates(SITE) })])),
  'crisis/index.html': hop('../help/', 'Find help', 'Find help'),
  'mental-health/index.html': hop('../help/', 'Find help', 'Find help'),
  'global/index.html': hop('chad/', 'Our idea for Chad', 'Chad'),
  'letter/index.html': hop('../newsroom/open-letter/'),
  'newsroom/index.html': hop('open-letter/'),
  'assets/site.css': css + more.css + local.css,
  'assets/site.js': js + more.js,
  'robots.txt': `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`,
  'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u => `<url><loc>${SITE}${u}</loc></url>`).join('')}</urlset>\n`,
};
};
