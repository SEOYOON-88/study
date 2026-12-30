'use strict';
/* 공통: 저장소, 날짜, 화면 도우미 */
const App = { views: {}, items: new Map(), sample: null, downloads: null, col: null, ready: false, loadFailed: false };

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = p => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => ymd(new Date());
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '');
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parseD(s); d.setDate(d.getDate() + n); return ymd(d); };
const diffDays = s => Math.round((parseD(s) - parseD(today())) / 86400000);
const DOW = ['일', '월', '화', '수', '목', '금', '토'];
const fmtDate = s => isDate(s) ? `${+s.slice(5, 7)}/${+s.slice(8)}(${DOW[parseD(s).getDay()]})` : '날짜 미정';
const dday = s => { if (!isDate(s)) return ''; const n = diffDays(s); return n === 0 ? 'D-DAY' : n > 0 ? 'D-' + n : 'D+' + -n; };
const ddayTag = s => `<span class="dday ${isDate(s) && diffDays(s) >= 0 && diffDays(s) <= 7 ? 'soon' : ''}">${dday(s) || '미정'}</span>`;

const HL = { none: '없음', yellow: '노랑', pink: '분홍', mint: '민트', sky: '하늘', lav: '보라' };
const TC = { ink: '기본', red: '빨강', blue: '파랑', green: '초록', purple: '보라' };
const EV = { exam: '시험', assign: '과제', lecture: '수업', practicum: '실습', important: '중요', personal: '개인' };
const hlc = k => 'hl-' + (HL[k] ? k : 'none');
const tcc = k => 'tc-' + (TC[k] ? k : 'ink');
const marked = (text, it) => `<span class="hl ${hlc(it.hl)} ${tcc(it.color)}">${esc(text)}</span>`;

/* ---------- 저장 ---------- */
const LS = 'nursing-diary-v1';
const all = kind => [...App.items.values()].filter(i => i.kind === kind);
const get = id => App.items.get(id);
const timers = new Map(), chains = new Map(), dirty = new Map(); // dirty: 아직 저장이 끝나지 않은 항목

function setState(t) { $('#saveState').textContent = t; }
function saveLocal() {
  try { localStorage.setItem(LS, JSON.stringify([...App.items.values()])); setState('이 브라우저에 저장됨'); }
  catch { setState('저장 실패: 브라우저 저장공간을 확인하세요'); }
}
function push(id) {
  const prev = chains.get(id) || Promise.resolve();
  const next = prev.then(async () => {
    const it = App.items.get(id), ref = App.col.doc(id);
    if (it) await ref.set(JSON.parse(JSON.stringify(it))); else await ref.delete();
    setState('저장됨');
  }).finally(() => { dirty.set(id, dirty.get(id) - 1); if (dirty.get(id) <= 0) dirty.delete(id); })
    .catch(e => { setState('저장 실패'); toast(e.code === 'quota_exceeded' ? '저장 공간이 가득 찼어요. 오래된 교안을 지워주세요.' : '저장하지 못했어요. 백업을 내보내고 다시 시도해주세요.'); });
  chains.set(id, next);
}
function persist(id) {
  if (!App.col) return saveLocal();
  setState('저장 중…');
  if (timers.has(id)) clearTimeout(timers.get(id)); else dirty.set(id, (dirty.get(id) || 0) + 1);
  timers.set(id, setTimeout(() => { timers.delete(id); push(id); }, 350));
}
function save(item) {
  if (!App.ready) { toast('아직 불러오는 중이에요. 잠시 후 다시 해주세요.'); return item; }
  App.items.set(item.id, item); persist(item.id); return item;
}
function remove(id) { if (!App.ready) return; App.items.delete(id); persist(id); }

async function initStore() {
  let db = null, me = null;
  if (window.claude?.use) {
    try {
      const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]);
      db = d; me = u ? await u.id() : null;
    } catch { /* 아래에서 처리 */ }
  }
  if (db && me) {
    App.col = db.collection('data/users/' + me);
    const slow = setTimeout(() => setState('저장소 연결이 늦어지고 있어요'), 10000);
    App.col.onSnapshot(snap => {
      if (snap.metadata.fromCache && snap.empty) return;
      clearTimeout(slow);
      const next = new Map();
      snap.docs.forEach(d => next.set(d.id, JSON.parse(JSON.stringify(d.data()))));
      // 저장 중인 내 수정(삭제 포함)은 내 화면의 것을 유지
      for (const id of dirty.keys()) { if (App.items.has(id)) next.set(id, App.items.get(id)); else next.delete(id); }
      App.items = next;
      const first = !App.ready; App.ready = true; setState('저장됨 · 나만 보기');
      if (first || !isEditing()) render();
    }, () => { clearTimeout(slow); setState('저장소에 연결하지 못했어요'); App.loadFailed = true; render(); });
  } else {
    try { JSON.parse(localStorage.getItem(LS) || '[]').forEach(i => App.items.set(i.id, i)); } catch { /* 빈 상태 */ }
    App.ready = true; setState('이 브라우저에만 저장');
    render();
  }
}

