// The Chicago help page and the Chad page in four languages.
// Numbers checked on December 17, 2026 against chicago.gov, 988lifeline.org, cookcountyil.gov, chipublib.org, chicagosfoodbank.org, 1800runaway.org and transitchicago.com.
const tel = (n, t) => `<a class="btn" href="tel:${n}">${t}</a>`, sms = (n, t) => `<a class="btn line" href="sms:${n}">${t}</a>`;
const rows = list => `<ul class="now">${list.map(([t, ...p]) => `<li><h2>${t}</h2><div>${p.map(x => Array.isArray(x) ? `<p class="call">${x.join('')}</p>` : `<p>${x}</p>`).join('')}</div></li>`).join('')}</ul>`;

export const help = head => r => head('Need help right now?', 'Free help in Chicago, day and night. No one does it alone.') + `<div class="page"><div class="in">${rows([
  ['Someone is in danger', [tel('911', 'Call 911')]],
  ['You\'re in crisis, or worried about someone', [tel('988', 'Call 988'), sms('988', 'Text 988')], 'A trained counselor answers at any hour. It\'s free and confidential. You can also <a href="https://988lifeline.org/" rel="noopener">chat online</a>.'],
  ['You need a place to sleep or get warm', [tel('311', 'Call 311')], 'Ask for a shelter bed or the nearest warming center. The city answers 24 hours a day.'],
  ['You need food, or help with rent or bills', [tel('211', 'Call 211'), sms('898211', 'Text your ZIP code to 898211')], '211 covers Chicago and all of Cook County, 24 hours a day, in several languages. For free groceries or a meal, use the <a href="https://www.chicagosfoodbank.org/find-food-2/" rel="noopener">Food Depository\'s map</a>.'],
  ['You\'re young and don\'t have a safe place to stay', [tel('18007862929', 'Call 1-800-RUNAWAY'), sms('18007862929', 'Text 1-800-786-2929')], 'The National Runaway Safeline listens 24 hours a day, and it won\'t judge you.'],
  ['Someone is hurting you at home', [tel('18778636338', 'Call 877-863-6338'), sms('18778636338', 'Text 877-863-6338')], 'The Illinois Domestic Violence Hotline is open 24 hours a day.'],
  ['You can\'t get home', 'You don\'t need a Ventra card. On CTA trains and buses you can <a href="https://www.transitchicago.com/howto/pay-for-your-fare/" rel="noopener">tap a contactless bank card or your phone</a>. Buses also take cash, exact change only.']])}
<p class="next"><a href="${r}guides/">More guides for money, school, work and home</a></p>
<p class="note">We checked these numbers on December 17, 2026. They work in Chicago, and 911, 988 and 1-800-RUNAWAY work across the U.S. Anywhere else, call your local emergency number. MoDiorOS isn't a crisis service, so please contact them directly.</p></div></div>`;

