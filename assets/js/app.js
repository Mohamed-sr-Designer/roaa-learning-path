/* ============================================================
   Graphico Studio — Learning Path (Roaa Mohamed)
   ============================================================ */

const STORE_KEY = 'graphico-roaa-progress-v1';

let progress = load();
function load() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) {}
}

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const COURSE_INDEX = (() => {
  const m = {};
  [CORE_MISSIONS, Object.values(TRACK_MISSIONS).flat(), LADDER_MISSIONS, DESIGN_MISSIONS,
   STAGE2_MISSIONS, STAGE3_MISSIONS, TL_MISSIONS, THINKING_MISSIONS, BONUS_MISSIONS, RD_MISSIONS]
    .forEach(list => list.forEach(x => m[x.id] = x));
  /* the Arabic option: Egyptian and Arab creators, per course */
  Object.entries(AR_OPTIONS).forEach(([id, vs]) => { if (m[id]) m[id].ar = vs; });
  return m;
})();

/* video language: 'en' (original) or 'ar' (Arabic option), one choice for the whole path */
const LANG_KEY = 'graphico-roaa-lang-v1';
let lang = (() => { try { return localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en'; } catch (e) { return 'en'; } })();
function setLang(l) {
  lang = l === 'ar' ? 'ar' : 'en';
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  const p = $('#path'); if (p) p.dataset.lang = lang;
  $$('[data-setlang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setlang === lang)));
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-setlang]');
  if (!b) return;
  setLang(b.dataset.setlang);
  if (b.closest('.course')) toast(lang === 'ar' ? 'الفيديوهات بالعربي' : 'Videos in English', 'for every course');
});

const ME = HEROES[0];
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-');

/* ---------- videos ---------- */
function youtubeId(url) {
  const m = String(url || '').match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return m ? m[1] : null;
}
function videosFor(c) {
  if (c.videos && c.videos.length) return c.videos;
  const id = youtubeId(c.url);
  return id ? [{ id, title: c.title, by: '' }] : [];
}
function videoCard(v) {
  return `
    <a class="vid" href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener"
       aria-label="Watch: ${esc(v.title)}">
      <span class="vid__img">
        <img src="https://img.youtube.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy"
             onerror="this.closest('.vid').remove()">
        <span class="vid__play" aria-hidden="true">▶</span>
      </span>
      <span class="vid__title" dir="auto">${esc(v.title)}</span>
      ${v.by ? `<span class="vid__by">${esc(v.by)}</span>` : ''}
    </a>`;
}
const isArabic = v => /[؀-ۿ]/.test(v.title + v.by);
function videosHTML(c) {
  const vs = videosFor(c);
  const ar = c.ar || [];
  if (!vs.length && !ar.length) return '';
  const grid = list => `<div class="vids__grid">${list.map(videoCard).join('')}</div>`;
  /* a course that is already in Arabic (Badr Diab) has one list, no switch */
  if (!ar.length) {
    const already = vs.every(isArabic) || /Badr Diab/.test(c.source);
    return `<div class="vids"><div class="sub-label">Watch · ${vs.length} video${vs.length === 1 ? '' : 's'}${already ? ' · <span class="ar-tag" lang="ar">بالعربي</span>' : ''}</div>${grid(vs)}</div>`;
  }
  return `
    <div class="vids">
      <div class="vids__top">
        <div class="sub-label">Watch</div>
        <div class="langsw" role="group" aria-label="Video language">
          <button type="button" data-setlang="en" aria-pressed="${lang === 'en'}">English · ${vs.length}</button>
          <button type="button" data-setlang="ar" aria-pressed="${lang === 'ar'}" lang="ar">بالعربي · ${ar.length}</button>
        </div>
      </div>
      <div class="vids__panel vids__panel--en">${grid(vs)}</div>
      <div class="vids__panel vids__panel--ar">
        <p class="ar-note" lang="ar" dir="rtl">أوبشن تاني بالعربي: نفس الموضوع من مصممين مصريين وعرب.</p>
        ${grid(ar)}
      </div>
    </div>`;
}

/* ============================================================
   STRUCTURE
   ============================================================ */
const isDone = cid => !!progress[cid];
const hrs = c => c.hours || 0;
const WEEKS = Math.round(PROGRAM.days / 7);

/* Stages in order; months follow the hours; each stage opens the next. */
function stages() {
  const MONTHS = 4;
  const seen = new Set();
  const raw = ME.path.map(def => ({
    def,
    courses: def.courses.map(id => COURSE_INDEX[id]).filter(Boolean).map(c => {
      const vs = videosFor(c).filter(v => !seen.has(v.id));
      vs.forEach(v => seen.add(v.id));
      return { ...c, videos: vs };
    })
  })).filter(r => r.courses.length);

  const total = raw.reduce((s, r) => s + r.courses.reduce((t, c) => t + hrs(c), 0), 0) || 1;
  let acc = 0;
  raw.forEach(r => {
    const h = r.courses.reduce((t, c) => t + hrs(c), 0);
    r.month = Math.min(MONTHS, Math.floor((acc + h / 2) / total * MONTHS) + 1);
    acc += h;
  });

  let unlocked = true;
  return raw.map((r, i, all) => {
    const done = r.courses.filter(c => isDone(c.id)).length;
    const complete = done === r.courses.length;
    const row = {
      label: r.def.name, tagline: r.def.tagline, level: r.def.level, month: r.month,
      courses: r.courses, done, total: r.courses.length, complete,
      hours: r.courses.reduce((t, c) => t + hrs(c), 0),
      locked: !unlocked, index: i, count: all.length
    };
    if (!complete) unlocked = false;
    return row;
  });
}

function stats() {
  const rows = stages();
  const done = rows.reduce((s, r) => s + r.done, 0);
  const total = rows.reduce((s, r) => s + r.total, 0);
  const hours = rows.reduce((s, r) => s + r.hours, 0);
  const doneH = rows.reduce((s, r) => s + r.courses.filter(c => isDone(c.id)).reduce((t, c) => t + hrs(c), 0), 0);
  return { done, total, hours, doneH, pct: total ? Math.round(done / total * 100) : 0, rows };
}

function toast(msg, sub) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span>${esc(msg)}</span>${sub ? `<b>${esc(sub)}</b>` : ''}`;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('is-out'); setTimeout(() => el.remove(), 240); }, 2200);
}

/* ============================================================
   COURSE ROW
   ============================================================ */
function courseHTML(c) {
  const done = isDone(c.id);
  return `
    <div class="course ${done ? 'is-done' : ''}" data-cid="${c.id}">
      <div class="course__head">
        <button class="tick" role="checkbox" aria-checked="${done}"
                aria-label="Mark ${esc(c.title)} complete">✓</button>
        <span class="course__code">${esc(c.code)}</span>
        <span class="course__title">${esc(c.title)}</span>
        <span class="course__meta">${c.hours ? c.hours + ' h' : esc(c.duration)}</span>
        <button class="course__more">Details <span aria-hidden="true">›</span></button>
      </div>
      <div class="course__body">
        ${videosHTML(c)}
        <div class="crow"><div class="sub-label">Purpose</div><p>${esc(c.objective)}</p></div>
        <div class="crow"><div class="sub-label">What you hand in</div><p>${esc(c.deliverable)}</p></div>
        <div class="crow"><div class="sub-label">Complete when</div>
          <ul class="checklist">${c.criteria.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>
        <div class="cfoot">
          ${c.url ? `<a class="link-btn" href="${esc(c.url)}" target="_blank" rel="noopener">Open material ↗</a>` : ''}
          <span class="cfoot__src">Source: ${esc(c.source)}</span>
        </div>
      </div>
    </div>`;
}

function wireCourses(root) {
  $$('.course', root).forEach(el => {
    const cid = el.dataset.cid;
    const toggleOpen = () => el.classList.toggle('is-open');
    $('.course__more', el).addEventListener('click', toggleOpen);
    $('.course__title', el).addEventListener('click', toggleOpen);

    const tick = $('.tick', el);
    tick.addEventListener('click', () => {
      const before = stages();
      const now = !progress[cid];
      if (now) progress[cid] = true; else delete progress[cid];
      save();
      const after = stages();
      el.classList.toggle('is-done', now);
      tick.setAttribute('aria-checked', String(now));
      if (now) {
        const s = stats();
        toast('Course complete', `${s.done} of ${s.total}`);
        const opened = after.findIndex((r, i) => before[i] && before[i].locked && !r.locked);
        if (opened > -1) setTimeout(() => toast('Stage unlocked', after[opened].label), 700);
        if (s.pct === 100) setTimeout(() => toast('Path complete', 'Mid-level reached'), 1300);
      }
      refresh();
    });
  });
}

/* ============================================================
   THE PATH — month-grouped timeline
   ============================================================ */
let openStage = null;

function pathHTML() {
  const rows = stages();
  let html = '';
  let lastMonth = 0;

  rows.forEach(r => {
    if (r.month !== lastMonth) {
      lastMonth = r.month;
      const inMonth = rows.filter(x => x.month === lastMonth);
      const covers = [...new Set(inMonth.map(x => x.label.split(':')[0]))];
      const mh = inMonth.reduce((s, x) => s + x.hours, 0);
      html += `
        <div class="phase-head">
          <span class="phase-head__n">${String(lastMonth).padStart(2, '0')}</span>
          <span class="phase-head__name">Month ${lastMonth}</span>
          <span class="phase-head__sub">${esc(covers.join(' · '))}</span>
          <span class="phase-head__hrs">${mh} hours</span>
        </div>`;
    }

    const state = r.complete ? 'is-done' : (r.locked ? 'is-locked' : 'is-current');
    const status = r.complete
      ? '<span class="pill pill--done">Complete</span>'
      : r.locked ? '<span class="pill pill--locked">Locked</span>' : '<span class="pill pill--now">In progress</span>';
    const prev = rows[r.index - 1];

    html += `
      <div class="stage ${state} ${openStage === r.index ? 'is-open' : ''}" data-i="${r.index}">
        <button class="stage__head" aria-expanded="${openStage === r.index}">
          <span class="stage__num">${r.complete ? '✓' : String(r.index + 1).padStart(2, '0')}</span>
          <span class="stage__text">
            <span class="stage__name">${esc(r.label)}<span class="lvl lvl--${slug(r.level)}">${esc(r.level)}</span></span>
            <span class="stage__tag">${esc(r.tagline)}</span>
          </span>
          <span class="stage__side">
            <span class="stage__count">${r.hours} h · ${r.done}/${r.total}</span>
            ${status}
            <span class="stage__caret" aria-hidden="true">›</span>
          </span>
        </button>
        <div class="stage__body">
          ${r.locked
            ? `<p class="locked-note">Finish <b>${esc(prev.label)}</b> first — ${prev.total - prev.done} course${prev.total - prev.done === 1 ? '' : 's'} to go. Each stage opens the next.</p>`
            : r.courses.map(courseHTML).join('')}
        </div>
      </div>`;
  });
  return html;
}

function wirePath() {
  $$('#path .stage').forEach(el => {
    const i = +el.dataset.i;
    $('.stage__head', el).addEventListener('click', () => {
      const rows = stages();
      if (rows[i].locked) { toast(`Finish ${rows[i - 1].label} first`); return; }
      const nowOpen = !el.classList.contains('is-open');
      $$('#path .stage').forEach(x => x.classList.remove('is-open'));
      $$('#path .stage__head').forEach(x => x.setAttribute('aria-expanded', 'false'));
      if (nowOpen) {
        el.classList.add('is-open');
        $('.stage__head', el).setAttribute('aria-expanded', 'true');
        openStage = i;
      } else openStage = null;
    });
    if (!stages()[i].locked) wireCourses(el);
  });
}

/* ============================================================
   NEXT COURSE
   ============================================================ */
function nextUp() {
  const r = stages().find(x => !x.complete);
  if (!r) return null;
  const c = r.courses.find(x => !isDone(x.id));
  return c ? { row: r, course: c } : null;
}
function nextUpHTML() {
  const n = nextUp();
  if (!n) return `<div class="nextup nextup--done"><div class="nextup__body"><div class="nextup__label">Path complete</div><div class="nextup__title">Every course finished. Mid-level reached.</div></div></div>`;
  return `
    <div class="nextup">
      <div class="nextup__body">
        <div class="nextup__label">Next course</div>
        <div class="nextup__title">${esc(n.course.title)}</div>
        <p class="nextup__meta">${esc(n.row.label)} · stage ${n.row.index + 1} of ${n.row.count} · ${n.course.hours} h</p>
      </div>
      <button class="btn nextup__go" data-stage="${n.row.index}" data-cid="${n.course.id}">Open</button>
    </div>`;
}
function wireNextUp() {
  const b = $('.nextup__go');
  if (!b) return;
  b.addEventListener('click', () => {
    const i = +b.dataset.stage, cid = b.dataset.cid;
    openStage = i;
    const stage = $(`#path .stage[data-i="${i}"]`);
    $$('#path .stage').forEach(x => x.classList.remove('is-open'));
    if (!stage) return;
    stage.classList.add('is-open');
    $('.stage__head', stage).setAttribute('aria-expanded', 'true');
    const course = $(`.course[data-cid="${cid}"]`, stage);
    if (course) {
      course.classList.add('is-open', 'is-flash');
      course.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => course.classList.remove('is-flash'), 1300);
    } else stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function refresh() {
  const s = stats();
  const f = $('#p-fill'); if (f) f.style.width = s.pct + '%';
  const l = $('#p-label'); if (l) l.innerHTML = `<b>${s.done}</b> of ${s.total} courses · ${s.doneH} of ${s.hours} hours`;
  const pc = $('#p-pct'); if (pc) pc.textContent = s.pct + '%';
  const nu = $('#nextup-host'); if (nu) { nu.innerHTML = nextUpHTML(); wireNextUp(); }
  const host = $('#path'); if (host) { host.innerHTML = pathHTML(); wirePath(); }
  updateHUD();
}

/* ============================================================
   PATH PAGE
   ============================================================ */
function renderPath() {
  const s = stats();
  const rows = s.rows;
  const cur = rows.findIndex(r => !r.complete);
  openStage = cur === -1 ? null : cur;

  $('#me-stats').innerHTML = `
    <div class="stat"><div class="stat__v">${rows.length}</div><div class="stat__l">Stages</div></div>
    <div class="stat"><div class="stat__v">${s.total}</div><div class="stat__l">Free courses</div></div>
    <div class="stat"><div class="stat__v">${s.hours}<small>h</small></div><div class="stat__l">About ${Math.round(s.hours / WEEKS)} hours a week</div></div>
    <div class="stat"><div class="stat__v">4<small>mo</small></div><div class="stat__l">${esc(ME.rank)} → ${esc(ME.target)}</div></div>`;

  $('#me-skills').innerHTML = ME.skills.map((k, i) => `
    <div class="skill">
      <span class="skill__n">${String(i + 1).padStart(2, '0')}</span>
      <h3 class="skill__name">${esc(k.name)}</h3>
      <p class="skill__ar" lang="ar" dir="rtl">${esc(k.ar)}</p>
      <p class="skill__goal">${esc(k.goal)}</p>
    </div>`).join('');

  $('#me-prog').innerHTML = `
    <div class="prog__top">
      <span id="p-label"><b>${s.done}</b> of ${s.total} courses · ${s.doneH} of ${s.hours} hours</span>
      <span id="p-pct">${s.pct}%</span>
    </div>
    <div class="prog__track"><div class="prog__fill" id="p-fill" style="width:${s.pct}%"></div></div>
    <div id="nextup-host">${nextUpHTML()}</div>`;

  $('#path-count').textContent = rows.length;
  $('#path').innerHTML = pathHTML();
  setLang(lang);
  wirePath();
  wireNextUp();
}

function updateHUD() {
  const s = stats();
  const el = $('#hud');
  if (el) el.innerHTML = `Roaa <b>${s.pct}%</b> · ${s.done}/${s.total}`;
}

/* ============================================================
   ROUTER
   ============================================================ */
const VIEWS = ['path', 'library'];

function route() {
  const name = location.hash.replace('#', '').split('/')[0] || 'path';
  const view = VIEWS.includes(name) ? name : 'path';
  $$('.view').forEach(v => v.classList.remove('is-active'));
  $('#view-' + view).classList.add('is-active');
  $$('.nav button').forEach(b => b.classList.toggle('is-on', b.dataset.go === view));
  if (view === 'path') renderPath();
  if (view === 'library') renderLibrary();
  window.scrollTo(0, 0);
  updateHUD();
}

function init() {
  $('#year').textContent = new Date().getFullYear();
  $$('.nav button').forEach(b => b.addEventListener('click', () => location.hash = '#' + b.dataset.go));
  $('#reset').addEventListener('click', () => {
    if (!confirm('Reset all of Roaa’s progress?')) return;
    progress = {}; save(); openStage = null; renderPath(); updateHUD(); toast('Progress reset');
  });
  window.addEventListener('hashchange', route);
  route();
  const loader = $('#loader');
  if (loader) setTimeout(() => { loader.classList.add('is-gone'); setTimeout(() => loader.remove(), 420); }, 520);
}

document.addEventListener('DOMContentLoaded', init);
