// Guides, lessons, store, ventures, My space, Explore, and the French and Arabic pages.
// To change a guide or a venture, edit its line below and run the build again.
import { ACCOUNTS } from './accounts/config.mjs';
export const SIGNIN = !!(ACCOUNTS.issuer && ACCOUNTS.client && ACCOUNTS.api);
export const REACH = SIGNIN ? ACCOUNTS.api + ' ' + new URL(ACCOUNTS.issuer).origin : '';
export const MAIL = 'modioros@icloud.com';
const mail = (subject, body = '') => `mailto:${MAIL}?subject=${encodeURIComponent(subject)}${body ? '&amp;body=' + encodeURIComponent(body) : ''}`;

// id, group, title, what to do, [link label, address]...
export const GUIDES = [
  ['help', 'Right now', 'Food, rent or bills this week', 'Call 211 or search your ZIP code. They know which local groups have help today, and it costs nothing to ask.', ['Numbers to tap in Chicago', '../help/'], ['Find help near you at 211', 'https://www.211.org/']],
  ['crisis', 'Right now', 'Someone to talk to', 'In the U.S., call or text 988 at any hour. If anyone is in immediate danger, call 911. Outside the U.S., call your local emergency number.', ['Numbers to tap in Chicago', '../help/'], ['988 Lifeline', 'https://988lifeline.org/']],
  ['emergency', 'Right now', 'Get ready for an emergency', 'Pick one place your family will meet and one person everyone will text. Write both on paper.', ['Make a plan at Ready.gov', 'https://www.ready.gov/plan']],
  ['budget', 'Money', 'Make a budget', 'Write down one month of what comes in and what goes out. Then pick one number to change.', ['Money basics at Consumer.gov', 'https://consumer.gov/']],
  ['refunds', 'Money', 'Fix a wrong charge or get a refund', 'Write one line per charge: date, amount, order number, what went wrong and what would fix it. Contact the company through its official support page and keep the case number. If you don\'t recognize a charge, call the number on your card.', ['Report a scam to the FTC', 'https://reportfraud.ftc.gov/'], ['Complain about a bank or card', 'https://www.consumerfinance.gov/complaint/'], ['Find your state consumer office', 'https://www.usa.gov/state-consumer']],
  ['insurance', 'Money', 'Buy insurance or file a claim', 'Comparing? Put quotes side by side with the same limits and deductibles. Filing? Write down when and where it happened, save photos, and keep the claim number. Denied? Ask for the reason in writing and the deadline to appeal.', ['Find your state insurance department', 'https://content.naic.org/state-insurance-departments'], ['Appeal a health plan decision', 'https://www.healthcare.gov/appeal-insurance-company-decision/appeals/']],
  ['prescriptions', 'Money', 'Pay less for a prescription', 'Ask the pharmacist for the generic and the cash price, then compare before you pay. Don\'t stop or switch a medicine without asking your pharmacist or doctor.', ['Compare at Cost Plus Drugs', 'https://www.costplusdrugs.com/'], ['Compare at GoodRx', 'https://www.goodrx.com/']],
  ['travel', 'Money', 'Plan a cheaper trip', 'Add up the whole cost first: bags, parking, taxes and fees. Then check whether points beat cash. Divide the cash you would save by the points it takes.', ['Compare flights on Google Flights', 'https://www.google.com/travel/flights']],
  ['college', 'School', 'Choose a college', 'Compare what students actually pay, how many finish, and what they earn. Do it for three schools before you apply.', ['College Scorecard', 'https://collegescorecard.ed.gov/']],
  ['scholarships', 'School', 'Find scholarships', 'Start with your school counselor and local groups, where fewer people apply. Never pay to apply.', ['How to find scholarships', 'https://studentaid.gov/understand-aid/types/scholarships']],
  ['trade-school', 'School', 'Learn a trade and get paid', 'An apprenticeship pays you while you learn. Search by job and ZIP code.', ['Find an apprenticeship', 'https://www.apprenticeship.gov/apprenticeship-job-finder']],
  ['tutors', 'School', 'Get help with a subject', 'Find the exact step where you get lost, then practice only that step for ten minutes.', ['Free lessons at Khan Academy', 'https://www.khanacademy.org/']],
  ['internships', 'Work', 'Find a job or internship', 'Pick three places you would be proud to work. Find one person at each and ask them one real question.', ['Job search help at CareerOneStop', 'https://www.careeronestop.org/']],
  ['mentors', 'Work', 'Find a mentor', 'Ask for twenty minutes, not forever. Bring two questions, and write back later with what you did.', ['Find a program at MENTOR', 'https://www.mentoring.org/']],
  ['small-business', 'Work', 'Start a small business', 'Sell one thing to one person before you spend on a logo. Then get free advice from your local SBA office.', ['Plan it with the SBA', 'https://www.sba.gov/business-guide']],
  ['freelance', 'Work', 'Work for yourself', 'Agree on the price, the work and the date in writing before you start. Set aside part of every payment for taxes.', ['Self-employed taxes at the IRS', 'https://www.irs.gov/businesses/small-businesses-self-employed/self-employed-individuals-tax-center']],
  ['grants', 'Work', 'Look for a grant', 'Read who can apply before anything else. The government never asks you to pay for a grant.', ['Search Grants.gov', 'https://www.grants.gov/']],
  ['housing', 'Home', 'Find or keep housing', 'Behind on rent? Talk to your landlord and a housing counselor before the due date, while you have the most options.', ['Need a bed tonight in Chicago?', '../help/'], ['Housing help at USA.gov', 'https://www.usa.gov/housing-help']],
  ['marketplace', 'Home', 'Buy and sell used things', 'Meet in a busy public place, check the item before you pay, and walk away if someone rushes you.', ['Buying from an online marketplace, from the FTC', 'https://consumer.ftc.gov/buying-online-marketplace']],
  ['seniors', 'Home', 'Care for an older relative', 'Write down what they can still do alone and what they can\'t. That list is the first thing a local agency will ask for.', ['Eldercare Locator', 'https://eldercare.acl.gov/']],
  ['accessibility', 'Home', 'Know your access rights', 'Ask in writing for the change you need and say how it helps. Keep a copy.', ['Rights and answers at ADA.gov', 'https://www.ada.gov/']],
  ['legal', 'Home', 'Get legal help', 'Write down every deadline on your papers first. Free legal aid can help if your income is low.', ['Find legal aid near you', 'https://www.lsc.gov/about-lsc/what-legal-aid/i-need-legal-help']],
  ['immigration', 'Home', 'Get immigration help you can trust', 'Only a lawyer or an accredited representative can give you legal advice. Forms are free on the official site.', ['Avoid scams, from USCIS', 'https://www.uscis.gov/scams-fraud-misconduct']],
  ['volunteer', 'Community', 'Give your time', 'Choose one place close enough to walk to and go twice. The second visit is when people learn your name.', ['Find an opportunity at AmeriCorps', 'https://www.americorps.gov/join']],
  ['give', 'Community', 'Give money safely', 'Look the charity up before you give, and pay by card, never by gift card or wire.', ['Check a charity, from the FTC', 'https://consumer.ftc.gov/giving-charity']],
];

