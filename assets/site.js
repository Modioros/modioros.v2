(() => {
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const gap = $('#gap');
if (gap) {
  const hour = tz => +new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', hourCycle: 'h23' }).format(new Date());
  gap.textContent = (hour('Africa/Ndjamena') - hour('America/Chicago') + 24) % 24 + ' AM';
}
const copy = async (text, button) => {
  const was = button.textContent;
  try { await navigator.clipboard.writeText(text); button.textContent = 'Copied'; }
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
