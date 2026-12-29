const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<u>$1</u>').replace(/`(.+?)`/g,'<code>$1</code>');
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=a=>a[Math.random()*a.length|0];
const rnd=(a,b,s=1)=>a+Math.floor(Math.random()*((b-a)/s+1))*s;
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d;}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const TYPE={mc:'객관식 · 상황 판단',sa:'주관식 · 용어/약어',num:'계산',find:'차트에서 근거 찾기',order:'처방 확인 (실행·보류·의사확인)',seq:'우선순위 · 순서',sbar:'SBAR 선택 인계',write:'직접 기록 작성'};

const ABBR={'N/P':'nasal prong(코삽입관)','Abx':'항생제','Cx':'배양검사','GS':'그람염색','P/H':'과거력','G/A':'전반적 외관','RRR':'규칙적 심박동','EKG':'심전도','KTAS':'한국형 응급환자 분류도구','PCI':'경피적 관상동맥중재술','SDH':'경막하출혈','PCC':'프로트롬빈 복합농축액','OSA':'폐쇄성 수면무호흡','GA':'전신마취','ESU':'전기수술기','SCD':'간헐적 공기압박장치','RASS':'진정-초조 척도','MAP':'평균동맥압','VAP':'인공호흡기 관련 폐렴','PEEP':'호기말양압','UO':'소변량','AVF':'동정맥루','UF':'한외여과(제수)','ANC':'절대호중구수','PICC':'말초삽입형 중심정맥관','CIWA-Ar':'알코올 금단 평가척도','CRT':'모세혈관 재충만 시간','ORS':'경구수액','DAR':'자료·중재·반응 기록법','NPO':'금식','STAT':'즉시','PRN':'필요시','NKDA':'알려진 약물 알레르기 없음','BST':'간이혈당검사','CIV':'지속 정맥주입','KVO':'정맥로 유지 속도','JP':'Jackson-Pratt 배액관','POD':'수술 후 일수','HD':'입원 일수(투석 문맥에서는 혈액투석)','PPD':'분만 후 일수','I/O':'섭취량·배설량','BW':'체중','V/S':'활력징후','qd':'하루 1회','bid':'하루 2회','tid':'하루 3회','qid':'하루 4회','hs':'취침 시','ac':'식전','pc':'식후','PO':'경구','IV':'정맥주사','IM':'근육주사','SC':'피하주사','NC':'비강캐뉼라','RA':'실내공기','SL':'설하','R/O':'의심·감별 필요','s/p':'~한 상태','Dx':'진단','C/C':'주호소','PI':'현병력','PMH':'과거력','SHx':'사회력','EBL':'추정 실혈량','CTx':'항암화학요법','NSVD':'정상 질분만','CAP':'지역사회획득 폐렴','ADHF':'급성 비대상성 심부전','HFrEF':'박출률 감소 심부전','EF':'좌심실 박출률','JVD':'경정맥 팽대','AF':'심방세동','CKD':'만성콩팥병','AKI':'급성 신손상','DKA':'당뇨병케톤산증','AG':'음이온차','CXR':'흉부 X선','TTE':'경흉부 심초음파','VFSS':'비디오투시 연하검사','L-tube':'비위관','PRBC':'농축적혈구','MRSA':'메티실린내성 황색포도알균','QBL':'정량적 출혈량 측정','RLL':'우하엽','MCA':'중대뇌동맥','DVT':'심부정맥혈전증','HTN':'고혈압','DM':'당뇨병','BPH':'양성전립선비대증','URI':'상기도감염','AMI':'급성 심근경색','COPD':'만성폐쇄성폐질환','ABGA':'동맥혈가스분석','SOB':'호흡곤란','LOC':'의식수준','GCS':'글래스고 혼수척도','HOB':'침상 머리','ICH':'뇌내출혈','CVA':'뇌졸중','SAH':'지주막하출혈','LKW':'마지막 정상 확인 시각','PCA':'자가통증조절','PACU':'마취회복실','ROM':'관절가동범위','TKR':'슬관절 전치환술','ORIF':'관혈적 정복 내고정술','ERCP':'내시경 역행 담췌관조영술','EGD':'상부위장관 내시경','PPI':'양성자펌프억제제','CBI':'지속 방광세척','TURP':'경요도 전립선절제술','FHR':'태아심박수','NST':'비수축검사','C/S':'제왕절개','DNR':'심폐소생술 거부','AST':'항생제 피부반응검사(간수치 AST와 구별)','DC':'처방 중단(퇴원과 구별)','AFB':'항산균','OD':'오른쪽 눈','OS':'왼쪽 눈','OU':'양쪽 눈','gtt':'방울','f/u':'추적관찰','OP':'수술','NS':'0.9% 생리식염수','D5W':'5% 포도당액'};

/* ---- 기본 30케이스를 EMR 환자 형식으로 변환 ---- */
const ACU={'ami-01':4,'copd-02':3,'hep-03':3,'kcl-04':2,'dka-05':4,'gib-06':4,'cva-07':4,'ckd-08':4,'ob-09':4,'apx-10':2,'sah-11':4,'chf-12':3,'sepsis-13':4,'fx-14':3,'eye-15':1,'endo-16':1,'tb-17':2,'dnr-18':2,'anaph-19':4,'tkr-20':1,'derm-21':2,'ob-22':4,'thy-23':3,'gb-24':3,'ent-25':2,'ped-26':3,'psy-27':1,'pacu-28':4,'err-29':1,'uro-30':3};
const BASIC=CASES.map(c=>{
  const vmap=Object.fromEntries(c.vs.map(v=>[v[0],v]));
  const orders=c.orders.split('\n').map(t=>['','처방',t,'진행']);
  const abn=[...c.vs.map((v,i)=>v[2]?'bv:'+i:null),...c.labs.map(l=>l[3]?'lab:'+l[0]:null)].filter(Boolean);
  const tasks=[
    {k:'mc',q:c.mc.q,opts:[c.mc.opts[c.mc.ans],...c.mc.opts.filter((_,i)=>i!==c.mc.ans)],why:c.mc.why},
    {k:'sa',q:c.sa.q,accept:c.sa.accept,req:c.sa.requireAll,ans:c.sa.ansText,why:''}];
  if(abn.length)tasks.push({k:'find',q:'이 차트에서 **정상 범위를 벗어난 활력징후와 검사 결과를 모두** 찾아 담으세요.',keys:abn,why:'“검사” 탭과 “임상관찰” 탭을 모두 확인해야 합니다. '+c.action});
  return {id:c.id,basic:c,name:c.pt,sex:c.sex,age:c.age,bed:c.ward,dept:c.dept,day:c.day,allergy:c.allergy,acu:ACU[c.id]||2,title:c.dx,dx:c.dx.split(', '),cc:c.cc,orders,nursing:[['','인계',c.note]],trend:c.trend,vs:c.vs,flags:[],tasks};
});
/* ---- 단원별 용어 차트 (차트에 등장한 용어로 문제 자동 생성) ---- */
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&');
const hasTerm=(text,w)=>new RegExp('(^|[^A-Za-z])'+reEsc(w)+'(?![A-Za-z])','i').test(text);
const SB=['S','B','A','R'];
const UCASE=CHAPTERS.flatMap(c=>[
  {id:'u'+c.n,c,no:1,who:c.who,dx:c.dx,note:c.note,q:c.q,sb:BASE_SBAR[c.n-1],disease:c.name+' 기본 사례'},
  ...EXTRA.filter(e=>e[0]===c.n).map((e,k)=>({id:`u${c.n}-${k+2}`,c,no:k+2,who:[e[1],e[2],e[3]],disease:e[4],dx:e[5],note:e[6],q:e[7],sb:e[8]}))]);