// id, title, steps
export const LESSONS = [
  ['start', 'Learn anything in ten minutes', ['Choose one thing you want to understand and write what you already know.', 'Ask one focused question, then explain the answer in your own words.', 'Check one reliable source. Tomorrow, explain it again without your notes. The gaps are your next question.']],
  ['ai', 'Use AI without letting it think for you', ['Say the goal, the limits and what you want back. Share only what you\'re allowed to share.', 'Check important facts at the source and redo the math. Confident words aren\'t proof.', 'Ask for two explanations, find one weakness in each, then write your own.']],
  ['habit', 'Turn a task into a habit', ['Write a goal, a deadline and what "good" looks like. Note how long it takes you today.', 'Split it up: gather, draft, check, approve. Keep passwords and private details out of AI.', 'Compare time and quality with before. If it isn\'t better, change it or stop.']],
  ['check', 'Check whether an idea really works', ['Decide what would prove you wrong before you start.', 'Change one thing at a time and compare it with the old way.', 'Ask someone else to check, and share what didn\'t work too.']],
  ['story', 'Tell a one-minute story', ['Write three sentences: what happened, what changed, what you learned.', 'Turn them into a few drawings or clips you made or have permission to use.', 'Leave out other people\'s names, photos and places unless they said yes.']],
];

