'use strict';
/* 오늘 · 달력 · 시간표 · 과제 · 백업 */

/* 달력에 보이는 모든 것: 직접 일정 + 과제 마감 + 주차별 수업 */
function calItems(withLecture) {
  const list = all('event').filter(inTerm).map(e => ({ ...e, ref: 'event' }));
  all('task').filter(inTerm).forEach(t => { if (isDate(t.due)) list.push({ id: t.id, ref: 'task', date: t.due, type: 'assign', title: (t.done ? '✓ ' : '') + t.title + ' 마감', courseId: t.courseId, hl: t.hl, color: t.color }); });
  if (withLecture) courses().forEach(c => (c.weeks || []).forEach(w => { if (isDate(w.date)) list.push({ id: c.id, ref: 'course', date: w.date, type: 'lecture', title: `${c.name} ${w.week}주 ${w.topic}`, courseId: c.id, hl: 'none', color: 'ink' }); }));
  return list.sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
}
const eventLine = e => `<li>${ddayTag(e.date)}<div class="grow"><button class="link" data-act="open" data-id="${esc(e.id)}" data-ref="${e.ref}">${marked(e.title, e)}</button><div class="muted">${fmtDate(e.date)} ${esc(e.time || '')} · ${esc(EV[e.type] || '')}${e.courseId ? ' · ' + esc(courseName(e.courseId)) : ''}${e.memo ? ' · ' + esc(e.memo) : ''}</div></div></li>`;
const openActs = { open: (id, b) => { const r = b.dataset.ref; if (r === 'task') taskForm(id); else if (r === 'course') go('course.' + id); else eventForm(id); } };

function eventForm(id, date) {
  const e = id ? { ...get(id) } : { id: uid('event'), kind: 'event', date: date || today(), type: 'important', hl: 'none', color: 'ink' };
  const f = modal(`<h2>${id ? '일정 수정' : '새 일정'}</h2><div class="form">
    ${field('제목', 'title', e.title, 'text', 'wide')}${field('날짜', 'date', e.date, 'date')}${field('시간', 'time', e.time, 'time')}
    ${select('종류', 'type', EV, e.type)}${select('과목', 'courseId', courseOpts(), e.courseId)}
    ${area('메모 (시험 범위, 준비물 등)', 'memo', e.memo)}${swatches(e)}</div>
    ${buttons('저장', id ? '<button type="button" class="danger" data-del>삭제</button>' : '')}`, fd => {
    const v = Object.fromEntries(fd);
    if (!v.title.trim() || !isDate(v.date)) { toast('제목과 날짜를 입력해주세요'); return false; }
    save({ ...e, ...v, title: v.title.trim() });
  });
  if (id) $('[data-del]', f).onclick = () => confirmBox('이 일정을 삭제할까요?', () => remove(id));
}