const UNIT=UCASE.map(u=>{
  const {c}=u,text=u.note+' '+u.dx;
  let used=c.t.filter(([w])=>hasTerm(text,w));
  if(u.no>1)used=used.slice(0,8);
  const tasks=used.map(([w,m],i)=>{
    const others=c.t.filter(x=>x[0]!==w&&x[1]!==m),d=[1,2,3].map(j=>others[(i*5+j*3)%others.length]);
    if(i%3===0)return{k:'mc',q:`차트의 \`${w}\`는 무슨 뜻인가요?`,opts:[m,...d.map(x=>x[1])],why:`${w} = ${m}`};
    if(i%3===1)return{k:'mc',q:`“${m}”을(를) 뜻하는 차트 속 용어는?`,opts:[w,...d.map(x=>x[0])],why:`${w} = ${m}`};
    return{k:'sa',q:`차트에서 “${m}”에 해당하는 용어를 찾아 **영어로** 쓰세요.`,accept:[w],ans:w,why:`${w} = ${m}`};
  });
  tasks.unshift({k:'mc',q:u.q[0],opts:u.q.slice(1),why:'차트의 Plan·소견 부분을 다시 읽어 보세요.'});
  const mates=UCASE.filter(x=>x.c===c&&x!==u);
  tasks.push({k:'sbar',q:'이 환자를 담당의에게 인계합니다. 칸마다 **이 환자에게 맞는 문장**을 고르세요.',slots:Object.fromEntries(SB.map((k,i)=>[k,[u.sb[i],mates[i%mates.length].sb[i],mates[(i+1)%mates.length].sb[i]]])),why:'환자의 진단·수치와 일치하는 문장만 골라야 합니다.'});
  return{id:u.id,unit:c,ch:c.n,sb:u.sb,note:u.note,disease:u.disease,name:`${c.n}-${u.no} 환자`,sex:u.who[0],age:u.who[1],dept:u.who[2],bed:'외래',day:c.name,allergy:'NKDA',flags:[],dx:u.dx.split(', '),cc:u.note.split('\n')[0].replace('C/C: ',''),title:`${c.name} · ${u.disease}`,progress:[['초진','담당의',u.note]],tasks};
});
BASIC.forEach(p=>p.ch=CASE_CH[p.id]);WARDS.forEach(p=>p.ch=WARD_CH[p.id]);
const TERMS={};CHAPTERS.forEach(c=>c.t.forEach(([w,m])=>TERMS[w.toLowerCase()]=m));
const ALL=[...UNIT,...WARDS,...BASIC];
const PT=Object.fromEntries(ALL.map(p=>[p.id,p]));

/* ---- 상태 ---- */
let rec=store.get('emrsim-rec',{}); // 'pid#i' : 1 | 0
let tally=store.get('emrsim-tally',{});
const S_={mode:'ward',pid:'u1',tab:'summary',ti:0,ch:0};
const view={flags:store.get('emrsim-flags',true),abbr:store.get('emrsim-abbr',true)};
let A={};      // 현재 문제의 입력 상태
let exam=null; // {list:[[pid,i]],n,res:[]}

const MODES=[['ward','차트 퀴즈'],['real','병원 EMR'],['case','케이스 리포트'],['words','내 단어장'],['unit','단원별 용어'],['exam','랜덤 실전시험'],['prio','우선순위'],['calc','계산 훈련'],['abbr','약어 드릴'],['spot','위험단서'],['sbar','SBAR 연습'],['mar','투약시간표'],['review','오답·기록']];
function nav(){
  $('nav').innerHTML=MODES.map(([k,l])=>`<button type="button" data-m="${k}" aria-current="${S_.mode===k?'page':'false'}">${l}</button>`).join('');
  $('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>go(b.dataset.m));
}
function go(m){S_.mode=m;exam=null;nav();({ward:openPt,unit:unit,real:real,words:()=>wordsView(),case:()=>caseReport(),exam:examHome,prio:prio,calc:calc,abbr:abbr,spot:spot,sbar:sbar,mar:mar,review:review}[m])();}
function score(type,ok){const t=tally[type]||[0,0];t[0]+=ok?1:0;t[1]++;tally[type]=t;store.set('emrsim-tally',tally);}
function toast(m){const t=$('toast');t.textContent=m;t.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>t.hidden=true,2800);}

/* ---- 차트 ---- */
function openPt(){A={};draw();}
function tx(s){
  let h=esc(s);
  if(!view.abbr)return h;
  const keys=[...Object.keys(ABBR),...Object.keys(TERMS)].sort((a,b)=>b.length-a.length).map(reEsc);
  return h.replace(new RegExp('(^|[^A-Za-z<])('+keys.join('|')+')(?![A-Za-z])','gi'),(m,p,k)=>{const d=ABBR[k]||TERMS[k.toLowerCase()];return d?`${p}<span class="abbr" data-ab="${k}">${k}</span>`:m;});
}
const sbp=(v)=>v<90||v>=160, hr=v=>v<60||v>100, rr=v=>v<12||v>20, bt=v=>v<36||v>=37.6, spo=v=>v<94;
const cell=(v,bad)=>`<td class="n ${view.flags&&bad?'H':''}">${v}</td>`;
const flag=(v,lo,hi)=>!view.flags||v==null?'':v>hi?'H':v<lo?'L':'';