// id, name, what it is, optional [link label, page]
export const VENTURES = {
  'Open now': [
    ['modioros', 'MoDiorOS', 'Learning and AI tools built around people.', ['Start a plan', 'build/']],
    ['mo-learning', 'Mo Learning', 'Practical skills anyone can pick up.', ['Take a lesson', 'lessons/']],
    ['arcade', 'Modioros Arcade', 'Games made by Mo. The first one is Mo Scooter.', ['Play Mo Scooter', 'play/']],
    ['mo-pharmacy', 'Mo Pharmacy', 'A guide to comparing prescription prices. Not a pharmacy.', ['Pay less for a prescription', 'guides/#prescriptions']],
    ['mo-net', 'moNet', 'The directory of everything Mo is building. You\'re looking at it.'],
  ],
  'Being made': [
    ['mahamat', 'MAHAMAT', 'Clothing inspired by African heritage. Collection 001 is called Origins.', ['See it in the store', 'store/#made']],
    ['mo-and-mud', 'Mo & Mud', 'Pottery and ceramics by Mo, for everyday use.', ['See it in the store', 'store/#made']],
    ['beri', 'Beri', 'A single by Mo Djour. No release date yet.'],
    ['mo-music', 'Mo Music', 'Music and storytelling from Mo Djour.'],
    ['motv', 'MoTV', 'Original stories: the world through Mo.', ['Turn on Mo TV', 'tv/']],
  ],
  'Ideas': [
    ['oasis', 'Lasagna, or Modioros Oasis', 'A learning campus in Chad that joins school, farming, business and community life.'],
    ['djour-academy', 'Djour Academy', 'Practical, lifelong learning and business skills.'],
    ['global-commerce', 'Global Commerce', 'A way to connect African businesses with new markets.'],
    ['claim', 'Claim Your Brand', 'A QR code that takes people to a page the brand itself controls.'],
    ['mo-jewelry', 'Mo Jewelry', 'Personal pieces with meaning.'],
    ['mo-newspaper', 'Mo Newspaper', 'A home for ideas and essays.'],
    ['mo-studio', 'Mo Studio', 'Creative tools for telling stories.'],
    ['productions', 'MoDior Productions', 'Films, music and visual stories.'],
    ['mo-capital', 'Mo Capital', 'Lessons on business and money. Not a fund, and nothing to invest in.'],
    ['mo-coin', 'Mo Coin', 'Research into digital value. There is no token and nothing to buy.'],
    ['mo-research', 'Mo Research', 'Careful experiments, shared openly.'],
    ['mo-logistics', 'Mo Logistics', 'Moving goods where they\'re needed.'],
    ['kitir', 'Kitir Trucking', 'A trucking brand. No transport service yet.'],
    ['passport', 'MoDior Passport', 'One way to carry your story between places. Not an official ID.'],
    ['vault', 'MoDior Vault', 'A private place to organize your life.'],
    ['ark', 'The Ark', 'An early idea, still being shaped.'],
    ['zamzam', 'Zamzam Home', 'An early idea about home and community.'],
  ],
};

const esc = s => s.replace(/&(?!\w+;)/g, '&amp;');
const out = ([label, href]) => `<a href="${href}" rel="noopener">${label}</a>`;