/* ---------- 오늘 ---------- */
App.views.today = el => {
  const t = today(), items = calItems(false);
  const soon = items.filter(e => e.date >= t && diffDays(e.date) <= 14 && !(e.ref === 'task' && get(e.id).done));
  const late = all('task').filter(x => inTerm(x) && !x.done && isDate(x.due) && x.due < t);
  const dow = new Date().getDay();
  const classes = courses().flatMap(c => (c.times || []).filter(s => +s.day === dow).map(s => ({ ...s, c }))).sort((a, b) => a.start.localeCompare(b.start));
  const checks = all('task').filter(x => inTerm(x) && !x.done).flatMap(x => (x.checks || []).filter(k => !k.done && isDate(k.date) && diffDays(k.date) <= 7).map(k => ({ ...k, task: x }))).sort((a, b) => a.date.localeCompare(b.date));
  const due = dueCards().length, k = settings().kukDate;
  const empty = !all('course').length && !all('event').length && !all('task').length;
  el.innerHTML = `
  <div class="row between"><h2>${fmtDate(t)}의 다이어리</h2><div class="row">
    <button class="primary" data-act="syl">강의계획서 올리기</button><button data-act="ev">일정 쓰기</button></div></div>
  ${empty ? `<div class="empty">아직 비어 있어요. <b>강의계획서 올리기</b>를 누르면 시간표, 시험·과제 일정, 루브릭, 교수님 연락처가 한 번에 정리됩니다.<div class="row"><button data-act="demo">예시 데이터로 둘러보기</button></div></div>` : ''}
  ${all('course').some(c => c.demo) ? '<div class="row"><span class="chip">예시 데이터가 들어 있어요</span><button class="small danger" data-act="undemo">예시 지우기</button></div>' : ''}
  <div class="grid">
    <section class="card"><h3>오늘 수업</h3>${classes.length ? `<ul class="list">${classes.map(s => `<li><span class="dday">${esc(s.start)}</span><div class="grow"><button class="link" data-act="course" data-id="${s.c.id}">${esc(s.c.name)}</button><div class="muted">${esc(s.room || '')}</div></div></li>`).join('')}</ul>` : '<p class="muted">등록된 수업이 없어요.</p>'}</section>
    <section class="card"><h3>2주 안의 일정</h3>${soon.length ? `<ul class="list">${soon.slice(0, 10).map(eventLine).join('')}</ul>` : '<p class="muted">다가오는 일정이 없어요.</p>'}</section>
    <section class="card"><h3>이번 주 체크포인트</h3>${checks.length || late.length ? `<ul class="list">${late.map(x => `<li>${ddayTag(x.due)}<div class="grow"><button class="link tc-red" data-act="task" data-id="${x.id}">마감 지남: ${esc(x.title)}</button></div></li>`).join('')}${checks.map(c => `<li>${ddayTag(c.date)}<div class="grow"><button class="link" data-act="task" data-id="${c.task.id}">${esc(c.text)}</button><div class="muted">${esc(c.task.title)}</div></div></li>`).join('')}</ul>` : '<p class="muted">남은 체크포인트가 없어요.</p>'}</section>
    <section class="card"><h3>복습과 국시</h3><p>오늘 다시 볼 카드 <b>${due}장</b></p><button data-act="review">복습하러 가기</button><p>${isDate(k) ? `국가고시까지 <b>${dday(k)}</b>` : '<span class="muted">국시 날짜는 실습·국시 탭에서 정할 수 있어요.</span>'}</p></section>
  </div>`;
  bind(el, { ...openActs, syl: () => syllabusFlow(), ev: () => eventForm(), demo: addDemo, undemo: removeDemo, review: () => go('review'), course: id => go('course.' + id), task: id => taskForm(id) });
};

function addDemo() {
  const t = today(), id = uid('course'), dow = new Date().getDay() || 1;
  save({ id, kind: 'course', demo: true, name: '성인간호학 I (예시)', term: '', credits: '3', prof: { name: '김예시', email: 'professor@example.ac.kr', phone: '000-0000-0000', office: '간호관 000호', hours: '화 14–16시' }, times: [{ day: dow, start: '10:00', end: '12:00', room: '간호관 201' }], grading: [{ item: '중간', weight: 35 }, { item: '기말', weight: 40 }, { item: '과제', weight: 15 }, { item: '출석', weight: 10 }], rubrics: [{ title: '사례보고서', criteria: [{ name: '간호사정', points: '10', desc: '주관적·객관적 자료를 빠짐없이 구분' }, { name: '간호진단', points: '10', desc: '우선순위와 근거 제시' }] }], weeks: [{ week: 1, date: t, topic: '수분·전해질 균형' }] });
  save({ id: uid('event'), kind: 'event', demo: true, courseId: id, title: '중간고사 (예시)', date: addDays(t, 10), type: 'exam', hl: 'pink', color: 'red', memo: '1–7주' });
  save({ id: uid('task'), kind: 'task', demo: true, courseId: id, title: '간호과정 사례보고서 (예시)', due: addDays(t, 6), desc: '대상자 1명 간호과정 적용', hl: 'yellow', color: 'ink', checks: [{ text: '사례 정하기', date: addDays(t, 1), done: false }, { text: '간호진단 초안', date: addDays(t, 3), done: false }] });
  render();
}
function removeDemo() { [...App.items.values()].filter(i => i.demo).forEach(i => remove(i.id)); render(); }