function graph(p){
  const v=p.vitals,W=600,H=170,x=i=>40+i*(W-60)/Math.max(1,v.length-1),y=n=>H-22-(n-30)*(H-34)/160;
  const line=(j,col,dash='')=>`<polyline fill="none" stroke="${col}" stroke-width="2.2" stroke-dasharray="${dash}" points="${v.map((r,i)=>x(i)+','+y(r[j])).join(' ')}"/>`+v.map((r,i)=>`<circle cx="${x(i)}" cy="${y(r[j])}" r="3" fill="${col}"/>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="수축기 혈압과 맥박 추이 그래프">${[50,100,150].map(n=>`<line x1="34" x2="${W-10}" y1="${y(n)}" y2="${y(n)}" stroke="var(--line)"/><text x="6" y="${y(n)+4}" font-size="11" fill="var(--mut)">${n}</text>`).join('')}${line(1,'var(--acc)')}${line(3,'var(--no)','6 4')}${v.map((r,i)=>`<text x="${x(i)}" y="${H-6}" font-size="10" text-anchor="middle" fill="var(--mut)">${r[0].slice(-5)}</text>`).join('')}<text x="${W-12}" y="14" font-size="11" text-anchor="end" fill="var(--mut)">실선 SBP · 점선 HR</text></svg>`;
}
const TABS_W=[['summary','환자요약'],['order','의사처방'],['progress','경과기록'],['nursing','간호기록'],['vital','임상관찰'],['io','I/O'],['lab','검사'],['img','영상판독'],['mar','투약(MAR)']];
const TABS_B=[['summary','환자요약'],['order','의사처방'],['nursing','간호기록·인계'],['vital','임상관찰'],['lab','검사']];
const TABS_U=[['progress','진료기록'],['summary','환자요약']];
const TABOF={vs:'vital',bv:'vital',lab:'lab',od:'order',nr:'nursing',mar:'mar',io:'io',img:'img',pg:'progress'};

const table=(head,rows)=>`<div class="scroll"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
const none='<p class="mut">등록된 기록이 없습니다.</p>';
function tabBody(p,tab){
  if(tab==='summary')return `<h4>진단명</h4><div class="pre">${p.dx.map(tx).join('<br>')}</div><h4>주호소 (C/C)</h4><div class="pre">${tx(p.cc)}</div>${p.history?`<h4>입원기록</h4><div class="pre">${tx(p.history)}</div>`:''}${p.trend?`<h4>시간순 추이</h4><div class="pre">${p.trend.map(tx).join('<br>')}</div>`:''}`;
  if(tab==='order')return table(['일시','구분','처방 내용','상태'],p.orders.map((o,i)=>`<tr data-k="od:${i}"><td class="n">${o[0]||'-'}</td><td>${o[1]}</td><td>${tx(o[2])}</td><td><span class="st ${o[3]==='신규'?'new':o[3]==='DC'?'dc':''}">${o[3]}</span></td></tr>`).join(''));
  if(tab==='progress')return p.progress?p.progress.map((g,i)=>`<div data-k="pg:${i}"><h4>${g[0]} · ${g[1]}</h4><div class="pre">${tx(g[2])}</div></div>`).join(''):none;
  if(tab==='nursing')return table(['일시','작성','내용'],p.nursing.map((n,i)=>`<tr data-k="nr:${i}"><td class="n">${n[0]||'-'}</td><td>${n[1]}</td><td style="white-space:pre-line">${tx(n[2])}</td></tr>`).join(''));
  if(tab==='vital'){
    if(p.basic)return table(['항목','측정값'],p.vs.map((v,i)=>`<tr data-k="bv:${i}"><th>${v[0]}</th>${cell(v[1],v[2])}</tr>`).join(''));
    return graph(p)+'<h4>Flowsheet</h4>'+table(['일시','BP','HR','RR','BT','SpO2','O2','통증','의식'],p.vitals.map((v,i)=>`<tr data-k="vs:${i}"><td class="n">${v[0]}</td>${cell(v[1]+'/'+v[2],sbp(v[1]))}${cell(v[3],hr(v[3]))}${cell(v[4],rr(v[4]))}${cell(v[5],bt(v[5]))}${cell(v[6]+'%',spo(v[6]))}<td class="n">${v[7]}</td><td class="n">${v[8]}</td><td>${v[9]}</td></tr>`).join(''));
  }
  if(tab==='io')return p.io&&p.io.length?table(['구간','경구','수액(IV)','수혈','소변','배액'],p.io.map((r,i)=>`<tr data-k="io:${i}">${r.map((v,j)=>`<td class="n">${j?v:esc(v)}</td>`).join('')}</tr>`).join(''))+'<p class="mut">단위 mL · 합계와 밸런스는 직접 계산하세요.</p>':none;
  if(tab==='lab'){
    if(p.basic)return p.basic.labs.length?table(['항목','결과','참고치'],p.basic.labs.map(([n,v,r,f])=>`<tr data-k="lab:${esc(n)}"><td>${esc(n)}</td><td class="n ${view.flags?f:''}">${esc(v)}${view.flags&&f?(f==='H'?' ↑':' ↓'):''}</td><td class="mut">${esc(r)}</td></tr>`).join('')):none;
    return table(['항목','단위','참고치',...p.labDates],p.labs.map(([n,u,lo,hi,vs])=>`<tr data-k="lab:${n}"><th>${n}</th><td class="mut">${u}</td><td class="mut n">${lo}~${hi}</td>${vs.map(v=>`<td class="n ${flag(v,lo,hi)}">${v==null?'-':v.toLocaleString()}${flag(v,lo,hi)==='H'?' ↑':flag(v,lo,hi)==='L'?' ↓':''}</td>`).join('')}</tr>`).join(''));
  }
  if(tab==='img')return p.imaging&&p.imaging.length?table(['일시','검사','판독'],p.imaging.map((m,i)=>`<tr data-k="img:${i}"><td class="n">${m[0]}</td><td>${m[1]}</td><td>${tx(m[2])}</td></tr>`).join('')):none;
  if(tab==='mar')return table(['약품','용법','투약 기록'],p.mar.map((m,i)=>`<tr data-k="mar:${i}"><td><b>${m[0]}</b></td><td>${tx(m[1])}</td><td>${m[2].map(([t,s])=>`<span class="mono">${t}</span> <span class="st ${s==='예정'?'new':''}">${s}</span>`).join('<br>')}</td></tr>`).join(''));
}
function chartHtml(p){
  const helpWas=view.abbr;if(p.unit&&!A.done)view.abbr=false;
  try{return chartInner(p,helpWas);}finally{view.abbr=helpWas;}
}
function chartInner(p,helpOn){
  const tabs=p.unit?TABS_U:p.basic?TABS_B:TABS_W;
  if(!tabs.some(t=>t[0]===S_.tab))S_.tab=tabs[0][0];
  const t=p.tasks[S_.ti],finding=t.k==='find';
  const count=k=>finding&&A.picks?[...A.picks].filter(x=>TABOF[x.split(':')[0]]===k).length:0;
  return `<section class="chart" aria-label="EMR 차트">
  <div class="banner"><b>${esc(p.name)}</b> <span class="mono">${p.sex}/${p.age} · ${esc(p.bed)}</span> <span class="mut">· 등록번호 SIM-${String(ALL.indexOf(p)+1).padStart(5,'0')} · ${esc(p.dept)}${p.dr?' · '+p.dr:''} · ${esc(p.day)}</span>
    <div class="chips"><span class="chip ${p.allergy!=='NKDA'?'bad':''}">Allergy: ${esc(p.allergy)}</span>${p.code?`<span class="chip">${p.code}</span>`:''}${p.wt?`<span class="chip">${p.wt}kg / ${p.ht}cm</span>`:''}${p.iso&&p.iso!=='-'?`<span class="chip bad">${p.iso}</span>`:''}${p.flags.map(f=>`<span class="chip">${f}</span>`).join('')}${p.now?`<span class="chip">현재 ${p.now}</span>`:''}</div></div>
  <div class="tabs" role="tablist">${tabs.map(([k,l])=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${S_.tab===k}">${l}${count(k)?`<i>${count(k)}</i>`:''}</button>`).join('')}</div>
  <div class="tools"><label><input type="checkbox" id="vFlag" ${view.flags?'checked':''}>이상치 표시 (끄면 실전 난이도)</label><label><input type="checkbox" id="vAbbr" ${helpOn?'checked':''}>용어·약어 도움말 (눌러서 뜻 보기)</label>${p.unit?'<span>용어 문제는 제출한 뒤에 도움말이 열립니다.</span>':''}</div>
  <div class="body ${finding&&!A.done?'pick':''}" id="cbody">${finding&&!A.done?'<div class="hint">근거가 되는 행을 누르면 담깁니다. 여러 탭에서 담을 수 있어요.</div>':''}${tabBody(p,S_.tab)}</div></section>`;
}

/* ---- 문제 ---- */
function initA(t){
  A={done:false};
  if(t.k==='mc')A.opts=shuf(t.opts.map((o,i)=>[o,i===0]));
  if(t.k==='find')A.picks=new Set();
  if(t.k==='order')A.v=t.items.map(()=>null);
  if(t.k==='seq'){A.pool=shuf(t.steps);A.sel=[];}
  if(t.k==='sbar'){A.slots=Object.entries(t.slots).map(([k,v])=>[k,shuf(v.map((s,i)=>[s,i===0]))]);A.v={};}
}
const norm=s=>s.trim().toLowerCase().replace(/\s+/g,' ');
function taskHtml(t){
  let h=`<span class="type">${TYPE[t.k]}</span><p class="q">${md(t.q)}</p>`;
  const d=A.done?'disabled':'';
  if(t.k==='mc')h+=`<div class="opts">${A.opts.map(([o,c],i)=>`<button type="button" data-o="${i}" ${d} class="${A.done?(c?'ok':A.pick===i?'no':''):''}">${md(o)}</button>`).join('')}</div>`;
  if(t.k==='sa'||t.k==='num')h+=`<form class="row" id="f"><input id="in" autocomplete="off" ${t.k==='num'?'inputmode="decimal"':''} placeholder="${t.k==='num'?'숫자 입력 '+(t.unit||''):'답 입력'}" value="${esc(A.val||'')}" ${d}><button class="pri" ${d}>확인</button></form>`;
  if(t.k==='find')h+=`<p class="mut">담은 근거 ${A.picks.size}개</p>${A.done?'':'<div class="row"><button type="button" class="pri" id="sub">근거 제출</button></div>'}`;
  if(t.k==='order')h+=t.items.map(([x,a,w],i)=>`<div class="ord"><b>${tx(x)}</b><div class="row">${['실행','보류','확인'].map(v=>`<button type="button" data-oi="${i}" data-ov="${v}" ${d} class="${A.done?(v===a?'ok':A.v[i]===v?'no':''):A.v[i]===v?'sel':''}">${v==='확인'?'의사 확인':v}</button>`).join('')}</div>${A.done?`<div class="mut">${esc(w)}</div>`:''}</div>`).join('')+(A.done?'':'<div class="row"><button type="button" class="pri" id="sub">판단 제출</button></div>');
  if(t.k==='seq')h+=`<ol>${A.sel.map((s,i)=>`<li class="${A.done?(s===t.steps[i]?'H0':'H'):''}">${esc(s)}${A.done?(s===t.steps[i]?' ✓':' ✗'):''}</li>`).join('')}</ol><div class="opts">${A.pool.filter(s=>!A.sel.includes(s)).map(s=>`<button type="button" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div>${A.done?'':`<div class="row"><button type="button" id="undo">하나 취소</button><button type="button" class="pri" id="sub" ${A.sel.length<t.steps.length?'disabled':''}>순서 제출</button></div>`}`;
  if(t.k==='sbar')h+=A.slots.map(([k,opts])=>`<h4>${k} · ${{S:'상황',B:'배경',A:'사정',R:'권고'}[k]}</h4><div class="opts">${opts.map(([s,c],i)=>`<button type="button" data-sk="${k}" data-si="${i}" ${d} class="${A.done?(c?'ok':A.v[k]===i?'no':''):A.v[k]===i?'sel':''}">${esc(s)}</button>`).join('')}</div>`).join('')+(A.done?'':'<div class="row"><button type="button" class="pri" id="sub">인계하기</button></div>');
  if(t.k==='write')h+=`<textarea id="wr" ${d} placeholder="기록을 입력하세요">${esc(A.val||'')}</textarea>${A.done?'':'<div class="row"><button type="button" class="pri" id="sub">기록 점검</button></div>'}`;
  if(A.done){
    let extra=t.why||'';
    if(t.k==='sa')extra=`모범 답안: ${t.ans}\n${t.why}`;
    if(t.k==='num')extra=`정답: ${t.ans}${t.unit?' '+t.unit:''}\n${t.why}`;
    if(t.k==='seq')extra=`올바른 순서\n${t.steps.map((s,i)=>`${i+1}. ${s}`).join('\n')}\n\n${t.why}`;
    if(t.k==='write')extra=`${t.keys.map(([l,kw])=>(kw.some(w=>norm(A.val).includes(w))?'✓ ':'✗ ')+l).join('\n')}\n\n모범 기록\n${t.model}\n\n(핵심 단어 포함 여부로만 자동 점검합니다. 문장은 모범 기록과 비교해 보세요.)`;
    h+=`<div class="fb ${A.ok?'ok':'no'}" role="status"><b>${A.ok?'정답입니다':'다시 확인해 보세요'}</b>${extra?'\n'+esc(extra):''}</div>`;
  }
  return h;
}
function grade(t){
  if(t.k==='find')return A.picks.size===t.keys.length&&t.keys.every(k=>A.picks.has(k));
  if(t.k==='order')return t.items.every((x,i)=>A.v[i]===x[1]);
  if(t.k==='seq')return t.steps.every((s,i)=>A.sel[i]===s);
  if(t.k==='sbar')return A.slots.every(([k,o])=>A.v[k]!=null&&o[A.v[k]][1]);
  if(t.k==='write')return t.keys.filter(([l,kw])=>kw.some(w=>norm(A.val).includes(w))).length>=t.keys.length-1;
  if(t.k==='num')return Math.abs(parseFloat(A.val.replace(/,/g,''))-t.ans)<=t.tol+1e-9;
  if(t.k==='sa'){const n=norm(A.val);return (t.accept||[]).some(a=>norm(a)===n)||!!(t.req&&t.req.every(g=>g.some(w=>n.includes(w.toLowerCase()))));}
}
function finish(t){
  A.done=true;if(t.k!=='mc')A.ok=grade(t);
  score(TYPE[t.k],A.ok);
  rec[S_.pid+'#'+S_.ti]=A.ok?1:0;store.set('emrsim-rec',rec);
  if(exam)exam.res[exam.n]=A.ok;
  draw();
}
function markFind(t){
  $('cbody').querySelectorAll('[data-k]').forEach(e=>{
    const k=e.dataset.k,on=A.picks.has(k),ans=t.keys.includes(k);
    if(!A.done){e.classList.toggle('picked',on);e.tabIndex=0;}
    else if(ans)e.classList.add(on?'hit':'miss');else if(on)e.classList.add('wrong');
  });
}
function draw(){
  const p=PT[S_.pid];if(S_.ti>=p.tasks.length)S_.ti=0;
  const t=p.tasks[S_.ti];
  if(A.key!==S_.pid+'#'+S_.ti){initA(t);A.key=S_.pid+'#'+S_.ti;}
  const oldList=document.querySelector('.list'),st=oldList?oldList.scrollTop:0;
  const item=q=>{const n=q.tasks.filter((_,i)=>rec[q.id+'#'+i]!==undefined).length;return `<button type="button" class="pt" data-pt="${q.id}" aria-current="${q.id===S_.pid}"><b>${esc(q.name)}</b> <span class="mono mut">${q.sex}/${q.age}</span><small>${esc(q.basic?q.dept:q.title)} · ${n}/${q.tasks.length}</small></button>`;};
  const list=exam?'':`<aside class="list" aria-label="환자 목록"><div class="chsel"><select id="chSel" aria-label="단원 선택"><option value="0">모든 단원</option>${CHAPTERS.map(c=>`<option value="${c.n}" ${S_.ch===c.n?'selected':''}>${c.n}. ${c.name}</option>`).join('')}</select></div>${[['단원별 용어 차트',UNIT],['근무 시나리오 (심화)',WARDS],['단일 차트 (기본)',BASIC]].map(([l,a])=>{const f=a.filter(q=>!S_.ch||q.ch===S_.ch);return f.length?`<h3>${l} ${f.length}명</h3>${f.map(item).join('')}`:'';}).join('')}</aside>`;
  const head=exam?`<div class="row" style="margin:0 0 8px"><b>실전시험 ${exam.n+1} / ${exam.list.length}</b><button type="button" id="quit">그만두기</button></div>`:`<div class="qnum">${p.tasks.map((_,i)=>`<button type="button" data-ti="${i}" aria-current="${i===S_.ti}" class="${rec[p.id+'#'+i]===1?'ok':rec[p.id+'#'+i]===0?'no':''}">${i+1}</button>`).join('')}</div>`;
  const nextLabel=exam?(exam.n+1<exam.list.length?'다음 문제':'결과 보기'):(S_.ti+1<p.tasks.length?'다음 문제':'다음 환자');
  $('app').innerHTML=`<div class="layout" ${exam?'style="grid-template-columns:minmax(0,1fr) minmax(0,420px)"':''}>${list}${chartHtml(p)}<section class="task" aria-label="문제">${head}${taskHtml(t)}<div class="row">${A.done?`<button type="button" class="pri" id="next">${nextLabel} →</button><button type="button" id="redo" ${exam?'hidden':''}>다시 풀기</button>`:''}</div></section></div>`;
  if(exam&&innerWidth<1150)document.querySelector('.layout').style.gridTemplateColumns='minmax(0,1fr)';
  const nl=document.querySelector('.list');if(nl){nl.scrollTop=st;const cur=nl.querySelector('[aria-current=true]');if(cur){const d=cur.getBoundingClientRect().top-nl.getBoundingClientRect().top;if(d<40||d>nl.clientHeight-40)nl.scrollTop+=d-70;}}
  if(t.k==='find')markFind(t);
  if($('chSel'))$('chSel').onchange=e=>{S_.ch=+e.target.value;const f=ALL.find(q=>!S_.ch||q.ch===S_.ch);S_.pid=f.id;S_.ti=0;A={};draw();};
  const app=$('app'),on=(sel,f)=>app.querySelectorAll(sel).forEach(e=>e.onclick=ev=>f(e,ev));
  on('[data-pt]',e=>{S_.pid=e.dataset.pt;S_.ti=0;S_.tab='summary';A={};draw();});
  on('[data-ti]',e=>{S_.ti=+e.dataset.ti;A={};draw();});
  on('[data-tab]',e=>{S_.tab=e.dataset.tab;draw();});
  on('[data-ab]',(e,ev)=>{if(t.k==='find'&&!A.done)return;ev.stopPropagation();showTerm(e.dataset.ab);});
  if(t.k==='find'&&!A.done)on('#cbody [data-k]',e=>{const k=e.dataset.k;A.picks.has(k)?A.picks.delete(k):A.picks.add(k);draw();});
  app.querySelectorAll('#cbody [data-k]').forEach(e=>{e.onkeydown=ev=>{if(ev.key==='Enter')e.click();};});
  $('vFlag').onchange=ev=>{view.flags=ev.target.checked;store.set('emrsim-flags',view.flags);draw();};
  $('vAbbr').onchange=ev=>{view.abbr=ev.target.checked;store.set('emrsim-abbr',view.abbr);draw();};
  on('[data-o]',e=>{A.pick=+e.dataset.o;A.ok=A.opts[A.pick][1];finish(t);});
  on('[data-oi]',e=>{A.v[+e.dataset.oi]=e.dataset.ov;draw();});
  on('[data-s]',e=>{A.sel.push(e.dataset.s);draw();});
  on('#undo',()=>{A.sel.pop();draw();});
  on('[data-sk]',e=>{A.v[e.dataset.sk]=+e.dataset.si;draw();});
  on('#sub',()=>{
    if(t.k==='find'&&!A.picks.size)return toast('차트에서 근거를 먼저 담아 주세요.');
    if(t.k==='order'&&A.v.includes(null))return toast('모든 항목을 판단해 주세요.');
    if(t.k==='sbar'&&Object.keys(A.v).length<4)return toast('S·B·A·R을 모두 골라 주세요.');
    if(t.k==='write'){A.val=$('wr').value;if(!A.val.trim())return toast('기록을 입력해 주세요.');}
    finish(t);
  });
  if($('wr'))$('wr').oninput=ev=>A.val=ev.target.value;
  if($('in'))$('in').oninput=ev=>A.val=ev.target.value;
  if($('f'))$('f').onsubmit=ev=>{ev.preventDefault();if(A.done)return;A.val=$('in').value;if(!A.val.trim())return;if(t.k==='num'&&isNaN(parseFloat(A.val)))return toast('숫자로 입력해 주세요.');finish(t);};
  on('#redo',()=>{A={};draw();});
  on('#quit',()=>go('exam'));
  on('#next',()=>{
    A={};
    if(exam){exam.n++;if(exam.n>=exam.list.length)return examResult();[S_.pid,S_.ti]=exam.list[exam.n];S_.tab='summary';return draw();}
    if(S_.ti+1<p.tasks.length)S_.ti++;else{const f=ALL.filter(q=>!S_.ch||q.ch===S_.ch);S_.pid=f[(f.indexOf(p)+1)%f.length].id;S_.ti=0;S_.tab='summary';}
    draw();
  });
}

/* ---- 랜덤 실전시험 ---- */
const everyTask=()=>ALL.flatMap(p=>p.tasks.map((t,i)=>[p.id,i,t]));
function examHome(){
  $('app').innerHTML=`<div class="card narrow"><h2>랜덤 실전시험</h2><p>전체 ${everyTask().length}문제 중에서 섞어서 출제합니다. 환자 목록 없이 차트와 문제만 보고 풉니다.</p>
  <p><label><input type="checkbox" id="hard" checked> 이상치 표시와 약어 도움말 끄고 풀기</label></p>
  <p><label>출제 범위 <select id="scope"><option value="all">전체</option><option value="u">단원별 용어만</option><option value="w">근무 시나리오만</option><option value="b">단일 차트만</option>${CHAPTERS.map(c=>`<option value="${c.n}">${c.n}. ${c.name}</option>`).join('')}</select></label></p>
  <div class="row">${[10,20,40].map(n=>`<button type="button" class="pri" data-n="${n}">${n}문제 시작</button>`).join('')}</div></div>`;
  $('app').querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{
    const s=$('scope').value,pool=everyTask().filter(([id])=>{const p=PT[id];return s==='all'||(s==='u'?!!p.unit:s==='b'?!!p.basic:s==='w'?!p.unit&&!p.basic:p.ch===+s);});
    startExam(shuf(pool).slice(0,+b.dataset.n),$('hard').checked);
  });
}
function startExam(list,hard){
  exam={list:list.map(x=>[x[0],x[1]]),n:0,res:[],prev:{...view}};
  if(hard){view.flags=false;view.abbr=false;}
  [S_.pid,S_.ti]=exam.list[0];S_.tab='summary';A={};draw();
}
function examResult(){
  const e=exam,right=e.res.filter(Boolean).length;Object.assign(view,e.prev);exam=null;
  $('app').innerHTML=`<div class="card narrow"><h2>${right} / ${e.list.length} 정답 (${Math.round(right/e.list.length*100)}점)</h2>
  <table><tr><th>결과</th><th>환자</th><th>문제</th></tr>${e.list.map(([id,i],n)=>`<tr><td>${e.res[n]?'✓':'✗'}</td><td>${esc(PT[id].name)}</td><td><button type="button" data-j="${id}#${i}">${md(PT[id].tasks[i].q)}</button></td></tr>`).join('')}</table>
  <div class="row"><button type="button" class="pri" id="again">새 시험</button></div></div>`;
  $('again').onclick=examHome;jumps();
}
function jumps(){$('app').querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const [id,i]=b.dataset.j.split('#');S_.mode='ward';S_.pid=id;S_.ti=+i;S_.tab='summary';A={};nav();draw();});}

/* ---- 우선순위 ---- */
let PR=null;
function prio(fresh){
  if(!PR||fresh===true){
    const set=[1,2,3,4].map(l=>pick(ALL.filter(p=>p.acu===l&&!p.unit&&(l!==1||p.basic))));
    PR={set:shuf(set),sel:[],done:false};
  }
  const {set,sel,done}=PR,right=[...set].sort((a,b)=>b.acu-a.acu),ok=done&&sel.every((p,i)=>p===right[i]);
  const brief=p=>{const v=p.basic?p.vs.map(x=>x[0]+' '+x[1]).join(' · '):(r=>`BP ${r[1]}/${r[2]} · HR ${r[3]} · RR ${r[4]} · BT ${r[5]} · SpO2 ${r[6]}%`)(p.vitals.at(-1));return `<b>${esc(p.bed)} ${esc(p.name)}</b> (${p.sex}/${p.age})<br>${esc(p.dx.join(', '))}<br><span class="mut">${esc(p.cc)}</span><br><span class="mono">${esc(v)}</span>`;};
  $('app').innerHTML=`<div class="card narrow"><h2>누구를 먼저 볼까요?</h2><p>담당 환자 4명입니다. <b>먼저 확인해야 하는 순서대로</b> 누르세요.</p>
  <div class="grid">${set.map((p,i)=>{const n=sel.indexOf(p);return `<button type="button" data-i="${i}" class="${done?(right[n]===p?'ok':'no'):n>=0?'sel':''}" ${done?'disabled':''}>${n>=0?`<span class="type">${n+1}순위</span><br>`:''}${brief(p)}</button>`;}).join('')}</div>
  ${done?prioWhy(right,sel,ok):''}
  <div class="row"><button type="button" id="clr" ${done?'disabled':''}>다시 고르기</button><button type="button" class="pri" id="nw">새 환자 4명</button></div></div>`;
  $('app').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const p=set[+b.dataset.i];if(sel.includes(p))return;sel.push(p);if(sel.length===4){PR.done=true;score('우선순위',sel.every((q,i)=>q===right[i]));}prio();});
  $('clr').onclick=()=>{PR.sel=[];prio();};$('nw').onclick=()=>prio(true);
}