export const explore = r => {
  const rows = [
    ['The open letter', 'An open letter to artificial intelligence, from Gen Z', 'newsroom/open-letter/'],
    ['Find help in Chicago', 'A place to sleep, shelter, food, crisis, someone to talk to, a way home on the CTA', 'help/'], ['Chad', 'How learning with AI could start in Chad. English, French, Arabic, Spanish. Tchad, pilot, Bac', 'global/chad/'],
    ['Learn', 'Three things to ask any AI, in English and French', 'learn/'], ['Build something', 'Three questions, then a plan', 'build/'],
    ['Store', 'Free tools, things being made, earn your tech, sell', 'store/'], ['My space', 'Learn as a guest. Your plan, saved guides and lessons, with no email or password', 'me/'],
    ['For schools and teams', 'Workshops, pilots, business, nonprofits', 'business/'], ['About Mo', 'Founder Mahamat Djour', 'about/'], ['Privacy', 'What we collect', 'privacy/'],
    ['En français', 'Page d\'accueil en français', 'fr/'], ['بالعربية', 'الصفحة العربية Arabic', 'ar/'],
    ...GUIDES.map(g => [g[2], g[1] + ' guide. ' + g[3], 'guides/#' + g[0]]),
    ...LESSONS.map(l => [l[1], 'Lesson. ' + l[2].join(' '), 'lessons/#' + l[0]]),
    ...Object.entries(VENTURES).flatMap(([s, v]) => v.map(x => [x[1], x[2] + ' Venture.', 'ventures/#' + x[0]])),
  ];
  const tiles = [['help/', 'Find help in Chicago', 'A warm place to sleep, food, someone to talk to'], ['guides/', 'Guides', `${GUIDES.length} first steps for money, school, work and home`], ['lessons/', 'Lessons', `${LESSONS.length} short ones, three steps each`], ['store/', 'Store', 'Free tools now, Mo\'s own goods next'], ['ventures/', 'Ventures', 'Everything Mo is building'], ['play/', 'Play', 'Mo Scooter, right in your browser'], ['me/', 'My space', 'Learn as a guest, no email needed'], ['global/chad/', 'Chad', 'How learning could start there, in four languages']];
  return `<div class="head"><div class="in"><h1><label for="find">What do you need?</label></h1><p class="row"><input id="find" type="search" autocomplete="off" placeholder="Rent, scholarships, pottery, Chad"></p><p id="found" role="status"></p></div></div>
<div class="page"><div class="in"><ul class="tiles" id="tiles">${tiles.map(([h, t, d]) => `<li><a href="${r}${h}"><b>${t}</b><span>${d}</span></a></li>`).join('')}</ul>
<ul class="hits" id="hits">${rows.map(([t, d, h]) => `<li hidden><a href="${r}${h}"><b>${esc(t)}</b><span>${esc(d)}</span></a></li>`).join('')}</ul></div></div>`;
};

export const guides = head => () => {
  const groups = [...new Set(GUIDES.map(g => g[1]))];
  return head('Take the first step', 'Open the one you need. Each guide gives you one thing to do and one place to go.') +
`<div class="page"><div class="in">${groups.map(n => `<section class="group"><h2>${n}</h2><div>${GUIDES.filter(g => g[1] === n).map(([id, , t, d, ...links]) => `<details id="${id}"><summary>${t}</summary><p>${d}</p><p class="links">${links.map(out).join('')}</p><button class="btn line copy" type="button" data-save="${id}">Save to My space</button></details>`).join('')}</div></section>`).join('')}
<p class="note">These are starting points, not legal, medical or money advice. Links go to official or well-known sites, mostly for the United States.</p></div></div>`;
};

export const lessons = head => r => head('Small lessons that stick', 'Three steps each. Do one today.') +
`<div class="page"><div class="in">${LESSONS.map(([id, t, s]) => `<section class="lesson" id="${id}"><h2>${t}</h2><div><ol class="steps">${s.map(x => `<li>${x}</li>`).join('')}</ol><label class="check"><input type="checkbox" data-done="${id}"> I did this one</label></div></section>`).join('')}
<p class="row"><a class="btn" href="${r}me/">See my progress</a><a class="btn line" href="${r}learn/">Get prompts for any AI</a></p></div></div>`;

const wait = (name) => mail(`Tell me when ${name} is ready`, `Hi Mo, please email me when ${name} is ready to order.`);
export const store = head => r => head('Make more. Do more.', 'Start with what\'s free. Ask to hear first about what\'s next.') +
`<div class="page"><div class="in"><h2>Free today</h2><ul class="tiles"><li><a href="${r}build/"><b>A plan for your idea</b><span>Three questions, two minutes</span></a></li><li><a href="${r}lessons/"><b>Short lessons</b><span>Learn anything in three steps</span></a></li><li><a href="${r}play/"><b>Mo Scooter</b><span>Dodge, jump, beat your best</span></a></li></ul></div></div>
<section class="field" id="made"><div class="in"><h2>Being made by Mo</h2><p>Nothing here is for sale yet, so there are no prices and no orders.</p><ul class="goods">
<li><h3>MAHAMAT, Collection 001: Origins</h3><p>Clothing inspired by African heritage and modern essentials.</p><a class="btn line copy" href="${wait('MAHAMAT Collection 001')}">Tell me when it's ready</a></li>
<li><h3>Mo &amp; Mud</h3><p>Pottery and ceramics, shaped by hand.</p><a class="btn line copy" href="${wait('Mo & Mud pottery')}">Tell me when it's ready</a></li>
<li><h3>Mo Jewelry</h3><p>Personal pieces with meaning. Still an idea.</p><a class="btn line copy" href="${wait('Mo Jewelry')}">Tell me when it's ready</a></li></ul></div></section>
<section id="earn"><div class="in two top"><div><h2>Earn your tech</h2><p>Your potential matters more than your purchasing power. We're planning a pilot where learners earn a device by learning, building and showing their work.</p><p>We hope to start with 10 learners. It isn't open yet, and it depends on funding.</p></div>
<form id="earnform" class="plan"><p><label for="device">What would you use?</label><select id="device"><option>A laptop for school</option><option>A tablet for drawing</option><option>A camera for stories</option><option>A phone for my business</option></select></p><p><b id="earned" role="status">0 of 3 steps done</b></p>
<label class="check"><input type="checkbox" data-earn="learn"> Learn one new skill</label><label class="check"><input type="checkbox" data-earn="build"> Build one real project</label><label class="check"><input type="checkbox" data-earn="show"> Show it to someone</label><p class="note">This is your own checklist, saved in this browser. It isn't an application.</p></form></div></section>
<section class="night" id="sell"><div class="in two"><h2>Sell with us</h2><div><p>Make something by hand, or run a small brand? Tell us what it is and where you are. There's no fee to ask.</p><p><a class="btn" href="${mail('I want to sell with Modioros', 'What I make:\nWhere I am:\nA link to see it:')}">Email us about your work</a></p></div></div></section>`;

