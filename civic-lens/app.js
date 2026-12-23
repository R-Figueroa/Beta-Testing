const KEY = 'civic-lens-beta', VERSION = 'beta 2, December 23, 2026';
let S = { quiz: {}, flags: {}, clear: '', confusing: '', missing: '' };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const $ = s => document.querySelector(s), main = $('#main');
const icon = (n, c = '') => `<span class="ic ${c}" aria-hidden="true"><svg viewBox="0 0 256 256"><path d="${ICONS[n]}"/></svg></span>`;
const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const ext = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
let installEvent = null;

function home() {
  return `<h1>What are your rights, really?</h1>
  <p class="lead">Pick a topic. You’ll see what it protects, where it stops, and two real Supreme Court cases.</p>
  <ul class="list">${AMENDMENTS.map(a => `<li><a href="#/a/${a.id}">${icon(a.icon)}<span><span class="t">${a.topic}</span><span class="s">${a.name}</span></span>${a.id in S.quiz ? '<span class="done">Quiz done</span>' : '<span></span>'}</a></li>`).join('')}</ul>
  <h2>How does your state compare?</h2><p>See how two states handle driving, drugs, taxes, guns, and more. Florida and Colorado are ready to try.</p>
  <p><a class="cta" href="#/compare">Compare two states</a></p>
  <h2>Keep it on your phone</h2>
  <p>These pages work offline after your first visit. On iPhone, open the Share menu in Safari and choose Add to Home Screen. On Android, open the Chrome menu and choose Add to Home screen.</p>
  <div class="row"><button id="install" class="pri" ${installEvent ? '' : 'hidden'}>Install Civic Lens</button></div>`;
}
const today = () => { const t = new Date(); return new Date(t - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const nice = d => new Date(d + 'T12:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
// A scheduled change replaces the old answer on its date.
const live = f => f.next && today() >= f.next.on ? { ...f, ...f.next, next: null } : f;
let onlyDiff = false;
const options = sel => Object.entries(STATES).map(([k, n]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${n}</option>`).join('');
const srcs = f => f.src.map(([t, u]) => `<li>${ext(u, t)}</li>`).join('');
const soon = f => f.next ? `<p class="soon"><strong>Changes ${nice(f.next.on)}:</strong> ${f.next.change}</p>` : '';
function question(q, codes) {
  const fs = codes.map(c => [c, live(q.facts[c])]);
  return `<article class="q" data-level="${q.level}"><h3>${q.q}</h3>
  <div class="vs n${codes.length}">${fs.map(([c, f]) => `<div>${codes.length > 1 ? `<p class="st">${STATES[c]}</p>` : ''}<p class="ans">${f.a}</p>${soon(f)}</div>`).join('')}</div>
  <details><summary>Details and sources<span class="vh"> for: ${q.q}</span></summary>${fs.map(([c, f]) => `<h4>${STATES[c]}</h4><p>${f.d}</p><ul class="src">${srcs(f)}${f.next && f.next.src ? srcs(f.next) : ''}</ul>`).join('')}
  ${q.federal ? `<h4>Federal law</h4><p>${q.federal.text}${q.federal.src ? ' ' + ext(q.federal.src[1], q.federal.src[0]) : ''}</p>` : ''}
  <div class="row"><button data-qflag="${q.id}" aria-pressed="${!!S.flags['q-' + q.id]}">${S.flags['q-' + q.id] ? 'Flagged' : 'Flag as wrong or unfair'}</button></div></details></article>`;
}
function questions(codes) {
  return [...new Set(QUESTIONS.map(q => q.group))].map(g => `<section class="grp"><h2>${g}</h2>${QUESTIONS.filter(q => q.group === g).map(q => question(q, codes)).join('')}</section>`).join('');
}
function checkedNote() {
  const old = (new Date(today()) - new Date(CHECKED)) / 864e5 > 90;
  return `<p class="${old ? 'soon' : 'sub'}">Facts last checked ${nice(CHECKED)}.${old ? ' That was over 90 days ago, so use the official links to confirm.' : ''} Laws can change, and cities or counties can add their own rules.</p>`;
}
function compare(a, b) {
  const n = QUESTIONS.filter(q => q.level === 'different').length;
  return `<h1>Compare two states</h1><p class="lead">See how the same everyday question gets a different answer across state lines.</p>
  <div class="pick"><div><label for="sa">First state</label><select id="sa">${options(a)}</select></div><div><label for="sb">Second state</label><select id="sb">${options(b)}</select></div></div>
  <p class="sub">Florida and Colorado are the first two. More states are coming.</p>
  <p class="count"><strong>${n} of ${QUESTIONS.length}</strong> answers here differ in a big way.</p>
  <label class="chk"><input type="checkbox" id="diff" ${onlyDiff ? 'checked' : ''}> Show only the big differences</label>
  <div id="qs" class="${onlyDiff ? 'only' : ''}">${questions([a, b])}</div>${checkedNote()}
  <div class="next"><a href="#/state/${a}">Only ${STATES[a]}</a><a href="#/state/${b}">Only ${STATES[b]}</a></div>`;
}
function onestate(c) {
  return `<a class="back" href="#/compare">Compare two states</a><h1>${STATES[c]}</h1><p class="lead">${QUESTIONS.length} everyday questions, answered from official sources.</p>${questions([c])}${checkedNote()}`;
}
function bindStates() {
  document.querySelectorAll('[data-qflag]').forEach(b => b.onclick = () => { const k = 'q-' + b.dataset.qflag; S.flags[k] = !S.flags[k]; save(); b.setAttribute('aria-pressed', S.flags[k]); b.textContent = S.flags[k] ? 'Flagged' : 'Flag as wrong or unfair'; });
  const x = $('#sa'), y = $('#sb'), d = $('#diff'); if (!x) return;
  const go = (changed, other) => { if (changed.value === other.value) other.value = Object.keys(STATES).find(k => k !== changed.value); keep = changed.id; location.hash = `#/compare/${x.value}/${y.value}`; };
  x.onchange = () => go(x, y); y.onchange = () => go(y, x);
  d.onchange = () => { onlyDiff = d.checked; $('#qs').classList.toggle('only', onlyDiff); };
}
let keep = null;
function quizResult(a) {
  if (!(a.id in S.quiz)) return '';
  return `<p><strong>${S.quiz[a.id] === a.quiz.a ? 'Correct.' : 'Not quite.'} The answer is ${a.quiz.a ? 'true' : 'false'}.</strong> ${a.quiz.why}</p>`;
}
function amendment(a) {
  const i = AMENDMENTS.indexOf(a), p = AMENDMENTS[i - 1], n = AMENDMENTS[i + 1];
  return `<a class="back" href="#/">All topics</a>
  <h1>${a.topic}</h1><p class="sub">${a.name}, ratified in ${a.year}</p>
  <p class="plain">${a.plain}</p>
  <div class="cols"><section class="col"><h2>What it protects</h2>${list(a.protects)}</section><section class="col limit"><h2>Its limits</h2>${list(a.limits)}</section></div>
  ${a.recent ? `<h2>New in 2026</h2>${a.recent.map(r => `<p>${r.text} ${ext(r.url, 'Read the opinion (PDF)')}</p>`).join('')}` : ''}
  <h2>Two cases, two directions</h2><p class="sub">One where the Court protected the right, and one where it set a limit.</p>
  ${a.cases.map(c => { const l = c.side === 'limit' ? 'limit' : ''; return `<article class="case">${icon(c.icon, l)}<div><p class="tag ${l}">${l ? 'The Court set a limit' : 'The Court protected the right'}</p><h3>${c.name} <span class="yr">(${c.year})</span></h3><p>${c.text}</p><p>${ext(c.url, `Read the opinion<span class="vh"> in ${c.name}</span>`)}</p></div></article>`; }).join('')}
  <section class="card" aria-labelledby="qh"><h2 id="qh">True or false?</h2><p>${a.quiz.q}</p>
  <div class="row"><button data-quiz="1" aria-pressed="${S.quiz[a.id] === true}">True</button><button data-quiz="0" aria-pressed="${S.quiz[a.id] === false}">False</button></div><div id="qr" aria-live="polite">${quizResult(a)}</div></section>
  <h2>The official words</h2><details><summary>Show the original text</summary><blockquote>${a.text}</blockquote>${a.textNote ? `<p class="sub">${a.textNote}</p>` : ''}</details>
  <p>${ext(`https://constitution.congress.gov/constitution/amendment-${a.id}/`, `${a.name} on Congress’s Constitution Annotated`)}</p>
  <section class="card"><h2>Does something look wrong or unfair?</h2><p>Flag this page, then tell us why on the Feedback page.</p><div class="row"><button id="flag" aria-pressed="${!!S.flags[a.id]}">${S.flags[a.id] ? 'Flagged' : 'Flag this page'}</button></div></section>
  <div class="next">${p ? `<a href="#/a/${p.id}">Previous: ${p.topic}</a>` : '<span></span>'}${n ? `<a href="#/a/${n.id}">Next: ${n.topic}</a>` : ''}</div>`;
}
function next() {
  return `<h1>What’s next</h1><p class="lead">The bigger plan is to cover every state, and to show who represents you, how they vote, and which laws are on the way. None of that is live here yet.</p>
  <h2>Until then, use the official sites</h2>
  ${list([ext('https://www.house.gov/representatives/find-your-representative', 'Find your U.S. representative by ZIP code'), ext('https://www.senate.gov/senators/', 'Find your U.S. senators'), ext('https://www.congress.gov/', 'Look up a federal bill')])}
  <h2>How a bill could look</h2><p>We’d like your opinion on this layout.</p>
  <section class="card"><p class="tag limit">Made-up example. This isn’t a real bill.</p><h3>Trail and Park Repair Act</h3>
  <ol class="stages" aria-label="Progress"><li class="on">Introduced</li><li class="now" aria-current="step">In committee</li><li>First vote</li><li>Second vote</li><li>Law</li></ol>
  <p><strong>What it would do:</strong> Pay for repairs to trails, roads, and restrooms in national parks.</p><p><strong>What it wouldn’t do:</strong> Change entry fees.</p><p><strong>Who it affects:</strong> Park visitors and park workers.</p></section>`;
}
function report() {
  const f = [...AMENDMENTS.filter(a => S.flags[a.id]).map(a => a.name), ...QUESTIONS.filter(q => S.flags['q-' + q.id]).map(q => q.q)].join('; ') || 'none';
  const done = AMENDMENTS.filter(a => a.id in S.quiz), right = done.filter(a => S.quiz[a.id] === a.quiz.a).length;
  return `Civic Lens feedback (${VERSION})\n\nEasy to understand: ${S.clear || 'no answer'}\nConfusing, wrong, or unfair: ${S.confusing || 'no answer'}\nWhat to add: ${S.missing || 'no answer'}\nFlagged: ${f}\nQuiz: ${right} right out of ${done.length} answered`;
}
function feedback() {
  return `<h1>Feedback</h1><p class="lead">Answer what you can, then send the report to the person who invited you.</p>
  <fieldset><legend>Was it easy to understand?</legend><div class="row">${['Yes', 'Mostly', 'No'].map(x => `<button data-clear="${x}" aria-pressed="${S.clear === x}">${x}</button>`).join('')}</div></fieldset>
  <label for="confusing">What was confusing, wrong, or unfair to one side?</label><textarea id="confusing" rows="4"></textarea>
  <label for="missing">What do you wish it explained?</label><textarea id="missing" rows="3"></textarea>
  <div class="row"><button id="send" class="pri">${navigator.share ? 'Share report' : 'Copy report'}</button></div><p id="msg" role="status"></p>
  <label for="rep">Your report</label><textarea id="rep" rows="11" readonly></textarea>`;
}
function route(first) {
  const h = location.hash;
  if (h === '#main') { main.focus(); return; }
  const m = h.match(/^#\/a\/(\d+)$/), a = m && AMENDMENTS.find(x => x.id === m[1]);
  const cm = h.match(/^#\/compare(?:\/(\w+)\/(\w+))?$/), sm = h.match(/^#\/state\/(\w+)$/);
  const ks = Object.keys(STATES), okc = c => ks.includes(c);
  const st = cm ? (okc(cm[1]) && okc(cm[2]) && cm[1] !== cm[2] ? [cm[1], cm[2]] : [ks[0], ks[1]]) : sm && okc(sm[1]) ? [sm[1]] : null;
  const page = st ? 'states' : a ? 'rights' : h === '#/next' ? 'next' : h === '#/feedback' ? 'feedback' : 'rights';
  main.innerHTML = st ? (st[1] ? compare(...st) : onestate(st[0])) : a ? amendment(a) : page === 'next' ? next() : page === 'feedback' ? feedback() : home();
  document.title = (st ? (st[1] ? `${STATES[st[0]]} and ${STATES[st[1]]}` : STATES[st[0]]) + ' | ' : a ? a.topic + ' | ' : page === 'next' ? 'What’s next | ' : page === 'feedback' ? 'Feedback | ' : '') + 'Civic Lens (beta)';
  document.querySelectorAll('[data-nav]').forEach(x => x.dataset.nav === page ? x.setAttribute('aria-current', a || sm ? 'true' : 'page') : x.removeAttribute('aria-current'));
  if (page === 'feedback') bindFeedback();
  if (a) bindAmendment(a);
  if (st) bindStates();
  if (keep) { const k = $('#' + keep); keep = null; if (k) { k.focus({ preventScroll: true }); return; } }
  const b = $('#install'); if (b) b.onclick = async () => { if (installEvent) { installEvent.prompt(); await installEvent.userChoice; installEvent = null; b.hidden = true; } };
  if (first !== true) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
}
function bindAmendment(a) {
  document.querySelectorAll('[data-quiz]').forEach(b => b.onclick = () => {
    S.quiz[a.id] = b.dataset.quiz === '1'; save();
    document.querySelectorAll('[data-quiz]').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('#qr').innerHTML = quizResult(a);
  });
  $('#flag').onclick = e => { S.flags[a.id] = !S.flags[a.id]; save(); e.target.setAttribute('aria-pressed', S.flags[a.id]); e.target.textContent = S.flags[a.id] ? 'Flagged' : 'Flag this page'; };
}
function bindFeedback() {
  const refresh = () => { save(); $('#rep').value = report(); };
  ['confusing', 'missing'].forEach(k => { const t = $('#' + k); t.value = S[k]; t.oninput = () => { S[k] = t.value; refresh(); }; });
  document.querySelectorAll('[data-clear]').forEach(b => b.onclick = () => { S.clear = b.dataset.clear; refresh(); document.querySelectorAll('[data-clear]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  $('#send').onclick = async () => {
    const text = report(), msg = $('#msg');
    if (navigator.share) { try { await navigator.share({ text }); msg.textContent = 'Thanks for testing.'; return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(text); msg.textContent = 'Copied. Paste it into a message.'; }
    catch (e) { $('#rep').focus(); $('#rep').select(); msg.textContent = 'Couldn’t copy. The report is selected, so you can copy it yourself.'; }
  };
  refresh();
}
addEventListener('hashchange', route);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; const b = $('#install'); if (b) b.hidden = false; });
route(true);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
