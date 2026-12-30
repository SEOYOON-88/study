'use strict';
/* 실습일지 · 핵심간호술 · 투약계산 · 국시 */
const SKILLS = ['활력징후 측정', '경구투약', '근육주사', '피하주사', '피내주사', '정맥수액주입', '수혈요법', '간헐적 도뇨', '유치도뇨', '배출관장', '수술 전 간호', '수술 후 간호', '입원관리', '보호장구 착용과 폐기물 관리', '산소요법', '기관절개관 관리', '흡인', '비위관 영양', '심폐소생술·제세동', '상처 드레싱'];
const KUK = ['성인간호학', '모성간호학', '아동간호학', '지역사회간호학', '정신간호학', '간호관리학', '기본간호학', '보건의약관계법규'];

/* 계산식 */
const Calc = {
  rate: (ml, hr) => ml / hr,
  gtt: (ml, min, factor) => ml * factor / min,
  dose: (order, stock, vol) => order / stock * vol,
};
const rnd = (a) => a[Math.floor(Math.random() * a.length)];
function problem() {
  const type = rnd(['rate', 'gtt', 'dose']);
  if (type === 'rate') { const ml = rnd([500, 1000, 1500]), hr = rnd([4, 5, 8, 10, 12]); return { q: `수액 ${ml} mL를 ${hr}시간 동안 주입합니다. 시간당 주입량(mL/hr)은?`, a: Calc.rate(ml, hr), how: `${ml} ÷ ${hr}` }; }
  if (type === 'gtt') { const ml = rnd([100, 500, 1000]), hr = rnd([1, 4, 8]), f = rnd([20, 60]); return { q: `수액 ${ml} mL를 ${hr}시간 동안 주입합니다. 점적계수 ${f} gtt/mL일 때 분당 방울 수(gtt/min)는?`, a: Calc.gtt(ml, hr * 60, f), how: `${ml} × ${f} ÷ ${hr * 60}` }; }
  const stock = rnd([250, 500, 1000]), vol = rnd([2, 5, 10]), order = rnd([0.2, 0.4, 0.5, 0.8]) * stock;
  return { q: `처방 ${order} mg, 보유 약은 ${stock} mg/${vol} mL입니다. 몇 mL를 준비할까요?`, a: Calc.dose(order, stock, vol), how: `${order} ÷ ${stock} × ${vol}` };
}

const doc = (id, kind, extra) => get(id) || { id, kind, ...extra };
let nsub = 'log', quizP = null;
App.views.nursing = el => {
  const tabs = { log: '실습일지', skills: '핵심간호술', calc: '투약계산', kuk: '국시 준비' };
  el.innerHTML = `<h2>실습·국시</h2><div class="subtabs">${Object.entries(tabs).map(([k, v]) => `<button data-act="sub" data-id="${k}" aria-pressed="${nsub === k}">${v}</button>`).join('')}</div><div id="nb" style="display:flex;flex-direction:column;gap:14px"></div>`;
  bind(el, { sub: k => { nsub = k; render(); } });
  panels[nsub]($('#nb', el));
};

const LOG_FIELDS = { goal: '오늘의 실습 목표', observe: '관찰·수행한 간호', assess: '간호사정 (주관적 S / 객관적 O)', dx: '간호진단과 우선순위 근거', plan: '계획 (목표와 중재)', eval: '수행과 평가', reflect: '배운 점, 더 공부할 것' };
function logForm(id) {
  const x = id ? get(id) : { id: uid('log'), kind: 'log', date: today(), shift: 'D' };
  const f = modal(`<h2>실습일지</h2><p class="muted">환자를 알아볼 수 있는 정보(이름, 등록번호, 생년월일, 병실)는 적지 마세요.</p>
    <div class="form">${field('날짜', 'date', x.date, 'date')}${field('실습 병동·기관', 'ward', x.ward)}${select('근무', 'shift', { D: 'Day', E: 'Evening', N: 'Night', O: '기타' }, x.shift)}
    ${Object.entries(LOG_FIELDS).map(([k, v]) => area(v, k, x[k])).join('')}</div>
    ${buttons('저장', id ? '<button type="button" class="danger" data-del>삭제</button>' : '')}`, fd => save({ ...x, ...Object.fromEntries(fd) }));
  if (id) $('[data-del]', f).onclick = () => confirmBox('이 일지를 삭제할까요?', () => remove(id));
}

