/* 내 단어장 */
const WS={view:'list',q:'',card:null,open:false,quiz:null};
const NORMAL=[['BP','수축기 90~120 / 이완기 60~80 mmHg'],['HR','60~100회/분 (신생아 120~160)'],['RR','12~20회/분 (신생아 30~60)'],['BT','36.0~37.5℃'],['SpO2','95~100% (COPD 목표 88~92%)'],['BST','공복 70~100 mg/dL'],['UO','0.5 mL/kg/h 이상'],['WBC','4~10 ×10³/µL'],['Hb','남 13~17 · 여 12~16 g/dL'],['PLT','150~400 ×10³/µL'],['Na','135~145 mEq/L'],['K','3.5~5.1 mEq/L'],['Ca','8.6~10.2 mg/dL'],['Cr','약 0.6~1.2 mg/dL'],['INR','0.8~1.2'],['pH','7.35~7.45'],['PaCO2','35~45 mmHg'],['PaO2','80~100 mmHg'],['HCO3','22~26 mEq/L'],['Lactate','2 mmol/L 미만']];
function words_(){return Object.entries(words()).sort((a,b)=>b[1].at-a[1].at);}
function wordsView(){
  const mine=words_(),unknown=mine.filter(x=>!x[1].known);
  const tabs=[['list',`내 단어 ${mine.length}`],['card','암기 카드'],['quiz','4지선다'],['dict','전체 용어사전'],['normal','정상 수치']];
  let body='';
  if(WS.view==='list')body=`${mine.length?`<div class="scroll"><table><tr><th>용어</th><th>뜻 / 메모</th><th>외움</th><th></th></tr>${mine.map(([k,v])=>`<tr class="${v.known?'mut':''}"><td><b>${esc(k)}</b></td><td>${esc(v.ko)}${v.ex?`<br><small class="mut">${esc(v.ex)}</small>`:''}<input data-memo="${esc(k)}" placeholder="메모" value="${esc(v.memo||'')}"></td><td><input type="checkbox" data-known="${esc(k)}" ${v.known?'checked':''} aria-label="${esc(k)} 외움"></td><td><button type="button" data-del="${esc(k)}">삭제</button></td></tr>`).join('')}</table></div><div class="row"><button type="button" id="wexp">목록을 글로 뽑기</button></div><textarea id="wout" hidden readonly style="min-height:140px;margin-top:8px"></textarea>`:'<p>아직 담은 단어가 없습니다. 차트의 <u>밑줄 친 단어</u>를 누르고 “외울 단어로 담기”를 선택하세요.</p>'}
    <h4>직접 추가</h4><form id="wadd"><div class="row" style="margin-top:0"><input id="wk" placeholder="용어" style="flex:1 1 120px"><input id="wv" placeholder="뜻" style="flex:2 1 180px"><button class="pri">추가</button></div></form>`;
  if(WS.view==='card'){
    const pool=unknown.length?unknown:[];
    if(!pool.length)body=`<p>${mine.length?'담은 단어를 모두 외웠습니다. “내 단어”에서 체크를 풀면 다시 볼 수 있어요.':'먼저 단어를 담아 주세요.'}</p>`;
    else{if(!pool.some(x=>x[0]===WS.card)){WS.card=pick(pool)[0];WS.open=false;}const v=words()[WS.card];
      body=`<p class="mut">남은 단어 ${pool.length}개</p><div class="fcard"><b>${esc(WS.card)}</b>${WS.open?`<p>${esc(v.ko)}</p><small>${esc(v.ex||'')}${v.memo?'<br>메모: '+esc(v.memo):''}</small>`:''}</div><div class="row">${WS.open?'<button type="button" class="pri" id="cyes">외웠어요</button><button type="button" id="cno">아직이요</button>':'<button type="button" class="pri" id="cshow">뜻 보기</button>'}</div>`;}
  }
  if(WS.view==='quiz'){
    if(mine.length<4)body='<p>4개 이상 담으면 퀴즈를 풀 수 있습니다.</p>';
    else{if(!WS.quiz||!words()[WS.quiz.k]){const [k]=pick(unknown.length?unknown:mine);WS.quiz={k,opts:shuf([k,...shuf(mine.map(x=>x[0]).filter(x=>x!==k)).slice(0,3)]),sel:null};}
      const q=WS.quiz,v=words()[q.k];
      body=`<p class="q">“${esc(v.ko)}”에 해당하는 용어는?</p><div class="opts">${q.opts.map(o=>`<button type="button" data-o="${esc(o)}" class="${q.sel?(o===q.k?'ok':o===q.sel?'no':''):''}">${esc(o)}</button>`).join('')}</div>${q.sel?'<div class="row"><button type="button" class="pri" id="qn">다음 문제</button></div>':''}`;}
  }
  if(WS.view==='dict'){
    const q=WS.q.toLowerCase(),seen=new Set(),hit=Object.entries(GLOSS).filter(([k,d])=>(k+' '+d.ko+' '+d.ex).toLowerCase().includes(q)&&!seen.has(d.main)&&seen.add(d.main));
    body=`<input id="dq" placeholder="용어·병명·약 이름 검색" value="${esc(WS.q)}"><p class="mut">${hit.length}개${hit.length>60?' 중 60개 표시':''} · 누르면 설명이 열립니다</p><div id="dl">${hit.slice(0,60).map(([,d])=>`<button type="button" class="dchip" data-ab="${esc(d.main)}">${words()[d.main]?'★ ':''}<b>${esc(d.main)}</b> <small>${esc(d.ko)}</small></button>`).join('')}</div>`;
  }
  if(WS.view==='normal')body=`<table><tr><th>항목</th><th>성인 일반 참고범위</th></tr>${NORMAL.map(([k,v])=>`<tr><td>${tx(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table><p class="mut">검사실·환자 상태에 따라 다릅니다. 병원 참고치를 우선하세요.</p>`;
  $('app').innerHTML=`<section class="card"><div class="row" style="margin-top:0">${tabs.map(([k,l])=>`<button type="button" data-wv="${k}" class="${WS.view===k?'sel':''}">${l}</button>`).join('')}</div>${body}</section>`;
  const on=(q,f)=>$('app').querySelectorAll(q).forEach(e=>e.onclick=()=>f(e));
  const upd=f=>{const x=words();f(x);saveWords(x);};
  on('[data-wv]',e=>{WS.view=e.dataset.wv;WS.quiz=null;wordsView();});
  $('app').querySelectorAll('[data-memo]').forEach(e=>e.oninput=()=>upd(x=>x[e.dataset.memo].memo=e.value));
  $('app').querySelectorAll('[data-known]').forEach(e=>e.onchange=()=>{upd(x=>x[e.dataset.known].known=e.checked);wordsView();});
  on('[data-del]',e=>{upd(x=>delete x[e.dataset.del]);wordsView();});
  on('#wexp',()=>{const o=$('wout');o.hidden=false;o.value=words_().map(([k,v])=>`${k}\t${v.ko}${v.memo?'\t'+v.memo:''}`).join('\n');o.select();});
  if($('wadd'))$('wadd').onsubmit=ev=>{ev.preventDefault();const k=$('wk').value.trim(),v=$('wv').value.trim()||(glookup(k)||{}).ko;if(!k||!v)return toast('용어와 뜻을 적어 주세요.');upd(x=>x[k]={ko:v,ex:(glookup(k)||{}).ex||'',memo:'',known:false,at:Date.now()});wordsView();};
  on('#cshow',()=>{WS.open=true;wordsView();});
  on('#cyes',()=>{upd(x=>x[WS.card].known=true);WS.card=null;wordsView();});
  on('#cno',()=>{WS.card=null;WS.open=false;wordsView();});
  on('[data-o]',e=>{if(WS.quiz.sel)return;WS.quiz.sel=e.dataset.o;score('단어장 퀴즈',WS.quiz.sel===WS.quiz.k);wordsView();});
  on('#qn',()=>{WS.quiz=null;wordsView();});
  if($('dq'))$('dq').oninput=e=>{WS.q=e.target.value;const at=e.target.selectionStart;wordsView();$('dq').focus();$('dq').setSelectionRange(at,at);};
}