const LEVEL=['','안정','주의','긴급','즉시'];
const LEVEL_MEAN=['','정기 확인과 교육으로 충분','지금은 버티지만 수 시간 안에 확인','곧 나빠질 수 있어 바로 확인','생명·장기가 지금 위험'];
function prioWhy(right,sel,ok){
  return `<div class="fb ${ok?'ok':'no'}"><b>${ok?'정확합니다':'권장 순서와 이유'}</b></div>`+right.map((p,i)=>{
    const [axis,ev,late,act]=WHY[p.id],mine=sel.indexOf(p)+1,next=right[i+1];
    return `<div class="ord" style="margin-top:8px;white-space:normal"><b>${i+1}순위 · ${esc(p.name)}</b> <span class="chip ${p.acu>2?'bad':''}">${LEVEL[p.acu]}</span> <span class="type">${axis}</span> <span class="mut">내 선택: ${mine}순위</span>
    <div><b>근거</b> ${esc(ev)}</div><div><b>늦어지면</b> ${esc(late)}</div><div><b>먼저 할 일</b> ${esc(act)}</div>
    ${next?`<div class="hint" style="margin:6px 0 0">${esc(next.name)}보다 먼저인 이유: 이 환자는 “${LEVEL_MEAN[p.acu]}”, ${esc(next.name)}은(는) “${LEVEL_MEAN[next.acu]}” 단계입니다.</div>`:''}</div>`;
  }).join('')+`<div class="pre" style="margin-top:8px"><b>우선순위 판단 순서</b>
1. A 기도: stridor, 목 부기
2. B 호흡: RR·SpO2 악화, 호흡억제
3. C 순환: 저혈압·빈맥, 출혈, 위험한 부정맥
4. D 의식: 의식 저하, 저혈당, 뇌압 상승
5. 같은 축이면 지금 불안정한 환자, 빠르게 나빠지는 환자 먼저
6. 안정된 환자의 투약·검사·교육은 그다음
이 순서는 기계적인 규칙이 아닙니다. 시간 제한이 있는 뇌졸중이나 사지 허혈은 활력징후가 괜찮아도 앞당깁니다.</div>`;
}