export const ventures = head => r => head('One vision. Many ventures.', 'What you can use today, what\'s being made, and what\'s still an idea.') +
`<div class="page"><div class="in">${Object.entries(VENTURES).map(([s, v]) => `<section class="group"><h2>${s}</h2><ul class="rows">${v.map(([id, n, d, link]) => `<li id="${id}"><h3>${esc(n)}</h3><p>${d}${link ? ` <a href="${r}${link[1]}">${link[0]}</a>` : ''}</p></li>`).join('')}</ul></section>`).join('')}
<p><a class="btn" href="${mail('About one of your ventures')}">Talk to Mo about one</a></p><p class="note">These are names for projects and ideas. They aren't claims that a company, trademark, partnership or service exists, and none of them is an investment offer.</p></div></div>`;

const account = r => `<div id="account" class="gapup" data-config="${JSON.stringify(ACCOUNTS).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"><div id="signedin" hidden><h3>Your account</h3><p id="linked"></p><p class="row"><button class="btn line copy" type="button" id="syncnow">Save now</button><button class="btn line copy" type="button" id="signout">Sign out</button><button class="btn line copy" type="button" id="unaccount">Delete my account</button></p></div><h3 id="waystitle" class="gapup">Keep your progress on every device</h3><p>Optional. We save your plan, saved guides and progress. We don't save your name or email. <a href="${r}privacy/">How this works</a></p><p class="row">${ACCOUNTS.ways.map(([id, name]) => `<button class="btn line" type="button" data-way="${id}" data-name="${name}">Continue with ${name}</button>`).join('')}</p><p id="accountmsg" role="status"></p></div>`;
export const me = head => r => head('My space', 'Learn as a guest. No email and no password.') +
`<div class="page"><div class="in" id="me"><form class="hi" id="guest"><label for="name">What should we call you? (optional)</label><input id="name" maxlength="40" autocomplete="given-name" placeholder="First name"><p class="note">Your guest account is saved in this browser, on this device. ${SIGNIN ? 'We never see it unless you choose to sign in.' : 'We never see it.'}</p><button class="btn" type="submit" id="begin">Start as a guest</button></form>
<section class="group"><h2>Next lesson</h2><div id="next" data-lessons="${LESSONS.map(l => l[0] + '=' + l[1]).join('|').replace(/"/g, '&quot;')}" data-href="${r}lessons/#"><h3 id="nexttitle">${LESSONS[0][1]}</h3><p id="lessonsdone">0 of ${LESSONS.length} done</p><p class="row"><a class="btn" id="nextlink" href="${r}lessons/#${LESSONS[0][0]}">Open the lesson</a><a href="${r}lessons/">See all lessons</a></p></div></section>
<section class="group"><h2>Connect</h2><div><h3><label for="ai">The AI you use</label></h3><p>Pick one and keep learning there with your next lesson and plan filled in. You sign in on its own site.</p><select id="ai"><option value="">Choose your AI</option><option value="claude">Claude</option><option value="chatgpt">ChatGPT</option><option value="other">Another AI</option></select><div id="aiready" hidden><p class="note">This is what we'll fill in. Your name isn't included.</p><p id="aitext" class="filled"></p><p><a class="btn" id="aigo" target="_blank" rel="noopener noreferrer">Continue</a><button class="btn" type="button" id="aicopy" data-copy="#aitext">Copy this for your AI</button></p></div>${SIGNIN ? account(r) : '<h3 class="gapup">Google and other sign-ins</h3><p>Not ready yet. For now, use Save a copy below to move to another device.</p>'}</div></section>
<section class="group"><h2>My plan</h2><div id="myplan"><p>You haven't made one yet. It takes two minutes.</p><a class="btn" href="${r}build/">Make my plan</a></div></section>
<section class="group"><h2>Saved guides</h2><div id="saved" data-names="${GUIDES.map(g => g[0] + '=' + g[2]).join('|').replace(/"/g, '&quot;')}" data-href="${r}guides/#"><p>Tap "Save to My space" on any guide and it shows up here.</p><a href="${r}guides/">Browse the guides</a></div></section>
<section class="group"><h2>Move or erase</h2><div><p>Everything here lives in this browser${SIGNIN ? ', unless you sign in' : ' only'}. To move to another device, save a copy here, then open it there.</p><p class="row"><button class="btn line copy" type="button" id="export">Save a copy</button><label class="btn line copy" for="import">Open a copy</label><input class="away" type="file" id="import" accept="application/json,.json"><button class="btn line copy" type="button" id="erase">Erase everything</button></p><p id="memsg" role="status"></p></div></section>
<noscript><p>My space needs JavaScript, because it runs entirely in your browser.</p></noscript></div></div>`;