/* ---------- 화면 ---------- */
function isEditing() {
  const a = document.activeElement;
  return $('#modal').open || App.busy || (a && $('#main').contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName));
}
let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 4000);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); toast('복사했어요'); }
  catch { toast('복사가 막혀 있어요. 글자를 길게 눌러 직접 복사해주세요.'); }
}
function modal(html, onSubmit) {
  const d = $('#modal');
  d.innerHTML = `<form>${html}</form>`;
  const f = $('form', d);
  f.onsubmit = e => { e.preventDefault(); if (onSubmit && onSubmit(new FormData(f), f) === false) return; d.close(); render(); };
  $$('[data-close]', d).forEach(b => b.onclick = () => d.close());
  if (!d.open) d.showModal();
  return f;
}
const buttons = (label = '저장', extra = '') => `<div class="row between"><div class="row">${extra}</div><div class="row"><button type="button" data-close>닫기</button>${label ? `<button class="primary">${label}</button>` : ''}</div></div>`;
function confirmBox(msg, yes) {
  const f = modal(`<p>${esc(msg)}</p>${buttons('', '')}<button type="button" class="danger" data-yes>삭제하기</button>`);
  $('[data-yes]', f).onclick = () => { $('#modal').close(); yes(); render(); };
}
const field = (label, name, value = '', type = 'text', cls = '') => `<label class="field ${cls}">${label}<input name="${name}" type="${type}" value="${esc(value)}"></label>`;
const area = (label, name, value = '') => `<label class="field wide">${label}<textarea name="${name}">${esc(value)}</textarea></label>`;
const select = (label, name, opts, value) => `<label class="field">${label}<select name="${name}">${Object.entries(opts).map(([k, v]) => `<option value="${esc(k)}" ${k === (value ?? '') ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></label>`;
const swatches = it => `<div class="wide"><div class="muted">형광펜</div><div class="swatches">${Object.entries(HL).map(([k, v]) => `<label><input type="radio" name="hl" value="${k}" ${(it.hl || 'none') === k ? 'checked' : ''}><span class="hl ${hlc(k)}">${v}</span></label>`).join('')}</div></div>
<div class="wide"><div class="muted">글자색</div><div class="swatches">${Object.entries(TC).map(([k, v]) => `<label><input type="radio" name="color" value="${k}" ${(it.color || 'ink') === k ? 'checked' : ''}><span class="${tcc(k)}">${v}</span></label>`).join('')}</div></div>`;

/* 학기 */
const settings = () => get('settings') || { id: 'settings', kind: 'settings', term: '', kukDate: '' };
const courses = () => { const t = settings().term; return all('course').filter(c => !t || c.term === t).sort((a, b) => a.name.localeCompare(b.name, 'ko')); };
const courseName = id => get(id)?.name || '';
const courseOpts = () => Object.fromEntries([['', '과목 없음'], ...courses().map(c => [c.id, c.name])]);
const inTerm = i => !i.courseId || !settings().term || get(i.courseId)?.term === settings().term;

const TABS = { today: '오늘', calendar: '달력', timetable: '시간표', courses: '과목', tasks: '과제', profs: '교수님', review: '복습', nursing: '실습·국시', more: '앱·백업' };
function route() { const [tab, arg] = location.hash.slice(1).split('.'); return { tab: TABS[tab] || tab === 'course' ? tab : 'today', arg }; }
function go(h) { if (location.hash === '#' + h) render(); else location.hash = h; }
function render() {
  const { tab, arg } = route();
  $('#tabs').innerHTML = Object.entries(TABS).map(([k, v]) => `<a href="#${k}" ${k === (tab === 'course' ? 'courses' : tab) ? 'aria-current="page"' : ''}>${v}</a>`).join('');
  const cur = $('#tabs [aria-current]'), nav = $('#tabs');
  if (cur) nav.scrollLeft = cur.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2;
  const terms = [...new Set(all('course').map(c => c.term).filter(Boolean))].sort();
  $('#term').innerHTML = `<option value="">전체 학기</option>` + terms.map(t => `<option ${t === settings().term ? 'selected' : ''}>${esc(t)}</option>`).join('');
  const main = $('#main');
  if (App.loadFailed) { main.innerHTML = '<p class="empty">저장된 기록을 불러오지 못했어요. 잠시 후 페이지를 다시 열어주세요.</p>'; return; }
  if (!App.ready) return;
  main.innerHTML = '';
  App.views[tab](main, arg);
}
/* data-act 버튼 연결 */
function bind(el, acts) { $$('[data-act]', el).forEach(b => b.onclick = e => { e.stopPropagation(); acts[b.dataset.act]?.(b.dataset.id, b); }); }

/* 설치한 앱의 아이콘 */
function appIcon() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#23706a'; x.beginPath(); x.roundRect(20, 20, 216, 216, 48); x.fill();
  x.fillStyle = '#ffe66b'; x.fillRect(52, 148, 152, 30);
  x.fillStyle = '#fff'; x.font = 'bold 120px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('간', 128, 122);
  return c.toDataURL('image/png');
}
App.start = async () => {
  addEventListener('hashchange', render);
  $('#term').onchange = e => { save({ ...settings(), term: e.target.value }); render(); };
  if (window.claude?.use) {
    claude.use('sample').then(s => { App.sample = s; if (App.ready && !isEditing()) render(); }).catch(() => {});
    claude.use('desktop').then(d => { App.desktop = d; d?.app?.dock.setIcon(appIcon()).catch(() => {}); if (App.ready && route().tab === 'more' && !isEditing()) render(); }).catch(() => {});
    claude.use('downloads').then(d => { App.downloads = d; }).catch(() => {});
  }
  await initStore();
};