/* ---- 계산 (무한 생성) ---- */
const GEN=[
['수액 속도 mL/hr',()=>{const h=pick([4,5,8,10,12]),r=pick([50,60,75,80,100,125]);return{q:`NS ${h*r}mL를 ${h}시간 동안 주입합니다. 몇 mL/hr?`,a:r,t:0,w:`${h*r} ÷ ${h} = ${r}`};}],
['점적 gtt/min',()=>{const v=pick([500,1000]),h=pick([4,6,8,10,12]),x=v*20/(h*60);return{q:`${v}mL를 ${h}시간에 주입합니다. 20gtt/mL 세트의 분당 방울수는? (반올림)`,a:Math.round(x),t:0,w:`${v} × 20 ÷ ${h*60} = ${x.toFixed(1)}`};}],
['헤파린 주입속도',()=>{const u=rnd(600,1600,100);return{q:`Heparin 25,000units/500mL. 처방 ${u}units/hr는 몇 mL/hr?`,a:u/50,t:0,w:`농도 50units/mL → ${u} ÷ 50 = ${u/50}`};}],
['주사 용량 mL',()=>{const [n,mg,ml]=pick([['Furosemide',20,2],['Ketorolac',30,1],['Gentamicin',80,2],['Morphine',10,1],['Metoclopramide',10,2]]),f=pick([.5,.75,1.5,2]),d=mg*f;return{q:`${n} ${mg}mg/${ml}mL 앰플. 처방 ${d}mg은 몇 mL?`,a:+(ml*f).toFixed(2),t:.01,w:`${d} ÷ ${mg} × ${ml} = ${+(ml*f).toFixed(2)}`};}],
['소아 체중 용량',()=>{const w=rnd(8,30),d=pick([10,15]),mg=w*d;return{q:`체중 ${w}kg 소아, Acetaminophen ${d}mg/kg. 시럽 32mg/mL로 몇 mL? (소수 첫째 자리)`,a:+(mg/32).toFixed(1),t:.051,w:`${w} × ${d} = ${mg}mg → ${mg} ÷ 32 = ${(mg/32).toFixed(2)}mL`};}],
['I/O 밸런스',()=>{const o=rnd(200,900,50),iv=rnd(500,1500,100),u=rnd(300,1800,50),dr=rnd(0,300,20),vo=rnd(0,200,50),a=o+iv-u-dr-vo;return{q:`경구 ${o}, IV ${iv}, 소변 ${u}, 배액 ${dr}, 구토 ${vo}mL. I/O 밸런스는? (음수는 -)`,a,t:0,w:`(${o}+${iv}) − (${u}+${dr}+${vo}) = ${a}`};}],
['시간당 소변량',()=>{const w=rnd(45,90),h=pick([4,6,8]),u=rnd(80,600,10),x=u/w/h;return{q:`${w}kg 환자의 ${h}시간 소변량이 ${u}mL입니다. mL/kg/hr는? (소수 둘째 자리)`,a:+x.toFixed(2),t:.011,w:`${u} ÷ ${w} ÷ ${h} = ${x.toFixed(2)} (0.5 미만이면 핍뇨)`};}],
['GCS 점수',()=>{const E=[['자발적으로 눈을 뜬다',4],['부르면 눈을 뜬다',3],['통증 자극에 눈을 뜬다',2],['눈을 뜨지 않는다',1]],V=[['지남력이 있다',5],['혼돈된 대화',4],['부적절한 단어',3],['이해 불가한 소리',2],['소리 없음',1]],Mo=[['명령에 따른다',6],['통증 부위를 가리킨다',5],['통증에 회피한다',4],['이상 굴곡',3],['이상 신전',2],['반응 없음',1]],e=pick(E),v=pick(V),m=pick(Mo);return{q:`${e[0]} / ${v[0]} / ${m[0]}. GCS 총점은?`,a:e[1]+v[1]+m[1],t:0,w:`E${e[1]} + V${v[1]} + M${m[1]}`};}],
['NEWS2 점수',()=>{const R=pick([[8,3],[10,1],[16,0],[22,2],[27,3]]),O=pick([[90,3],[93,2],[95,1],[98,0]]),air=pick([['산소 사용',2],['실내공기',0]]),B=pick([[88,3],[96,2],[106,1],[128,0],[224,3]]),H=pick([[38,3],[48,1],[76,0],[104,1],[120,2],[138,3]]),C=pick([['명료',0],['새로운 혼돈',3]]),T=pick([[34.8,3],[35.6,1],[37.0,0],[38.5,1],[39.4,2]]);const p=[R,O,air,B,H,C,T].map(x=>x[1]);return{q:`RR ${R[0]}, SpO2 ${O[0]}%(scale 1), ${air[0]}, SBP ${B[0]}, HR ${H[0]}, 의식 ${C[0]}, BT ${T[0]}. NEWS2 총점은?`,a:p.reduce((x,y)=>x+y),t:0,w:`RR ${p[0]} + SpO2 ${p[1]} + 산소 ${p[2]} + SBP ${p[3]} + HR ${p[4]} + 의식 ${p[5]} + BT ${p[6]}`};}]
];
let CQ=null;
function calc(type){
  if(typeof type==='number'||!CQ){const sel=typeof type==='number'?type:-1,g=sel<0?pick(GEN):GEN[sel];CQ={sel,name:g[0],...g[1](),done:false,val:''};}
  const c=CQ;
  $('app').innerHTML=`<div class="card narrow"><div class="row" style="margin-top:0"><label>유형 <select id="ct"><option value="-1">랜덤</option>${GEN.map((g,i)=>`<option value="${i}" ${c.sel===i?'selected':''}>${g[0]}</option>`).join('')}</select></label></div>
  <p><span class="type">${c.name}</span></p><p class="q">${c.q}</p>
  <form class="row" id="cf"><input id="ci" inputmode="decimal" autocomplete="off" value="${esc(c.val)}" ${c.done?'disabled':''} placeholder="숫자 입력"><button class="pri" ${c.done?'disabled':''}>확인</button><button type="button" id="cn">다음 문제</button></form>
  ${c.done?`<div class="fb ${c.ok?'ok':'no'}"><b>${c.ok?'정답입니다':'정답: '+c.a}</b>\n${c.w}</div>`:''}</div>`;
  $('ct').onchange=e=>calc(+e.target.value);$('cn').onclick=()=>calc(c.sel);
  $('cf').onsubmit=e=>{e.preventDefault();const v=$('ci').value,n=parseFloat(v.replace(/,/g,''));if(c.done||isNaN(n))return toast('숫자를 입력해 주세요.');c.val=v;c.done=true;c.ok=Math.abs(n-c.a)<=c.t+1e-9;score('계산 훈련',c.ok);calc();$('cn').focus();};
  if(!c.done)$('ci').focus();
}