export const business = head => r => head('For schools and teams', 'Start with one real task, not a big program.') +
`<div class="page"><div class="in two top"><ol class="steps"><li><b>Pick one task.</b> Write down how long it takes today and what good looks like.</li><li><b>Try one change.</b> Test it with a few people who said yes, and keep private records private.</li><li><b>Keep what works.</b> Train everyone on it, or stop and say why.</li></ol><div><h2>Work with us</h2><p>Schools, nonprofits and small teams: tell us the task and who it's for. A learning pilot, a workshop or a creative project can all start here.</p><p><a class="btn" href="${mail('Work with Modioros', 'Who we are:\nThe task we want to improve:\nWho it is for:')}">Email us</a></p></div></div></div>`;

const local = (t, lang) => r => `<div class="head"><div class="in"><h1>${t.h}</h1><p class="lead">${t.lead}</p><p class="row"><a class="btn" href="${r}build/">${t.build}</a><a class="btn line" href="${r}newsroom/open-letter/">${t.letter}</a></p></div></div>
<div class="page"><div class="in"><h2>${t.ask}</h2><p>${t.how}</p><ul class="ask one">${t.p.map(([a, b], i) => `<li><h3>${a}</h3><p id="${lang}${i}">${b}</p><button class="btn line copy" type="button" data-copy="#${lang}${i}" data-said="${t.copied}">${t.copy}</button></li>`).join('')}</ul><p>${t.pilot}</p><p class="note">${t.note}</p></div></div>`;
export const fr = local({ h: 'Le potentiel humain sans frontières', lead: 'MoDiorOS aide les jeunes à apprendre et à construire leur communauté.', build: 'Créer mon projet', letter: 'Lire la lettre ouverte', ask: 'Trois choses à demander à une IA', how: 'Mets ton sujet à la place des crochets, puis colle la question dans l\'IA que tu utilises déjà.', copy: 'Copier', copied: 'Copié',
  p: [['Découvrir une idée', 'Explique-moi [sujet] comme si je le découvrais. Prends un exemple de la vie quotidienne.'], ['Vérifier ce que tu sais', 'Pose-moi cinq questions sur [sujet], une par une. Dis-moi ce que j\'ai faux et pourquoi.'], ['Améliorer ton travail', 'Voici ma réponse. Ne la réécris pas. Montre-moi le point le plus faible et demande-moi comment je le corrigerais.']],
  pilot: 'Nous préparons un petit projet pilote pour les élèves de N\'Djamena qui passent le Bac. Il n\'a pas encore commencé.', note: 'La lettre et la page de projet sont en anglais pour le moment.' }, 'fr');