/* ---------- 달력 ---------- */
const cal = { month: today().slice(0, 7), sel: today(), lecture: false };
App.views.calendar = el => {
  const first = parseD(cal.month + '-01'), start = addDays(ymd(first), -first.getDay());
  const weeks = Math.ceil((first.getDay() + new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()) / 7);
  const by = {}; calItems(cal.lecture).forEach(e => (by[e.date] ||= []).push(e));
  let cells = DOW.map(d => `<div class="dow">${d}</div>`).join('');
  for (let i = 0; i < weeks * 7; i++) {
    const d = addDays(start, i), list = by[d] || [];
    cells += `<div class="day ${d.slice(0, 7) !== cal.month ? 'out' : ''} ${d === today() ? 'today' : ''} ${d === cal.sel ? 'sel' : ''}" data-act="pick" data-id="${d}"><button class="num" data-act="pick" data-id="${d}" aria-label="${fmtDate(d)} 일정 ${list.length}개">${+d.slice(8)}</button>${list.slice(0, 3).map(e => `<div class="ev">${marked(e.title, e)}</div>`).join('')}${list.length > 3 ? `<div class="muted">+${list.length - 3}</div>` : ''}</div>`;
  }
  const sel = by[cal.sel] || [];
  el.innerHTML = `<div class="row between"><div class="row"><button data-act="prev" aria-label="이전 달">‹</button><h2>${first.getFullYear()}년 ${first.getMonth() + 1}월</h2><button data-act="next" aria-label="다음 달">›</button><button data-act="now">오늘</button></div>
    <label class="row"><input type="checkbox" id="lec" ${cal.lecture ? 'checked' : ''}> 주차별 수업 주제 보기</label></div>
    <div class="cal">${cells}</div>
    <section><div class="row between"><h3>${fmtDate(cal.sel)}</h3><button class="primary" data-act="add">이 날짜에 쓰기</button></div>
    ${sel.length ? `<ul class="list">${sel.map(eventLine).join('')}</ul>` : '<p class="muted">적어둔 일정이 없어요.</p>'}</section>`;
  const move = n => { const d = parseD(cal.month + '-01'); d.setMonth(d.getMonth() + n); cal.month = ymd(d).slice(0, 7); render(); };
  $('#lec', el).onchange = e => { cal.lecture = e.target.checked; e.target.blur(); render(); };
  bind(el, { ...openActs, prev: () => move(-1), next: () => move(1), now: () => { cal.sel = today(); cal.month = today().slice(0, 7); render(); }, pick: d => { cal.sel = d; cal.month = d.slice(0, 7); render(); }, add: () => eventForm(null, cal.sel) });
};

/* ---------- 시간표 ---------- */
const mins = s => { const m = /^(\d{1,2}):(\d{2})/.exec(s || ''); return m ? +m[1] * 60 + +m[2] : null; };
App.views.timetable = el => {
  const marks = ['yellow', 'mint', 'sky', 'pink', 'lav'];
  const slots = courses().flatMap((c, i) => (c.times || []).map(s => ({ ...s, c, mark: marks[i % 5], a: mins(s.start), b: mins(s.end) }))).filter(s => s.a != null && s.b > s.a);
  if (!slots.length) { el.innerHTML = '<h2>시간표</h2><p class="empty">강의계획서를 올리거나 과목에 수업 시간을 입력하면 여기에 자동으로 채워집니다.</p>'; return; }
  const days = [1, 2, 3, 4, 5, ...[6, 0].filter(d => slots.some(s => +s.day === d))];
  const from = Math.min(9, ...slots.map(s => Math.floor(s.a / 60))), to = Math.max(18, ...slots.map(s => Math.ceil(s.b / 60)));
  const y = m => (m - from * 60) * 0.8;
  const clash = slots.filter((s, i) => slots.some((o, j) => j > i && +o.day === +s.day && s.a < o.b && o.a < s.b));
  el.innerHTML = `<h2>시간표</h2>${clash.length ? `<p class="tc-red">겹치는 수업이 있어요: ${clash.map(s => esc(s.c.name)).join(', ')}</p>` : ''}
  <div class="scroll"><div class="tt" style="--days:${days.length};--tth:${(to - from) * 48}px"><div class="h"></div>${days.map(d => `<div class="h">${DOW[d]}</div>`).join('')}
  <div class="times">${Array.from({ length: to - from }, (_, i) => `<div>${from + i}시</div>`).join('')}</div>
  ${days.map(d => `<div class="col">${slots.filter(s => +s.day === d).map(s => `<button class="block ${hlc(s.mark)}" style="top:${y(s.a)}px;height:${y(s.b) - y(s.a)}px" data-act="course" data-id="${s.c.id}"><b>${esc(s.c.name)}</b><br>${esc(s.start)}–${esc(s.end)}<br>${esc(s.room || '')}</button>`).join('')}</div>`).join('')}</div></div>`;
  bind(el, { course: id => go('course.' + id) });
};