/* ---- 약어 드릴 ---- */
let AB=null;
function abbr(fresh){
  if(!AB||fresh===true){const keys=Object.keys(ABBR),k=pick(keys),rev=Math.random()<.5,others=shuf(keys.filter(x=>x!==k&&ABBR[x]!==ABBR[k])).slice(0,3);AB={k,rev,opts:shuf([k,...others]),sel:null};}
  const a=AB,done=a.sel!==null;
  $('app').innerHTML=`<div class="card narrow"><span class="type">약어 드릴 · ${Object.keys(ABBR).length}개</span><p class="q">${a.rev?`“${ABBR[a.k]}”에 해당하는 약어는?`:`차트의 <code>${a.k}</code>는 무슨 뜻일까요?`}</p>
  <div class="opts">${a.opts.map(o=>`<button type="button" data-v="${o}" ${done?'disabled':''} class="${done?(o===a.k?'ok':o===a.sel?'no':''):''}">${a.rev?o:ABBR[o]}</button>`).join('')}</div>
  <div class="row"><button type="button" class="pri" id="an">다음 약어</button></div></div>`;
  $('app').querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{a.sel=b.dataset.v;score('약어 드릴',a.sel===a.k);abbr();$('an').focus();});
  $('an').onclick=()=>abbr(true);
}