export const ar = local({ h: 'إمكانات الإنسان بلا حدود', lead: 'يساعد MoDiorOS الشباب على التعلّم وبناء مجتمعاتهم.', build: 'ابدأ مشروعك', letter: 'اقرأ الرسالة المفتوحة', ask: 'ثلاثة أشياء اطلبها من أي ذكاء اصطناعي', how: 'ضع موضوعك مكان الأقواس، ثم الصق السؤال في أداة الذكاء الاصطناعي التي تستخدمها.', copy: 'نسخ', copied: 'تم النسخ',
  p: [['اكتشف فكرة جديدة', 'اشرح لي [الموضوع] كأنني أسمع عنه لأول مرة. استخدم مثالًا من الحياة اليومية.'], ['اختبر ما تعرفه', 'اطرح عليّ خمسة أسئلة عن [الموضوع]، سؤالًا واحدًا في كل مرة. أخبرني بما أخطأت فيه ولماذا.'], ['حسّن عملك', 'هذه إجابتي. لا تُعِد كتابتها. أرني أضعف نقطة فيها واسألني كيف سأصلحها.']],
  pilot: 'نُعدّ مشروعًا تجريبيًا صغيرًا لطلاب إنجمينا الذين يستعدون لامتحان البكالوريا. لم يبدأ بعد.', note: 'الرسالة وصفحة المشروع باللغة الإنجليزية حاليًا.' }, 'ar');