/* ---------- 과제 ---------- */
const checkText = list => (list || []).map(c => `${c.done ? '[x] ' : ''}${isDate(c.date) ? c.date + ' ' : ''}${c.text}`).join('\n');
const parseChecks = s => s.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
  const done = /^\[x\]\s*/i.test(l); l = l.replace(/^\[x\]\s*/i, '');
  const m = /^(\d{4}-\d{2}-\d{2})\s+(.*)$/.exec(l);
  return { done, date: m ? m[1] : '', text: m ? m[2] : l };
});
function taskForm(id, courseId) {
  const t = id ? { ...get(id) } : { id: uid('task'), kind: 'task', courseId, hl: 'none', color: 'ink', checks: [] };
  const rubric = (get(t.courseId)?.rubrics || []).map(r => r.title);
  const f = modal(`<h2>${id ? '과제 수정' : '새 과제'}</h2><div class="form">
    ${field('과제명', 'title', t.title, 'text', 'wide')}${select('과목', 'courseId', courseOpts(), t.courseId)}
    ${field('시작일', 'start', t.start, 'date')}${field('마감일', 'due', t.due, 'date')}
    ${area('과제 내용', 'desc', t.desc)}
    ${area('체크포인트 (한 줄에 하나, 앞에 2027-03-10 처럼 날짜를 쓸 수 있어요)', 'checks', checkText(t.checks))}
    ${area('메모', 'memo', t.memo)}${swatches(t)}</div>
    ${rubric.length ? `<p class="muted">이 과목의 루브릭: ${rubric.map(esc).join(', ')} (과목 페이지에서 확인)</p>` : ''}
    ${buttons('저장', id ? '<button type="button" class="danger" data-del>삭제</button>' : '')}`, fd => {
    const v = Object.fromEntries(fd);
    if (!v.title.trim()) { toast('과제명을 입력해주세요'); return false; }
    save({ ...t, ...v, title: v.title.trim(), checks: parseChecks(v.checks) });
  });
  if (id) $('[data-del]', f).onclick = () => confirmBox('이 과제를 삭제할까요?', () => remove(id));
}
function taskCards(list) {
  return `<div class="grid">${list.map(t => {
    const n = (t.checks || []).length, d = (t.checks || []).filter(c => c.done).length;
    return `<div class="card"><div class="row between">${ddayTag(t.due)}<span class="chip">${esc(courseName(t.courseId) || '과목 없음')}</span></div>
    <button class="link" data-act="task" data-id="${t.id}"><b>${marked(t.title, t)}</b></button>
    <div class="muted">${isDate(t.start) ? fmtDate(t.start) + ' ~ ' : '마감 '}${fmtDate(t.due)}</div>${t.desc ? `<div>${esc(t.desc)}</div>` : ''}
    ${n ? `<progress max="${n}" value="${d}" aria-label="진행률"></progress><div>${t.checks.map((c, i) => `<label class="row"><input type="checkbox" data-check="${t.id}" data-i="${i}" ${c.done ? 'checked' : ''}><span>${esc(c.text)} <span class="muted">${isDate(c.date) ? fmtDate(c.date) : ''}</span></span></label>`).join('')}</div>` : ''}
    ${t.memo ? `<div class="muted">메모: ${esc(t.memo)}</div>` : ''}
    <label class="row"><input type="checkbox" data-done="${t.id}" ${t.done ? 'checked' : ''}> 제출 완료</label></div>`;
  }).join('')}</div>`;
}
function bindTasks(el) {
  $$('[data-check]', el).forEach(c => c.onchange = () => { const t = structuredClone(get(c.dataset.check)); t.checks[+c.dataset.i].done = c.checked; save(t); c.blur(); render(); });
  $$('[data-done]', el).forEach(c => c.onchange = () => { save({ ...get(c.dataset.done), done: c.checked }); c.blur(); render(); });
}
App.views.tasks = el => {
  const list = all('task').filter(inTerm).sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999'));
  const open = list.filter(t => !t.done), done = list.filter(t => t.done);
  el.innerHTML = `<div class="row between"><h2>과제 ${open.length}개 남음</h2><button class="primary" data-act="add">과제 추가</button></div>
  ${open.length ? taskCards(open) : '<p class="empty">남은 과제가 없어요. 강의계획서를 올리면 과제 일정이 자동으로 들어옵니다.</p>'}
  ${done.length ? `<details><summary>제출한 과제 ${done.length}개</summary>${taskCards(done)}</details>` : ''}`;
  bind(el, { add: () => taskForm(), task: id => taskForm(id) });
  bindTasks(el);
};