/* ---- 단원별 용어 ---- */
const U={ch:1,kind:'mean',q:null};
const KINDS=[['mean','용어 → 뜻'],['word','뜻 → 용어 (철자 쓰기)'],['part','어근·접사'],['list','용어 목록']];
function unit(fresh){
  const c=CHAPTERS[U.ch-1];
  if(U.kind!=='list'&&(!U.q||fresh===true)){
    const pool=U.kind==='part'?c.e:c.t,key=U.ch+U.kind;
    if(U.key!==key||!U.left.length){U.key=key;U.left=shuf(pool);}
    const it=U.left.pop();
    U.q={it,opts:shuf([it,...shuf(pool.filter(x=>x[1]!==it[1])).slice(0,3)]),done:false,val:''};
  }
  const q=U.q;
  let body='';
  if(U.kind==='list')body=`<h4>의학용어 ${c.t.length}개</h4><table><tr><th>용어</th><th>뜻</th></tr>${c.t.map(([w,m])=>`<tr><td>${w}</td><td>${m}</td></tr>`).join('')}</table><h4>어근·접두사·접미사</h4><table><tr><th>요소</th><th>뜻</th></tr>${c.e.map(([w,m])=>`<tr><td class="mono">${w}</td><td>${m}</td></tr>`).join('')}</table>`;
  else{
    const [w,m]=q.it,spell=U.kind==='word';
    body=`<p class="mut">이번 묶음에서 남은 문제 ${U.left.length}개</p><p class="q">${spell?`“${m}”을(를) 영어 의학용어로 쓰세요.`:`<code>${w}</code>의 뜻은?`}</p>`+
    (spell?`<form class="row" id="uf"><input id="ui" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(q.val)}" ${q.done?'disabled':''} placeholder="첫 글자: ${w[0]}"><button class="pri" ${q.done?'disabled':''}>확인</button></form>`
    :`<div class="opts">${q.opts.map((o,i)=>`<button type="button" data-u="${i}" ${q.done?'disabled':''} class="${q.done?(o===q.it?'ok':q.pick===i?'no':''):''}">${o[1]}</button>`).join('')}</div>`)+
    (q.done?`<div class="fb ${q.ok?'ok':'no'}"><b>${q.ok?'정답입니다':'다시 외워 두세요'}</b>\n${w} = ${m}</div>`:'')+
    `<div class="row"><button type="button" class="pri" id="un">다음 문제</button></div>`;
  }
  $('app').innerHTML=`<div class="card narrow"><div class="row" style="margin-top:0"><select id="uc" aria-label="단원">${CHAPTERS.map(x=>`<option value="${x.n}" ${x.n===U.ch?'selected':''}>${x.n}. ${x.name}</option>`).join('')}</select><button type="button" id="ug">이 단원 차트 4개 해독하기 →</button></div>
  <div class="row">${KINDS.map(([k,l])=>`<button type="button" data-kd="${k}" class="${U.kind===k?'sel':''}">${l}</button>`).join('')}</div>${body}</div>`;
  const on=(s,f)=>$('app').querySelectorAll(s).forEach(e=>e.onclick=()=>f(e));
  $('uc').onchange=e=>{U.ch=+e.target.value;U.q=null;unit(true);};
  on('#ug',()=>{S_.mode='ward';S_.ch=U.ch;S_.pid='u'+U.ch;S_.ti=0;A={};nav();draw();});
  on('[data-kd]',e=>{U.kind=e.dataset.kd;U.q=null;unit(true);});
  const done=ok=>{q.done=true;q.ok=ok;score('단원별 용어',ok);unit();$('un').focus();};
  on('[data-u]',e=>{q.pick=+e.dataset.u;done(q.opts[q.pick]===q.it);});
  on('#un',()=>unit(true));
  if($('uf')){$('uf').onsubmit=e=>{e.preventDefault();q.val=$('ui').value;if(q.done||!q.val.trim())return;done(norm(q.val)===q.it[0].toLowerCase());};if(!q.done)$('ui').focus();}
}

/* ---- 위험단서 / SBAR 조립 / 투약시간표 ---- */
const deck={};
function card(name,arr,fresh){if(!deck[name]||fresh)deck[name]={d:shuf(arr),i:0};return deck[name];}
function step(name,arr,render){const D=deck[name];D.i++;D.st=null;if(D.i>=D.d.length){deck[name]=null;}render();}
function spot(){
  const D=card('spot',SPOT_CASES),c=D.d[D.i],s=D.st||(D.st={f:new Set(),done:false,items:shuf(c.items)});
  const need=s.items.filter(x=>x.danger).length;
  $('app').innerHTML=`<div class="card narrow"><span class="type">위험단서 ${D.i+1}/${D.d.length}</span><p class="q">${esc(c.pt)} · ${esc(c.dx)}</p><p><span class="chip ${c.allergy!=='NKDA'?'bad':''}">Allergy: ${esc(c.allergy)}</span></p><p>위험한 항목 <b>${need}개</b>를 골라 제출하세요.</p>
  <div class="opts">${s.items.map((x,i)=>`<button type="button" data-i="${i}" ${s.done?'disabled':''} class="${s.done?(x.danger?'ok':s.f.has(i)?'no':''):s.f.has(i)?'sel':''}">${esc(x.text)}${s.done&&x.danger?`<br><small>→ ${esc(x.why)}${s.f.has(i)?'':' (놓침)'}</small>`:''}</button>`).join('')}</div>
  ${s.done?`<div class="fb ${s.ok?'ok':'no'}">${esc(c.action)}</div>`:''}<div class="row">${s.done?'<button type="button" class="pri" id="nx">다음 →</button>':'<button type="button" class="pri" id="sub">제출</button>'}</div></div>`;
  $('app').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;s.f.has(i)?s.f.delete(i):s.f.add(i);spot();});
  if($('sub'))$('sub').onclick=()=>{s.done=true;s.ok=s.f.size===need&&s.items.every((x,i)=>!x.danger||s.f.has(i));score('위험단서',s.ok);spot();};
  if($('nx'))$('nx').onclick=()=>step('spot',SPOT_CASES,spot);
}
const SBAR_POOL=()=>[
  ...UNIT.map(u=>({ch:u.ch,title:`${u.ch}과 · ${u.disease}`,brief:u.note,sb:u.sb})),
  ...SBAR_CASES.map(c=>({ch:0,title:c.title,brief:c.brief,sb:SB.map(k=>c.lines[k])}))];