export const play = csp => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${csp}
<meta name="theme-color" content="#10132b"><title>Mo Scooter | MoDiorOS</title><meta name="description" content="Dodge traffic, jump barriers and beat your best score."><link rel="stylesheet" href="game.css"></head>
<body><main class="shell"><div class="brand"><b>mo<span class="brand-dot">.</span> scooter</b><a class="game-home" href="../explore/">Leave game</a></div><div class="stage"><canvas id="game" width="480" height="620" aria-label="Three-lane endless scooter runner"></canvas><div id="overlay" class="overlay"><h1 id="headline">RIDE<br>THE CITY.</h1><p id="message">Dodge traffic, jump barriers, duck under signs and collect tokens.</p><button id="start" class="btn">Let's ride</button><p class="game-hint">Swipe, use the buttons, or use the arrow keys</p></div></div><div class="controls"><button data-act="left" aria-label="Move left">Left</button><button data-act="jump">Jump</button><button data-act="duck">Duck</button><button data-act="right" aria-label="Move right">Right</button></div><div class="foot"><span>Tokens are for play only</span><button id="pause">Pause</button></div></main><script src="game.js" defer></script></body></html>
`;

export const css = `.close{padding-top:0}
select{width:100%;height:56px;padding:0 12px;border:2px solid var(--ink);border-radius:4px;background:var(--bg);color:inherit;font:inherit;margin-top:6px}
.head input{border-color:#fff;background:#fff;color:#10203f}.head h1 label{cursor:text}
.two.top{align-items:start}
.tiles,.hits,.goods,.rows{list-style:none;margin:0;padding:0}
.tiles{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}
.tiles a{display:block;height:100%;padding:22px;border-radius:4px;background:var(--field);color:var(--ink);text-decoration:none}.tiles b,.hits b{display:block;font-size:22px;line-height:1.25}.tiles a:hover b,.hits a:hover b{text-decoration:underline;text-underline-offset:.2em}
.hits a{display:block;padding:16px 0;border-bottom:1px solid var(--soft);color:var(--ink);text-decoration:none}.hits span{color:var(--soft)}
.group{padding:0 0 clamp(36px,6vw,64px)}.group h2,.lesson h2{font-size:clamp(26px,3.4vw,34px)}
@media(min-width:820px){.group,.lesson{display:grid;grid-template-columns:260px 1fr;gap:0 48px}}
details{border-top:2px solid var(--ink)}details:last-child{border-bottom:2px solid var(--ink)}
summary{cursor:pointer;padding:16px 36px 16px 0;font-weight:700;font-size:20px;line-height:1.35;list-style:none;position:relative}summary::-webkit-details-marker{display:none}
summary::after{content:"+";position:absolute;right:6px;top:12px;font-size:26px;font-weight:400}details[open] summary::after{content:"\\2013"}
details .copy{margin-bottom:22px}.links{display:grid;gap:2px}.links a{min-height:44px;display:inline-flex;align-items:center}
.rows li{border-top:1px solid var(--soft);padding:16px 0}.rows h3{margin:0}.rows li:target{background:var(--field);box-shadow:0 0 0 12px var(--field)}
.lesson{padding-top:0;padding-bottom:clamp(40px,6vw,64px);scroll-margin-top:20px}
.check{display:flex;align-items:center;gap:12px;min-height:48px;cursor:pointer}.check input{flex:none;width:24px;height:24px;accent-color:#14264f}
.goods{display:grid;gap:32px 48px;margin-top:32px;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))}
.field .copy:not(button){background:none}.plan .note{color:var(--soft)}.plan label b{font-weight:700}
.night .btn{color:#10203f}
.hi{max-width:480px;margin-bottom:48px}.hi .btn{margin-top:4px}.filled{white-space:pre-line;border-left:4px solid var(--sun);padding-left:16px;overflow-wrap:anywhere}.gapup{margin-top:36px}#aiready{margin-top:16px}.hi label{display:block;font-weight:700;margin-bottom:6px}.hi input{width:100%}
.away{position:absolute;width:1px;height:1px;opacity:0;flex:none;padding:0;border:0}.away:focus-visible+button,.row:has(.away:focus-visible) label{outline:3px solid currentColor;outline-offset:3px}
.ask.one li{grid-template-columns:1fr}.ask.one .copy{justify-self:start}
[dir=rtl] .skip{left:auto;right:-999px}[dir=rtl] .skip:focus{right:12px}[dir=rtl] body{font-family:system-ui,"Geeza Pro","Noto Sans Arabic",sans-serif}[dir=rtl] h1,[dir=rtl] h2{line-height:1.3;font-stretch:normal}[dir=rtl] .bar a:first-child{margin:0 0 0 auto}
`;

export const js = `(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem('modioros-' + k)); return v ?? d; } catch (e) { return d; } };
const set = (k, v) => { try { localStorage.setItem('modioros-' + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const list = k => { const v = get(k, []); return Array.isArray(v) ? v.filter(x => typeof x === 'string') : []; };
const toggle = (k, id, on) => set(k, on ? [...new Set([...list(k), id])] : list(k).filter(x => x !== id));
// Old addresses go to the page that replaced them
if (document.documentElement.dataset.lost) {
  const root = document.documentElement.dataset.lost, p = location.pathname.slice(root.length).replace(/(index)?\\.html$/, '').split('/').filter(Boolean), a = p[0], b = p[1];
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
    const words = find.value.toLowerCase().split(/\\s+/).filter(Boolean); let n = 0;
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
    const text = (next ? 'I am working on this lesson: ' + next[1] + '.' : 'I finished the MoDiorOS starter lessons.') + (Array.isArray(p) && p.length === 3 && p.every(Boolean) ? '\\nI want to build: ' + p[0] + '\\nIt is done when: ' + p[1] + '\\nI want to finish: ' + p[2] : '') + '\\n\\nTeach me one small step at a time. Ask me a question before you explain, and check that I understood before moving on.';
    $('#aitext').textContent = text;
    const site = SITES[ai.value]; $('#aigo').hidden = !site; $('#aicopy').hidden = !!site;
    if (site) { $('#aigo').href = site[1] + encodeURIComponent(text); $('#aigo').textContent = 'Continue in ' + site[0]; } else $('#aigo').removeAttribute('href');
  };
  ai.addEventListener('change', () => { set('ai', ai.value); learn(); });
  $('#guest').addEventListener('submit', e => {
    e.preventDefault(); set('name', name.value.trim());
    if (!set('guest', true)) { msg('This browser is blocking saved data, so your progress can\\u2019t be kept. Private browsing can cause this. You can still read every lesson.'); $('#memsg').scrollIntoView({ block: 'center' }); return; }
    const did = list('done'), next = lessons.find(l => !did.includes(l[0]));
    location.href = $('#next').dataset.href + (next ? next[0] : '');
  });
  const show = () => {
    const who = String(get('name', '') || '').slice(0, 40); if (name.value !== who) name.value = who;
    title.textContent = who ? who + '\\u2019s space' : 'My space';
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
  const show2 = () => { const w = name.value.trim(); title.textContent = w ? w + '\\u2019s space' : 'My space'; };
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
    } catch (x) { msg('That file isn\\u2019t a copy of My space. Look for my-modioros-space.json.'); }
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
`;