/* ---------- 백업 ---------- */
App.views.more = el => {
  el.innerHTML = `<section class="prose"><h2>앱처럼 쓰기</h2>
  <p><b>아이폰</b>: Safari에서 이 페이지 주소를 열고 로그인한 뒤, 공유 버튼 → ‘홈 화면에 추가’.<br><b>갤럭시·안드로이드</b>: Chrome에서 열고 로그인한 뒤, ⋮ 메뉴 → ‘홈 화면에 추가’.</p>
  <p><b>컴퓨터</b>: Claude 데스크톱 앱에서 이 페이지를 열면 별도 앱으로 설치할 수 있어요.</p><div class="row"><button class="primary" id="install" hidden>컴퓨터에 앱으로 설치</button></div></section>
  <section class="prose"><h2>백업과 복원</h2><p>학기마다 한 번씩 백업 파일을 내려받아 두면 안전합니다.</p>
  <div class="row"><button class="primary" data-act="export">백업 내려받기</button><label class="btn">백업 불러오기<input type="file" id="imp" accept=".json" hidden></label></div>
  <p class="muted">불러오면 같은 항목은 백업 내용으로 바뀌고, 나머지는 그대로 남습니다.</p></section>`;
  bind(el, { export: async () => {
    const data = JSON.stringify([...App.items.values()]), filename = `diary-backup-${today()}.json`;
    try {
      if (App.downloads) await App.downloads.save({ filename, data });
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data])); a.download = filename; a.click(); }
    } catch { toast('내려받기가 취소되었어요'); }
  } });
  offerInstall($('#install', el));
  $('#imp', el).onchange = async e => {
    try {
      const list = JSON.parse(await e.target.files[0].text()).filter(i => i && /^[\w-]+$/.test(i.id) && typeof i.kind === 'string');
      list.forEach(save); toast(`${list.length}개 항목을 불러왔어요`); e.target.blur(); render();
    } catch { toast('백업 파일을 읽지 못했어요'); }
  };
};

async function offerInstall(btn) {
  const install = App.desktop?.install;
  if (!install) return;
  try {
    if (await install.state() !== 'available') return;
    btn.hidden = false;
    btn.onclick = () => install.request().then(r => { if (r === 'installed') btn.hidden = true; else if (r !== 'cancelled') toast('설치하지 못했어요. Claude 데스크톱 앱의 메뉴에서 다시 시도해주세요.'); }).catch(() => toast('설치하지 못했어요.'));
  } catch { /* 설치를 지원하지 않는 화면 */ }
}