const SKIND=[['rand','섞어서'],['order','순서 조립'],['mix','다른 환자 문장 가려내기'],['type','S·B·A·R 분류'],['write','직접 작성']];
const SNAME={S:'S · 상황',B:'B · 배경',A:'A · 사정',R:'R · 권고'};
const SB_={kind:'rand',ch:'all',q:null,left:[],key:null};
function sbarNew(){
  if(SB_.key!==SB_.ch||!SB_.left.length){SB_.key=SB_.ch;SB_.left=shuf(SBAR_POOL().filter(c=>SB_.ch==='all'||c.ch===+SB_.ch));}
  const c=SB_.left.pop(),kind=SB_.kind==='rand'?pick(['order','mix','type','write']):SB_.kind;
  const q={c,kind,done:false,sel:[],val:''};
  const lines=c.sb.map((t,i)=>({t,k:SB[i],mine:true}));
  if(kind==='order')q.pool=shuf(lines);
  if(kind==='mix'){
    const same=SBAR_POOL().filter(x=>x.title!==c.title&&x.ch===c.ch),other=pick(same);
    q.pool=shuf([...lines,...other.sb.map((t,i)=>({t,k:SB[i],mine:false}))]);
  }
  if(kind==='type'){q.pool=shuf(lines);q.v={};}
  SB_.q=q;
}
function sbar(fresh){
  if(!SB_.q||fresh===true)sbarNew();
  const q=SB_.q,c=q.c,d=q.done?'disabled':'';
  const model=SB.map((k,i)=>k+': '+esc(c.sb[i])).join('\n');
  let body='';
  if(q.kind==='order'||q.kind==='mix'){
    body=`<p>${q.kind==='mix'?'두 환자의 문장이 섞여 있습니다. <b>이 환자의 문장 4개</b>만':'문장을'} <b>S → B → A → R 순서</b>로 누르세요.</p>
    <ol>${q.sel.map(i=>`<li>${esc(q.pool[i].t)}</li>`).join('')}</ol><div class="opts">${q.pool.map((x,i)=>q.sel.includes(i)?'':`<button type="button" data-p="${i}" ${d}>${esc(x.t)}</button>`).join('')}</div>`;
  }else if(q.kind==='type'){
    body=`<p>각 문장이 S·B·A·R 중 어디에 해당하는지 고르세요.</p>${q.pool.map((x,i)=>`<div class="ord">${esc(x.t)}<div class="row">${SB.map(k=>`<button type="button" data-ti2="${i}" data-tk="${k}" ${d} class="${q.done?(k===x.k?'ok':q.v[i]===k?'no':''):q.v[i]===k?'sel':''}">${k}</button>`).join('')}</div></div>`).join('')}`;
  }else{
    body=`<p>차트를 읽고 SBAR를 직접 작성하세요.</p>${SB.map((k,i)=>`<h4>${SNAME[k]}</h4><textarea id="sw${i}" data-w="${i}" style="min-height:56px" ${d}>${esc(q.val[i]||'')}</textarea>`).join('')}`;
  }
  const btns=q.done?'<button type="button" class="pri" id="snext">다음 인계 →</button>'
    :q.kind==='type'?'<button type="button" class="pri" id="sgo">제출</button>'
    :q.kind==='write'?'<button type="button" class="pri" id="sgo">모범 답안과 비교</button>'
    :'<button type="button" id="sundo">하나 취소</button>';
  let fb='';
  if(q.done){
    if(q.kind==='write')fb=`<div class="fb"><b>모범 SBAR</b>\n${model}\n\n스스로 점검: 환자 식별·문제 / 관련 과거력 / 수치와 판단 / 구체적인 요청이 모두 있나요?</div>${q.ok===undefined?'<div class="row"><button type="button" data-self="1">네, 모두 담았어요</button><button type="button" data-self="0">빠진 것이 있어요</button></div>':''}`;
    else fb=`<div class="fb ${q.ok?'ok':'no'}"><b>${q.ok?'정확합니다':'모범 SBAR'}</b>\n${model}</div>`;
  }
  $('app').innerHTML=`<div class="card narrow"><div class="row" style="margin-top:0"><select id="sch" aria-label="계통"><option value="all">모든 계통 (섞어서)</option>${CHAPTERS.map(x=>`<option value="${x.n}" ${SB_.ch===String(x.n)?'selected':''}>${x.n}. ${x.name}</option>`).join('')}</select></div>
  <div class="row">${SKIND.map(([k,l])=>`<button type="button" data-sm="${k}" class="${SB_.kind===k?'sel':''}">${l}</button>`).join('')}</div>
  <p><span class="type">${SKIND.find(x=>x[0]===q.kind)[1]}</span> <span class="mut">남은 사례 ${SB_.left.length}개</span></p><p class="q">${esc(c.title)}</p><div class="pre">${esc(c.brief)}</div>${body}${fb}<div class="row">${btns}<button type="button" id="sskip" ${q.done?'hidden':''}>건너뛰기</button></div></div>`;
  const on=(sel,f)=>$('app').querySelectorAll(sel).forEach(e=>e.onclick=()=>f(e));
  const finishS=ok=>{q.done=true;q.ok=ok;score('SBAR',ok);sbar();};
  $('sch').onchange=e=>{SB_.ch=e.target.value;sbar(true);};
  on('[data-sm]',e=>{SB_.kind=e.dataset.sm;sbar(true);});
  on('#snext',()=>sbar(true));on('#sskip',()=>sbar(true));
  on('[data-p]',e=>{q.sel.push(+e.dataset.p);if(q.sel.length===4)return finishS(q.sel.every((p,i)=>q.pool[p].mine&&q.pool[p].k===SB[i]));sbar();});
  on('#sundo',()=>{q.sel.pop();sbar();});
  on('[data-ti2]',e=>{q.v[+e.dataset.ti2]=e.dataset.tk;sbar();});
  $('app').querySelectorAll('[data-w]').forEach(e=>e.oninput=()=>{q.val=q.val||[];q.val[+e.dataset.w]=e.value;});
  on('#sgo',()=>{
    if(q.kind==='type'){if(Object.keys(q.v).length<4)return toast('네 문장을 모두 분류해 주세요.');return finishS(q.pool.every((x,i)=>q.v[i]===x.k));}
    if(![0,1,2,3].every(i=>(q.val[i]||'').trim()))return toast('S·B·A·R 네 칸을 모두 작성해 주세요.');
    q.done=true;sbar();
  });
  on('[data-self]',e=>{q.ok=e.dataset.self==='1';score('SBAR',q.ok);sbar();});
}
function mar(){
  const D=card('mar',MAR_CASES),c=D.d[D.i],s=D.st||(D.st={sel:new Set(),done:false});
  const hh=h=>String(h).padStart(2,'0')+':00';
  $('app').innerHTML=`<div class="card narrow"><span class="type">투약시간표 ${D.i+1}/${D.d.length}</span><p class="q mono">${esc(c.order)}</p><p class="mut">${esc(c.tip)}</p>
  <div class="hours">${Array.from({length:24},(_,h)=>{const on=s.sel.has(h),an=c.ans.includes(h);return `<button type="button" data-h="${h}" ${s.done?'disabled':''} class="${s.done?(an?(on?'ok':'sel'):on?'no':''):on?'sel':''}">${hh(h)}</button>`;}).join('')}</div>
  ${s.done?`<div class="fb ${s.ok?'ok':'no'}"><b>${s.ok?'정확합니다':'정답 시간'}</b>\n${esc(c.explain)}</div>`:''}
  <div class="row">${s.done?'<button type="button" class="pri" id="nx">다음 →</button>':'<button type="button" class="pri" id="sub">확인</button>'}</div></div>`;
  $('app').querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const h=+b.dataset.h;s.sel.has(h)?s.sel.delete(h):s.sel.add(h);mar();});
  if($('sub'))$('sub').onclick=()=>{if(!s.sel.size)return toast('시간을 골라 주세요.');s.done=true;s.ok=s.sel.size===c.ans.length&&c.ans.every(h=>s.sel.has(h));score('투약시간표',s.ok);mar();};
  if($('nx'))$('nx').onclick=()=>step('mar',MAR_CASES,mar);
}

/* ---- 오답·기록 ---- */
function review(){
  const wrong=Object.entries(rec).filter(([k,v])=>v===0).map(([k])=>k.split('#')).filter(([id,i])=>PT[id]&&PT[id].tasks[i]);
  const rows=Object.entries(tally).map(([k,[r,n]])=>`<tr><td>${k}</td><td class="n">${r} / ${n}</td><td class="n ${r/n<.7?'H':''}">${Math.round(r/n*100)}%</td></tr>`).join('');
  $('app').innerHTML=`<div class="card narrow"><h2>유형별 정답률</h2>${rows?`<table><tr><th>유형</th><th>정답</th><th>정답률</th></tr>${rows}</table>`:'<p class="mut">아직 푼 문제가 없습니다.</p>'}
  <h2>오답 ${wrong.length}개</h2>${wrong.length?`<div class="row"><button type="button" class="pri" id="rw">오답만 다시 풀기</button></div><div class="opts" style="margin-top:8px">${wrong.map(([id,i])=>`<button type="button" data-j="${id}#${i}"><b>${esc(PT[id].name)}</b> · ${md(PT[id].tasks[i].q)}</button>`).join('')}</div>`:'<p class="mut">틀린 차트 문제가 여기에 모입니다.</p>'}
  <div class="row"><button type="button" id="reset">학습 기록 초기화</button></div></div>`;
  jumps();
  if($('rw'))$('rw').onclick=()=>startExam(shuf(wrong.map(([id,i])=>[id,+i])),false);
  let armed=false;$('reset').onclick=e=>{if(!armed){armed=true;e.target.textContent='한 번 더 누르면 모두 지워집니다';return;}rec={};tally={};store.set('emrsim-rec',rec);store.set('emrsim-tally',tally);review();};
}

/* ---- 테마 & 시작 ---- */
const root=document.documentElement;
function theme(t,p){root.dataset.theme=t;root.dataset.pastel=p;store.set('emrsim-theme',[t,p]);$('themeBtn').textContent=t==='dark'?'라이트':'다크';document.querySelectorAll('.sw').forEach(s=>s.setAttribute('aria-pressed',s.dataset.p===p));}
theme(...store.get('emrsim-theme',['light','lavender']));
$('themeBtn').onclick=()=>theme(root.dataset.theme==='dark'?'light':'dark',root.dataset.pastel);
document.querySelectorAll('.sw').forEach(s=>s.onclick=()=>theme(root.dataset.theme,s.dataset.p));
function start(d){if(d.real)RC.id=d.real;if(d.pid&&PT[d.pid])Object.assign(S_,{pid:d.pid,tab:d.tab,ti:d.ti});go(MODES.some(m=>m[0]===d.mode)?d.mode:'ward');}
window.claude?.hot?.snapshot(()=>({mode:S_.mode,pid:S_.pid,tab:S_.tab,ti:S_.ti,real:RC.id}));
/* 뒤에 오는 스크립트(용어사전·단어장)까지 읽은 뒤 시작 */
const boot=()=>{window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',boot):boot();