const panels = {
  log(el) {
    const list = all('log').sort((a, b) => b.date.localeCompare(a.date));
    el.innerHTML = `<div class="row between"><span class="muted">간호과정 순서대로 적을 수 있어요. 실습 일정은 달력에 ‘실습’으로 넣으세요.</span><button class="primary" data-act="add">일지 쓰기</button></div>
    ${list.length ? `<ul class="list">${list.map(x => `<li><span class="dday">${fmtDate(x.date)}</span><div class="grow"><button class="link" data-act="open" data-id="${x.id}">${esc(x.ward || '실습')} · ${esc(x.shift)}</button><div class="muted">${esc((x.dx || x.observe || '').slice(0, 90))}</div></div></li>`).join('')}</ul>` : '<p class="empty">아직 실습일지가 없어요.</p>'}`;
    bind(el, { add: () => logForm(), open: logForm });
  },
  skills(el) {
    const d = doc('skills', 'skills', { list: SKILLS.map(n => ({ name: n, count: 0, ok: false })) });
    el.innerHTML = `<p class="muted">예시 목록입니다. 학교와 평가원의 최신 항목에 맞게 빼거나 더하세요.</p><progress max="${d.list.length || 1}" value="${d.list.filter(s => s.ok).length}" aria-label="숙달 진행률"></progress>
    <div class="scroll"><table><tr><th>숙달</th><th>항목</th><th>연습 횟수</th><th></th></tr>${d.list.map((s, i) => `<tr><td><input type="checkbox" data-ok="${i}" ${s.ok ? 'checked' : ''} aria-label="${esc(s.name)} 숙달"></td><td>${esc(s.name)}</td><td>${s.count}회 <button class="small" data-act="plus" data-id="${i}">+1</button></td><td><button class="small danger" data-act="rm" data-id="${i}">빼기</button></td></tr>`).join('')}</table></div>
    <div class="row"><input id="ns" placeholder="항목 이름" aria-label="추가할 항목"><button data-act="new">항목 추가</button></div>`;
    const up = fn => { const n = structuredClone(d); fn(n.list); save(n); document.activeElement?.blur(); render(); };
    $$('[data-ok]', el).forEach(x => x.onchange = () => up(l => l[+x.dataset.ok].ok = x.checked));
    bind(el, { plus: i => up(l => l[+i].count++), rm: i => up(l => l.splice(+i, 1)), new: () => { const v = $('#ns', el).value.trim(); if (v) up(l => l.push({ name: v, count: 0, ok: false })); } });
  },
  calc(el) {
    quizP ||= problem();
    el.innerHTML = `<div class="card"><h3>연습 문제</h3><p>${esc(quizP.q)}</p><form class="row" id="pf"><input id="ans" type="number" step="any" aria-label="답"><button class="primary">채점</button><button type="button" data-act="new">다른 문제</button></form><p id="res" role="status"></p><p class="muted">소수 첫째 자리까지 반올림해 답하세요. 학습용이며 실제 투약에는 병원 지침과 이중 확인을 따르세요.</p></div>`;
    $('#pf', el).onsubmit = e => { e.preventDefault(); const v = parseFloat($('#ans', el).value); if (Number.isNaN(v)) return; const a = Math.round(quizP.a * 10) / 10; $('#res', el).textContent = `${Math.abs(v - a) < 0.051 ? '정답!' : '다시 확인해보세요.'} 풀이: ${quizP.how} = ${a}`; };
    bind(el, { new: () => { quizP = problem(); document.activeElement?.blur(); render(); } });
  },
  kuk(el) {
    const d = doc('kuk', 'kuk', { subj: {} });
    el.innerHTML = `<div class="form"><label class="field">국가고시 날짜<input type="date" id="kd" value="${esc(settings().kukDate)}"></label></div>
    ${isDate(settings().kukDate) ? `<h3><span class="hl hl-pink">${dday(settings().kukDate)}</span></h3>` : ''}
    <table><tr><th>과목</th><th>개념 회독</th><th>문제풀이 정답률(%)</th></tr>${KUK.map((n, i) => `<tr><td>${n}</td><td>${d.subj[i]?.read || 0}회 <button class="small" data-act="read" data-id="${i}">+1</button> <button class="small" data-act="unread" data-id="${i}">-1</button></td><td><input type="number" min="0" max="100" data-rate="${i}" value="${esc(d.subj[i]?.rate ?? '')}" aria-label="${n} 정답률"></td></tr>`).join('')}</table>`;
    const up = (i, patch) => { const n = structuredClone(d); n.subj[i] = { ...n.subj[i], ...patch }; save(n); document.activeElement?.blur(); render(); };
    $('#kd', el).onchange = e => { save({ ...settings(), kukDate: e.target.value }); e.target.blur(); render(); };
    $$('[data-rate]', el).forEach(x => x.onchange = () => up(+x.dataset.rate, { rate: x.value }));
    bind(el, { read: i => up(i, { read: (d.subj[i]?.read || 0) + 1 }), unread: i => up(i, { read: Math.max(0, (d.subj[i]?.read || 0) - 1) }) });
  },
};