// language: [address, name, page title, headline, lead, sections, links]
export const CHAD = {
  en: ['', 'English', 'Chad', 'A small pilot is the beginning, not the finish line', 'How learning with AI could start in Chad.', [
    ['A possible first session', 'Practice a short introduction in English or French. Pick a useful everyday problem and explain the solution in your own words. A facilitator adapts the language and the pace.'],
    ['What it would take', 'A local host, a place to meet or material that works offline, devices people can use, a learning goal everyone agrees on, and safeguards for everyone who takes part.'],
    ['What we don\'t know yet', 'Who would take part, who would host it, how it would be funded and what it would achieve. This is an idea open for evaluation, not a live program.']], [['learn/', 'Start learning'], ['newsroom/open-letter/', 'Read the open letter']]],
  fr: ['fr/', 'Français', 'Tchad', 'Un petit projet pilote est un début, pas une ligne d\'arrivée', 'Comment l\'apprentissage avec l\'IA pourrait commencer au Tchad.', [
    ['Une première séance possible', 'Entraîne-toi à te présenter brièvement en anglais ou en français. Choisis un problème utile du quotidien et explique la solution avec tes propres mots. Un animateur adapte la langue et le rythme.'],
    ['Ce qu\'il faudrait', 'Un partenaire local pour accueillir le projet, un lieu de rencontre ou des supports utilisables hors ligne, des appareils accessibles, un objectif d\'apprentissage partagé et des protections pour tous les participants.'],
    ['Ce que nous ne savons pas encore', 'Qui participerait, qui accueillerait le projet, comment il serait financé et ce qu\'il apporterait. C\'est une idée à évaluer, pas un programme en cours.']], [['fr/', 'MoDiorOS en français']]],
  ar: ['ar/', 'العربية', 'تشاد', 'المشروع التجريبي الصغير بداية، وليس خط النهاية', 'كيف يمكن أن يبدأ التعلّم بالذكاء الاصطناعي في تشاد.', [
    ['جلسة أولى ممكنة', 'تدرّب على تقديم نفسك بإيجاز بالإنجليزية أو الفرنسية. اختر مشكلة مفيدة من الحياة اليومية واشرح حلّها بكلماتك. ويكيّف الميسّر اللغة والإيقاع.'],
    ['ما الذي نحتاج إليه', 'جهة محلية تستضيف المشروع، ومكان للقاء أو مواد تعمل دون إنترنت، وأجهزة متاحة، وهدف تعليمي متفق عليه، وضمانات لحماية كل المشاركين.'],
    ['ما لا نعرفه بعد', 'من سيشارك، ومن سيستضيف المشروع، وكيف سيُموَّل، وما الذي سيحققه. هذه فكرة مطروحة للتقييم، وليست برنامجًا قائمًا.']], [['ar/', 'MoDiorOS بالعربية']]],
  es: ['es/', 'Español', 'Chad', 'Un pequeño piloto es el comienzo, no la meta', 'Cómo podría empezar el aprendizaje con IA en Chad.', [
    ['Una posible primera sesión', 'Practica una breve presentación en inglés o francés. Elige un problema útil de la vida diaria y explica la solución con tus propias palabras. Una persona facilitadora adapta el idioma y el ritmo.'],
    ['Qué haría falta', 'Una organización local que acoja el proyecto, un lugar de reunión o material que funcione sin conexión, dispositivos accesibles, un objetivo de aprendizaje acordado y protección para todas las personas participantes.'],
    ['Lo que aún no sabemos', 'Quién participaría, quién lo acogería, cómo se financiaría y qué lograría. Es una idea por evaluar, no un programa en marcha.']], [['learn/', 'Aprende (en inglés)']]],
};
export const chad = (k, art) => r => { const [, , , h1, lead, list, links] = CHAD[k];
  return `<div class="head"><div class="in"><h1>${h1}</h1><p class="lead">${lead}</p><nav class="langs" aria-label="Languages">${Object.entries(CHAD).map(([c, v]) => `<a href="${r}global/chad/${v[0]}" lang="${c}" hreflang="${c}"${c === k ? ' aria-current="page"' : ''}>${v[1]}</a>`).join('')}</nav></div><figure>${art}</figure></div>
<div class="page"><div class="in">${rows(list)}<p class="next">${links.map(([h, t]) => `<a href="${r}${h}">${t}</a>`).join('')}</p></div></div>`; };
export const alternates = site => Object.entries(CHAD).map(([c, v]) => `<link rel="alternate" hreflang="${c}" href="${site}global/chad/${v[0]}">`).join('');

export const css = `.now{list-style:none;margin:0;padding:0}.now li{border-top:2px solid var(--ink);padding:22px 0;display:grid;gap:10px 48px}@media(min-width:820px){.now li{grid-template-columns:1fr 1fr}}.now h2{font-size:clamp(24px,2.8vw,32px);line-height:1.14;margin:0}.now p{margin:0 0 10px}.now p:last-child{margin-bottom:0}
.now .call{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 12px}
.next,.langs{display:flex;flex-wrap:wrap;gap:0 28px}.next{margin:clamp(32px,5vw,52px) 0 0}.next a,.langs a{min-height:44px;display:inline-flex;align-items:center}.langs{margin-top:22px}.langs a{color:#fff}.langs a[aria-current]{text-decoration-thickness:3px;text-decoration-color:var(--sun)}
[dir=rtl] .now p,[dir=rtl] .lead{line-height:1.85}
`;
