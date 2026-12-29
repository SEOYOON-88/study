/* 병원 EMR 화면: 부서 → 환자목록 → 차트 → 처방 수행·간호기록 */
const RC={id:'r1',area:'전체',tab:'note',step:'read',st:{},vi:0,acting:null};
const RSTEP=[['read','① 파악'],['catch','② 캐치'],['act','③ 순서'],['dar','④ DAR'],['flow','⑤ 흐름'],['var','⑥ 병력별 처방']];
const RTAB=[['note','경과기록'],['order','의사처방'],['lab','검사결과'],['nur','간호기록']];
const hhmm=()=>new Date().toTimeString().slice(0,5);
const emrData=id=>{const all=store.get('emrsim-emr',{});return all[id]||{done:{},notes:[]};};
const emrSave=(id,d)=>{const all=store.get('emrsim-emr',{});all[id]=d;store.set('emrsim-emr',all);};
const orderLines=t=>t.split('\n').map(l=>l.trim()).filter(Boolean);
const allergyOf=c=>{const m=(c.note+' ').match(/Allergy\]?:?\s*([^\n]+)/i);return m?m[1].trim():'기록 확인';};
function openCase(id){Object.assign(RC,{id,tab:'note',step:'read',vi:0,acting:null});real();}
function real(){
  const areas=['전체',...new Set(REAL.map(x=>x.area))],list=REAL.filter(x=>RC.area==='전체'||x.area===RC.area);
  const c=REAL.find(x=>x.id===RC.id),data=emrData(c.id),progress=store.get('emrsim-real',{});
  const s=RC.st[c.id]||(RC.st[c.id]={pool:shuf(c.catch.map((_,i)=>i)),pick:new Set(),catchDone:false,order:shuf(c.steps),sel:[],actDone:false,d:'',a:'',r:'',darDone:false,peek:false,vq:{}});
  const vars=c.variants||[];
  const pre=t=>`<div class="pre mono" style="white-space:pre-wrap;font-size:.82rem">${tx(t)}</div>`;
  const dar=([t,f,d,a,r],who)=>`<tr><td class="n">${t}</td><td><b>${esc(f)}</b><br><span class="mut">${who}</span></td><td><b>D</b> ${tx(d)}<br><b>A</b> ${tx(a)}<br><b>R</b> ${tx(r)}</td></tr>`;
  let body='';
  const own=hxOf(c);if(!s.hx)s.hx=new Set(own);
  const hxChips=`<div class="hxbar"><b>병력 선택</b> <span class="mut">눌러서 바꿔 비교 · ●는 이 환자 차트에 있는 것</span><div class="row" style="margin-top:6px">${Object.entries(HX).map(([k,l])=>`<button type="button" data-hx="${k}" aria-pressed="${s.hx.has(k)}" class="${s.hx.has(k)?'sel':''}">${own.includes(k)?'● ':''}${l}</button>`).join('')}</div></div>`;
  const lines=orderLines(c.order);
  const flagsOf=l=>{const seen=[];orderChecks(l).forEach(r=>Object.entries(r[4]).forEach(([k,[act,why]])=>{if(s.hx.has(k))seen.push([act,k,r[1],why]);}));return seen;};
  const badge=([act,k])=>`<span class="hxb ${act==='보류검토'?'stop':''}">${HX[k]} · ${act==='보류검토'?'보류 검토':act}</span>`;
  const checkBox=(l,i)=>{const rs=orderChecks(l),fl=flagsOf(l);if(!rs.length)return '';
    return `<details data-k="${i}" ${s.openK&&s.openK.has(i)?'open':''}><summary>확인 포인트 ${fl.length?`<span class="hxb ${fl.some(f=>f[0]==='보류검토')?'stop':''}">병력 주의 ${fl.length}</span>`:''}</summary>${rs.map(r=>`<div class="chk"><b>${r[1]}</b><br><span class="mut">하기 전</span> ${tx(r[2])}<br><span class="mut">한 뒤</span> ${tx(r[3])}</div>`).join('')}${fl.map(f=>`<div class="chk">${badge(f)} <small class="mut">${f[2]}</small><br>${tx(f[3])}</div>`).join('')}</details>`;};
  if(RC.tab==='note')body=pre(c.note);
  if(RC.tab==='lab')body=`<div class="scroll"><table><tr><th>검사항목</th><th>결과</th><th>참고치</th></tr>${c.lab.filter(l=>l[0]!=='-').map(([n,v,ref])=>`<tr><td>${tx(n)}</td><td class="n ${view.flags&&/[↑↓]/.test(v)?'H':''}">${esc(view.flags?v:v.replace(/[↑↓]/g,''))}</td><td class="mut">${esc(ref||'')}</td></tr>`).join('')}</table></div>`;
  if(RC.tab==='order'){
    const rows=lines.map((l,i)=>{
      const caution=/금지|Hold|hold|금기|중단/.test(l),done=data.done[i];
      let h=`<tr><td style="white-space:pre-wrap">${tx(l)}${checkBox(l,i)}</td><td style="width:92px">${done?`<span class="st">✓ ${done}</span>`:caution?'<span class="st new">주의 확인</span>':`<button type="button" data-do="${i}">수행</button>`}</td></tr>`;
      if(RC.acting===i&&!done)h+=`<tr><td colspan="2"><div class="hint"><b>수행 전 확인</b> · 모두 확인해야 기록됩니다.${['환자 확인 (이름·등록번호 두 가지)','처방·약품(또는 처치) 일치','용량·방법·경로','시간·주기','알레르기·금기·검사수치'].map((x,k)=>`<br><label><input type="checkbox" data-ck="${k}"> ${x}</label>`).join('')}<div class="row"><button type="button" class="pri" id="actok">수행 기록</button><button type="button" id="actno">취소</button></div></div></td></tr>`;
      return h;}).join('');
    body=`${hxChips}<div class="scroll"><table><tr><th>처방 내용</th><th>Acting</th></tr>${rows}</table></div>${c.map.length?`<details class="sec"><summary>이 사례의 처방별 상세 수행·기록</summary>${c.map.map(([o,b,p,w])=>`<div class="ord"><b>${tx(o)}</b><br><span class="mut">확인</span> ${tx(b)}<br><span class="mut">수행</span> ${tx(p)}<br><span class="mut">기록</span> ${tx(w)}</div>`).join('')}</details>`:''}`;
  }
  if(RC.tab==='nur'){
    const open=s.peek||(s.catchDone&&s.actDone);
    body=`<div class="scroll"><table><tr><th>시각</th><th>Focus</th><th>간호기록 (DAR)</th></tr>${open?c.nursing.map(n=>dar(n,'담당간호사')).join(''):'<tr><td colspan="3" class="mut">선임 간호기록은 ②·③을 풀면 열립니다. <button type="button" id="peek">지금 보기</button></td></tr>'}${data.notes.map(n=>dar(n,'내 기록')).join('')}</table></div>
    <h4>간호기록 입력</h4><form id="nf"><div class="row" style="margin-top:0"><input id="n_t" value="${hhmm()}" style="flex:0 0 80px" aria-label="시각"><input id="n_f" placeholder="Focus (예: 급성 통증)"></div>${[['d','D 자료'],['a','A 중재'],['r','R 반응 (재평가 전이면 비워두기)']].map(([k,l])=>`<textarea id="n_${k}" placeholder="${l}" style="min-height:44px;margin-top:6px"></textarea>`).join('')}<div class="row"><button class="pri">차트에 저장</button>${data.notes.length||Object.keys(data.done).length?'<button type="button" id="wipe">이 환자의 내 기록 지우기</button>':''}</div></form>`;
  }
  let work='';
  if(RC.step==='read')work=`<p class="q">차트 4개 탭을 모두 읽고 정리해 보세요.</p><ol><li><b>파악</b>: 누구이고, 왜 왔고, 지금 상태는?</li><li><b>캐치</b>: 평소와 다르거나 위험한 것은? 처방과 맞지 않는 것은?</li><li><b>행동</b>: 무엇을 어떤 순서로?</li></ol><div class="row"><button type="button" class="pri" data-rs="catch">② 캐치하기 →</button></div>`;
  if(RC.step==='catch')work=`<p class="q">간호사가 <u>챙겨야 할 것</u>으로 옳은 문장을 모두 고르세요.</p><div class="opts">${s.pool.map(i=>{const [t,y,w]=c.catch[i],on=s.pick.has(i);return `<button type="button" data-c="${i}" aria-pressed="${on}" class="${s.catchDone?(y?'ok':on?'no':''):on?'sel':''}">${tx(t)}${s.catchDone?`<br><small>${y?(on?'✓ 잘 찾았어요':'! 놓쳤어요'):(on?'✗ 옳지 않아요':'고르지 않은 것이 맞아요')} · ${tx(w)}</small>`:''}</button>`;}).join('')}</div><div class="row">${s.catchDone?'<button type="button" class="pri" data-rs="act">③ 간호 순서 →</button>':'<button type="button" class="pri" id="rc">제출</button>'}</div>`;
  if(RC.step==='act')work=`<p class="q">우선순위에 맞게 순서대로 누르세요.</p><ol>${s.sel.map((t,i)=>`<li>${tx(t)}${s.actDone?(t===c.steps[i]?' ✓':' ✗'):''}</li>`).join('')}</ol><div class="opts">${s.order.filter(t=>!s.sel.includes(t)).map(t=>`<button type="button" data-a="${esc(t)}">${tx(t)}</button>`).join('')}</div>${s.actDone?`<div class="fb"><b>권장 순서</b>\n${c.steps.map((t,i)=>i+1+'. '+esc(t)).join('\n')}\n\n실제로는 여러 사람이 동시에 하기도 합니다.</div><div class="row"><button type="button" class="pri" data-rs="dar">④ DAR 작성 →</button></div>`:'<div class="row"><button type="button" id="ru">하나 취소</button></div>'}`;
  if(RC.step==='dar'){const [sit,focus,d,a,r]=c.dar;
    work=`<p class="q">상태 변화가 생겼습니다. DAR로 기록해 보세요.</p><div class="hint">${tx(sit)}</div>${[['d','D · 관찰, 환자 말, 수치'],['a','A · 중재'],['r','R · 반응']].map(([k,l])=>`<h4>${l}</h4><textarea id="rc_${k}" data-f="${k}" style="min-height:58px" ${s.darDone?'disabled':''}>${esc(s[k])}</textarea>`).join('')}<div class="row">${s.darDone?'<button type="button" class="pri" data-rs="flow">⑤ 흐름 →</button>':'<button type="button" class="pri" id="rd">모범 기록과 비교</button>'}</div>${s.darDone?`<div class="fb"><b>모범 기록 · Focus: ${esc(focus)}</b>\nD: ${tx(d)}\nA: ${tx(a)}\nR: ${tx(r)}\n\n점검: 시각 / 객관적 수치 / 환자 말 인용 / 수행한 간호와 보고 / 재평가</div>`:''}`;}
  if(RC.step==='flow')work=`${c.flow.length?`<h4>진행 흐름</h4><table><tr><th>시점</th><th>누가</th><th>무엇을</th></tr>${c.flow.map(([t,w,x])=>`<tr><td class="n">${t}</td><td>${w}</td><td>${tx(x)}</td></tr>`).join('')}</table>`:`<h4>진행 흐름</h4><table><tr><th>단계</th><th>내용</th></tr><tr><th>의사 기록</th><td>증상·검사로 판단(A)하고 계획(P) 작성</td></tr><tr><th>의사 처방</th><td>${orderLines(c.order).map(tx).join('<br>')}</td></tr><tr><th>간호 수행</th><td>${c.steps.map((t,i)=>i+1+'. '+esc(t)).join('<br>')}</td></tr><tr><th>기록·보고</th><td>DAR로 기록하고, 변화가 있으면 SBAR로 보고</td></tr></table>`}<h4>핵심</h4><div class="pre">${tx(c.tip)}</div>`;
  if(RC.step==='var'){
    const v=vars[RC.vi];
    if(!v)work='<p class="mut">이 사례의 비교 문제는 없습니다.</p>';else{
      const [label,add,del,why,pt]=v,key=RC.vi;
      const q=s.vq[key]||(s.vq[key]={items:shuf([...add.map(t=>[t,'추가']),...del.map(t=>[t,'보류']),...vars.filter((_,j)=>j!==key).flatMap(x=>x[1]).filter(t=>!add.includes(t)&&!del.includes(t)).slice(0,2).map(t=>[t,'무관'])]),pick:{},done:false});
      work=`${vars.length>1?`<div class="row" style="margin-top:0">${vars.map((x,i)=>`<button type="button" data-vi="${i}" class="${i===key?'sel':''}">환자 ${i+2}</button>`).join('')}</div>`:''}<div class="hint" style="margin-top:8px">같은 질환이지만 <b>${tx(label)}</b>이라면?</div><p class="q">각 처방이 이 환자에게 어떻게 되는지 고르세요.</p>${q.items.map(([t,ans],i)=>`<div class="ord">${tx(t)}<div class="row">${[['추가','추가·적용'],['보류','보류·제외'],['무관','해당 없음']].map(([k,l])=>`<button type="button" data-vq="${i}" data-vk="${k}" ${q.done?'disabled':''} class="${q.done?(k===ans?'ok':q.pick[i]===k?'no':''):q.pick[i]===k?'sel':''}">${l}</button>`).join('')}</div></div>`).join('')}${q.done?`<div class="fb ${q.ok?'ok':'no'}"><b>${q.ok?'정확합니다':'다시 확인해 보세요'}</b>\n이유: ${tx(why)}\n간호 포인트: ${tx(pt)}\n\n실제 처방은 환자 상태와 병원 지침에 따라 의사가 결정합니다.</div>`:'<div class="row"><button type="button" class="pri" id="vsub">제출</button></div>'}`;}
  }
  if(RC.step==='var'){const rows=lines.map(l=>[l,flagsOf(l)]).filter(x=>x[1].length);
    work+=`<h4>병력별 처방 변화 한눈에 보기</h4>${hxChips}${!s.hx.size?'<p class="mut">병력을 골라 보세요.</p>':rows.length?rows.map(([l,fl])=>`<div class="ord"><b>${tx(l)}</b>${fl.map(f=>`<div class="chk">${badge(f)} <small class="mut">${f[2]}</small><br>${tx(f[3])}</div>`).join('')}</div>`).join(''):'<p class="mut">선택한 병력으로 걸리는 항목이 없습니다. 그래도 알레르기·신기능·복용약은 확인합니다.</p>'}<p class="mut">일반적인 원칙이며, 실제 변경은 의사 처방과 병원 지침을 따릅니다.</p>`;}
  const al=allergyOf(c);
  $('app').innerHTML=`<div class="emrbar"><b>SIM 병원 EMR</b><span>사용자: 학생간호사</span><span>${hhmm()}</span><span class="mut">환자 ${REAL.length}명</span><span class="mut">밑줄 단어를 누르면 설명 · 단어장에 담기</span></div>
  <div class="rtop">${areas.map(a=>`<button type="button" data-ar="${a}" class="${RC.area===a?'sel':''}">${a} ${a==='전체'?REAL.length:REAL.filter(x=>x.area===a).length}</button>`).join('')}</div>
  <div class="census"><table><tr><th>부서</th><th>환자</th><th>진단·상황</th><th>진행</th></tr>${list.map(x=>`<tr data-open="${x.id}" tabindex="0" aria-current="${x.id===c.id}"><td>${esc(x.dept)}</td><td class="n">${esc(x.pt)}</td><td>${tx(x.title)}</td><td>${progress[x.id]?'✓':''}</td></tr>`).join('')}</table></div>
  <div class="two"><section class="chart"><div class="banner"><b>${esc(c.pt)}</b> · ${esc(c.dept)}<div class="chips"><span class="chip">${tx(c.title)}</span>${al!=='기록 확인'?`<span class="chip ${/NKDA/.test(al)?'':'bad'}">Allergy: ${esc(al)}</span>`:''}<span class="chip">가상 환자</span></div></div>
  <div class="tabs" role="tablist">${RTAB.map(([k,l])=>`<button type="button" role="tab" data-rt="${k}" aria-selected="${RC.tab===k}">${l}</button>`).join('')}</div><div class="body">${body}</div></section>
  <section class="card"><div class="row" style="margin-top:0">${RSTEP.map(([k,l])=>`<button type="button" data-rs="${k}" class="${RC.step===k?'sel':''}">${l}</button>`).join('')}</div>${work}</section></div>`;
  const cur=$('app').querySelector('.census [aria-current=true]');if(cur)cur.closest('.census').scrollTop=cur.offsetTop-60;
  const on=(q,f)=>$('app').querySelectorAll(q).forEach(e=>e.onclick=()=>f(e));
  on('[data-ar]',e=>{RC.area=e.dataset.ar;const l=REAL.filter(x=>RC.area==='전체'||x.area===RC.area);l.some(x=>x.id===RC.id)?real():openCase(l[0].id);});
  on('[data-open]',e=>openCase(e.dataset.open));
  $('app').querySelectorAll('[data-open]').forEach(e=>e.onkeydown=ev=>{if(ev.key==='Enter')openCase(e.dataset.open);});
  on('[data-rt]',e=>{RC.tab=e.dataset.rt;real();});
  on('[data-hx]',b=>{const k=b.dataset.hx;s.hx.has(k)?s.hx.delete(k):s.hx.add(k);real();});
  s.openK=s.openK||new Set();$('app').querySelectorAll('details[data-k]').forEach(d=>d.ontoggle=()=>d.open?s.openK.add(+d.dataset.k):s.openK.delete(+d.dataset.k));
  on('[data-rs]',e=>{RC.step=e.dataset.rs;real();});
  on('[data-do]',e=>{RC.acting=+e.dataset.do;real();});
  on('#actno',()=>{RC.acting=null;real();});
  on('#actok',()=>{if([...$('app').querySelectorAll('[data-ck]')].some(x=>!x.checked))return toast('확인하지 않은 항목이 있습니다.');data.done[RC.acting]=hhmm();emrSave(c.id,data);RC.acting=null;toast('수행 시각을 기록했습니다.');real();});
  on('#peek',()=>{s.peek=true;real();});
  if($('nf'))$('nf').onsubmit=ev=>{ev.preventDefault();const n=['t','f','d','a','r'].map(k=>$('n_'+k).value.trim());if(!n[1]||!n[2]||!n[3])return toast('Focus, D, A를 적어 주세요.');data.notes.push(n);emrSave(c.id,data);toast('간호기록을 저장했습니다.');real();};
  let armed=false;on('#wipe',e=>{if(!armed){armed=true;e.textContent='한 번 더 누르면 지웁니다';return;}emrSave(c.id,{done:{},notes:[]});real();});
  on('[data-c]',e=>{if(s.catchDone)return;const i=+e.dataset.c;s.pick.has(i)?s.pick.delete(i):s.pick.add(i);real();});
  on('#rc',()=>{if(!s.pick.size)return toast('하나 이상 골라 주세요.');s.catchDone=true;score('병원 EMR: 캐치',c.catch.every(([,y],i)=>!!y===s.pick.has(i)));real();});
  on('[data-a]',e=>{s.sel.push(e.dataset.a);if(s.sel.length===c.steps.length){s.actDone=true;score('병원 EMR: 순서',s.sel.every((t,i)=>t===c.steps[i]));}real();});
  on('#ru',()=>{s.sel.pop();real();});
  $('app').querySelectorAll('[data-f]').forEach(e=>e.oninput=()=>s[e.dataset.f]=e.value);
  on('#rd',()=>{if(![s.d,s.a,s.r].every(v=>v.trim()))return toast('D·A·R을 모두 적어 주세요.');s.darDone=true;const m=store.get('emrsim-real',{});m[c.id]=1;store.set('emrsim-real',m);real();});
  on('[data-vi]',e=>{RC.vi=+e.dataset.vi;real();});
  on('[data-vq]',e=>{s.vq[RC.vi].pick[+e.dataset.vq]=e.dataset.vk;real();});
  on('#vsub',()=>{const q=s.vq[RC.vi];if(Object.keys(q.pick).length<q.items.length)return toast('모든 처방을 판단해 주세요.');q.done=true;q.ok=q.items.every(([,a],i)=>q.pick[i]===a);score('병원 EMR: 병력별 처방',q.ok);real();});
}
