/* 케이스 리포트 연습: 자료수집 → 간호진단 → 목표 → 계획·근거 → 수행 → 평가 */
const CRDX={};
`
r1|가스교환 장애 r/t 폐포의 염증성 삼출물|24시간 이내 SpO2 94% 이상, RR 20회 이하를 유지한다.
r2|급성 통증 r/t 심근 허혈|30분 이내 흉통이 NRS 3 이하가 된다.
r3|뇌조직 관류 장애 위험 r/t 항응고제 복용 중 두부 외상|입원 24시간 동안 GCS가 처음 수준보다 떨어지지 않는다.
r4|수술 관련 손상 위험 r/t 마취·수술 체위와 기구 사용|수술 동안 부위 착오, 계수 오류, 피부 손상이 없다.
r5|비효과적 호흡 양상 r/t 마취제 잔여효과와 통증|회복실 체류 중 SpO2 94% 이상을 유지한다.
r6|조직관류 장애 r/t 패혈성 쇼크에 의한 혈관확장|6시간 이내 MAP 65 이상, UO 0.5mL/kg/h 이상이 된다.
r7|신체 기동성 장애 r/t 수술 후 통증과 관절 제한|POD 2까지 보조기구로 보행하며 탈구 징후가 없다.
r8|체액 부족 위험 r/t 분만 후 자궁이완 가능성|24시간 동안 자궁저부가 단단하고 V/S가 안정적이다.
r9|체액 부족 r/t 구토·설사|8시간 이내 소변량이 늘고 점막이 촉촉해진다.
r10|심박출량 감소 위험 r/t 투석 중 급격한 체액 제거|투석 동안 SBP 100 이상을 유지한다.
r11|감염 r/t 호중구감소에 따른 방어기전 저하|72시간 이내 체온 37.8℃ 미만이 된다.
r12|손상 위험 r/t 알코올 금단에 의한 혼돈·경련|입원 동안 낙상과 손상이 없다.
e1|뇌조직 관류 장애 r/t 뇌혈관 폐색|24시간 동안 NIHSS가 악화되지 않는다.
e2|자해 위험 r/t 우울과 충동적 약물 복용|입원 동안 자해 행동이 없고 도움을 요청하겠다고 말한다.
e3|체액 부족 r/t 복강내 출혈|수술실 이송 전까지 MAP 65 이상을 유지한다.
e4|고체온 r/t 상기도 감염|2시간 이내 체온 38.5℃ 미만이 된다.
e5|가스교환 장애 r/t 일산화탄소의 혈색소 결합|2시간 이내 두통이 줄고 COHb가 감소한다.
e6|체액 부족 r/t 화상에 의한 모세혈관 투과성 증가|24시간 동안 UO 0.5mL/kg/h 이상을 유지한다.
e7|심장 조직관류 감소 위험 r/t 대동맥 내막 파열|수술 전까지 SBP 100~120, HR 60 미만을 유지한다.
e8|비효과적 기도청결 r/t 알레르기성 기도부종|15분 이내 stridor가 사라지고 SpO2 95% 이상이 된다.
e9|고체온 r/t 고온 환경 노출과 체온조절 실패|30분 이내 심부체온 39℃ 미만이 된다.
e10|손상 위험 r/t 지속되는 경련|경련 동안 외상과 흡인이 없다.
e11|체액 부족 r/t 고혈당에 의한 삼투성 이뇨|24시간 이내 UO와 점막 상태가 회복된다.
e12|조직통합성 장애 r/t 뱀독|6시간 이내 부종 진행이 멈춘다.
e13|기도개방 유지 곤란 위험 r/t 기관지 이물|제거 전까지 SpO2 94% 이상을 유지한다.
e14|심박출량 감소 위험 r/t 고칼륨혈증|2시간 이내 K 6.0 미만, EKG가 호전된다.
o1|흡인 및 악성고열 위험 r/t 금식 미준수와 마취 가족력|수술 동안 흡인과 체온·EtCO2 급상승이 없다.
o2|수술 부위 착오 위험 r/t 기록 불일치|절개 전 환자·부위·동의서가 모두 일치한다.
o3|심박출량 감소 r/t 척추마취에 의한 교감신경 차단|30분 이내 SBP 90 이상, HR 50 이상이 된다.
o4|기도개방 유지 곤란 r/t 경부 혈종의 압박|즉시 감압되어 SpO2 95% 이상이 된다.
o5|뇌조직 관류 장애 r/t 경막외혈종에 의한 압박|지연 없이 혈종이 제거되고 동공 반응이 회복된다.
o6|감염 r/t 위장관 천공에 의한 복강 오염|수술 중 MAP 65 이상, 체온 36℃ 이상을 유지한다.
o7|불안 r/t 암 수술과 신체 변화|수술 전 불안을 말로 표현하고 점수가 감소한다.
o8|수술 체위 관련 손상 위험 r/t 장시간 복와위|수술 후 압박부위·눈·신경 손상이 없다.
o9|손상 위험 r/t 국소마취제 전신독성|투여 중지 후 30분 이내 신경학적 증상이 사라진다.
o10|화상 위험 r/t 산소·점화원·가연물의 공존|수술 동안 화재와 화상이 없다.
i1|심박출량 감소 r/t 심근 손상에 의한 펌프 부전|6시간 이내 MAP 65 이상, UO 30mL/h 이상이 된다.
i2|가스교환 장애 r/t 폐포-모세혈관 손상|복와위 4시간 후 P/F ratio가 상승한다.
i3|뇌조직 관류 장애 r/t 뇌혈관연축|12시간 이내 근력과 의식이 이전 수준으로 회복된다.
i4|비효과적 호흡 양상 r/t 폐 미성숙(surfactant 부족)|24시간 이내 SpO2 90~94%, 함몰이 줄어든다.
i5|두개내 적응력 감소 r/t 외상성 뇌부종|ICP 22 미만, CPP 60~70을 유지한다.
i6|전해질 불균형 위험 r/t CRRT와 citrate 항응고|치료 동안 iCa와 K가 목표 범위를 유지한다.
i7|출혈 위험 r/t 심폐바이패스 후 응고장애|8시간 이내 흉관 배액이 100mL/h 미만이 된다.
i8|비효과적 기도청결 r/t 유기인계 중독에 의한 분비물 증가|1시간 이내 분비물이 줄고 SpO2 94% 이상이 된다.
i9|급성 혼돈 r/t 통증·환경 자극·수면 방해|24시간 이내 RASS 0~-1, CAM-ICU 음성이 된다.
i10|감염 r/t 중심정맥관 오염|72시간 이내 해열되고 배양이 음전된다.
w01|조직통합성 장애 r/t 말초신경병증과 혈류 저하|1주 이내 삼출물과 발적이 감소한다.
w02|가스교환 장애 r/t 기도 폐쇄와 환기-관류 불균형|24시간 이내 SpO2 88~92%, pH 7.35 이상이 된다.
w03|급성 혼돈 r/t 암모니아 축적|48시간 이내 지남력이 회복되고 하루 2~3회 배변한다.
w04|체액 부족 r/t 설사와 이뇨제 복용|24시간 이내 UO 0.5mL/kg/h 이상이 된다.
w05|감염 r/t 문합부 누출|수술 전까지 MAP 65 이상을 유지한다.
w06|신체 기동성 장애 r/t 도파민 부족과 투약 지연|투약 1시간 이내 강직이 완화된다.
w07|급성 통증 r/t 관절 내 요산 결정의 염증|24시간 이내 통증이 NRS 4 이하가 된다.
w08|고체온 r/t 신장 감염|24시간 이내 체온 38℃ 미만, FHR 110~160을 유지한다.
w09|가스교환 장애 r/t 폐혈관 색전|1시간 이내 SpO2 94% 이상이 된다.
w10|설사 r/t C. difficile 감염|72시간 이내 배변 횟수가 하루 3회 이하가 된다.
w11|급성 통증 r/t 췌장의 자가소화와 염증|24시간 이내 NRS 4 이하가 된다.
w12|낙상 위험 r/t 수면제 복용, 고령, 야간 이동|남은 입원 기간에 재낙상이 없다.
w13|흡인 위험 r/t 연하장애와 경관영양|입원 동안 추가 흡인 징후가 없다.
w14|심박출량 감소 r/t 빠른 심방세동|2시간 이내 HR 110 미만, SBP 100 이상이 된다.
w15|비효과적 호흡 양상 r/t 흉막강 공기 축적과 통증|흉관 유지 동안 SpO2 95% 이상이다.
w16|감염 r/t 요로 폐색과 세균 증식|감압 후 24시간 이내 해열되고 MAP 65 이상이다.
p1|태아 가스교환 장애 위험 r/t 자궁수축 과다|15분 이내 후기 감속이 사라진다.
p2|비효과적 기도청결 r/t 세기관지 분비물|24시간 이내 RR 50 미만, SpO2 92% 이상이 된다.
p3|급성 통증 r/t 난소 염전에 의한 허혈|수술 전까지 통증이 감소하고 지연 없이 수술한다.
p4|체액 부족 r/t 자궁이완에 의한 산후출혈|30분 이내 자궁이 단단해지고 출혈이 준다.
p5|감염 위험 r/t 조기 양막파수|분만 전까지 모체 체온 38℃ 미만, FHR 110~160이다.
p6|불안정 혈당 위험 r/t 당뇨 산모 신생아의 고인슐린혈증|1시간 이내 BST 45 이상이 된다.
p7|신생아 황달 관련 손상 위험 r/t 고빌리루빈혈증|48시간 이내 총 빌리루빈이 감소한다.
p8|비효과적 호흡 양상 r/t 기관지 수축|1시간 이내 SpO2 94% 이상, 문장으로 말한다.
p9|고체온 r/t 전신 혈관염|IVIG 후 36시간 이내 해열된다.
p10|급성 통증 r/t 장중첩에 의한 장 허혈|정복 후 통증 발작이 사라진다.
s1|비효과적 호흡 양상 r/t 진정제에 의한 호흡억제|5분 이내 SpO2 94% 이상, RR 12 이상이 된다.
s2|출혈 위험 r/t 동맥 천자와 항혈소판제|안정 기간 동안 혈종·출혈이 없다.
s3|자살 위험 r/t 우울 삽화|입원 동안 자해 행동이 없고 생각을 표현한다.
s4|만성 통증 r/t 암의 조직 침범|24시간 이내 통증이 NRS 3 이하로 유지된다.
s5|알레르기 반응 위험 r/t 조영제 과민 병력|검사와 관찰 동안 과민반응이 없다.
s6|조직통합성 장애 위험 r/t 발포성 항암제 유출|72시간 동안 수포·괴사가 생기지 않는다.
s7|전해질 불균형 r/t 종양세포의 급속한 파괴|24시간 이내 K·P·요산이 감소한다.
s8|자율신경 반사이상 r/t 방광 팽만|10분 이내 BP가 평소 수준으로 돌아온다.
s9|감염 전파 위험 r/t 공기·접촉 전파 바이러스|원내 2차 감염이 없다.
s10|타해 위험 r/t 망상과 약물 중단|1시간 이내 초조가 줄고 다친 사람이 없다.
s11|신장 조직관류 감소 위험 r/t 이식 거부반응|1주 이내 Cr이 감소하고 UO가 늘어난다.
s12|급성 통증 r/t ERCP 후 췌장 염증|24시간 이내 NRS 3 이하, amylase가 감소한다.
`.trim().split('\n').forEach(l=>{const [id,dx,goal]=l.split('|');CRDX[id]={dx,goal};});

const CRS=[
['data','① 자료수집','무엇이 있어야 하나: 주관적 자료(환자·보호자 말)와 객관적 자료(V/S, 검사, 관찰)를 나눠서, 수치와 시각을 함께.',[['s','주관적 자료 (S)'],['o','객관적 자료 (O)'],['h','과거력·투약·알레르기']]],
['dx','② 간호진단','“문제 r/t(관련요인)” 형태. 의학 진단명(폐렴)이 아니라 간호사가 중재할 수 있는 문제를 씁니다. 가장 급한 것부터(ABC, 안전).',[['d','간호진단'],['w','이것이 1순위인 이유']]],
['goal','③ 간호목표','대상자를 주어로, 언제까지·무엇이·얼마나. 측정할 수 있게 씁니다.',[['st','단기목표'],['lt','장기목표']]],
['plan','④ 계획·근거','한 줄에 중재 하나. 사정(관찰) · 치료적 중재 · 교육으로 나누고 각 중재에 이론적 근거를 붙입니다.',[['p','간호계획'],['r','이론적 근거']]],
['do','⑤ 수행','실제로 한 것을 과거형으로, 시각·용량·대상자 반응과 함께.',[['i','간호수행']]],
['eval','⑥ 평가','목표 달성 / 부분 달성 / 미달성을 근거 수치와 함께 쓰고, 미달성이면 계획을 어떻게 바꿀지.',[['e','간호평가']]]
];
const CR={id:'r1',area:'전체',step:'data',show:false};
const crData=id=>store.get('emrsim-cr',{})[id]||{};
const crPut=(id,k,v)=>{const all=store.get('emrsim-cr',{});(all[id]||(all[id]={}))[k]=v;store.set('emrsim-cr',all);};
function crModel(c,step){
  const [t,focus,D,A,R]=c.nursing[0],m=CRDX[c.id],yes=c.catch.filter(x=>x[1]);
  const said=[...new Set((c.note.match(/"[^"]+"/g)||[]))];
  const vs=c.note.split('\n').filter(l=>/V\/S|BP |SpO2|BT /.test(l)).join(' / ');
  const hist=c.note.split('\n').filter(l=>/P\/H|Hx|Home|Allergy|과거/i.test(l)).join(' / ');
  const lab=c.lab.filter(l=>l[0]!=='-').map(([n,v,r])=>`${n} ${v}${r&&r!=='-'?` (참고 ${r})`:''}`).join(', ');
  return{
   data:[['S',said.join(' ')||'차트에 직접 인용이 없습니다. 실습에서는 환자 말을 그대로 적습니다.'],['O',[vs,lab,`${t} ${D}`].filter(Boolean).join('\n')],['과거력',hist||'경과기록에서 특이 과거력이 확인되지 않아 추가 문진이 필요합니다.']],
   dx:[['간호진단',m.dx],['우선순위 이유',yes.slice(0,2).map(x=>x[2]).join(' ')]],
   goal:[['단기목표','대상자는 '+m.goal],['장기목표','대상자는 퇴실·퇴원 시까지 문제가 재발하거나 악화되지 않는다.']],
   plan:yes.map(x=>[x[0],x[2]]),
   do:[[t,A]],
   eval:[['반응',R],['판정 연습',`목표(“${m.goal}”)와 위 반응을 비교해 달성·부분·미달성을 판단해 보세요. 확인되지 않은 수치가 있으면 “추가 관찰 필요”로 씁니다.`]]
  }[step];
}
function crChecks(step,d){
  const all=k=>(d[k]||'').trim();
  return {data:[['주관적·객관적 자료를 모두 적었다',all('s')&&all('o')],['객관적 자료에 수치가 있다',/\d/.test(all('o'))]],
    dx:[['“r/t(관련하여)”로 원인을 연결했다',/r\/t|관련/.test(all('d'))],['우선순위 이유를 적었다',all('w').length>10]],
    goal:[['기한이 있다',/시간|분|일|주|이내|까지|동안/.test(all('st'))],['측정 가능한 기준이 있다',/\d|없다|말한다|유지/.test(all('st'))]],
    plan:[['중재가 3개 이상이다',all('p').split('\n').filter(Boolean).length>=3],['근거를 적었다',all('r').length>10]],
    do:[['시각이 있다',/\d{1,2}:\d{2}|시/.test(all('i'))],['대상자 반응을 적었다',/반응|말함|호소|감소|증가|호전|악화|유지/.test(all('i'))]],
    eval:[['달성 여부를 판정했다',/달성/.test(all('e'))],['근거 수치나 관찰이 있다',/\d|없|관찰/.test(all('e'))]]}[step];
}
function crText(c,d){
  return `[케이스 리포트 연습 · 가상 환자]\n대상: ${c.pt} / ${c.dept} / ${c.title}\n`+CRS.map(([k,l,,f])=>`\n${l}\n`+f.map(([x,n])=>`- ${n}: ${(d[x]||'').trim()||'(미작성)'}`).join('\n')).join('\n');
}
function caseReport(){
  const areas=['전체',...new Set(REAL.map(x=>x.area))],list=REAL.filter(x=>CR.area==='전체'||x.area===CR.area);
  const c=REAL.find(x=>x.id===CR.id),d=crData(c.id),[sk,sl,guide,fields]=CRS.find(x=>x[0]===CR.step);
  const done=x=>CRS.filter(s=>s[3].some(([k])=>(crData(x.id)[k]||'').trim())).length;
  const block=(h,b,open)=>`<details class="sec" ${open?'open':''}><summary>${h}</summary>${b}</details>`;
  const pre=t=>`<div class="pre" style="white-space:pre-wrap;font-size:.84rem">${tx(t)}</div>`;
  const checks=crChecks(sk,d);
  $('app').innerHTML=`<p class="hint">연습용 가상 환자입니다. <b>실제 환자의 이름·등록번호·차트 내용은 입력하지 마세요.</b> 작성한 글은 이 브라우저에만 저장됩니다.</p>
  <div class="row" style="margin:0 0 8px"><select id="cra" aria-label="부서">${areas.map(a=>`<option ${a===CR.area?'selected':''}>${a}</option>`).join('')}</select><select id="crp" aria-label="환자" style="flex:1;min-width:0">${list.map(x=>`<option value="${x.id}" ${x.id===c.id?'selected':''}>${esc(x.dept)} · ${esc(x.pt)} · ${esc(x.title)}${done(x)?` (${done(x)}/6)`:''}</option>`).join('')}</select></div>
  <div class="two"><section class="chart"><div class="banner"><b>${esc(c.pt)}</b> · ${esc(c.dept)}<div class="chips"><span class="chip">${tx(c.title)}</span></div></div><div class="body">
    ${block('경과기록',pre(c.note),true)}
    ${block('의사처방',pre(c.order))}
    ${block('검사결과',`<div class="scroll"><table>${c.lab.filter(l=>l[0]!=='-').map(([n,v,r])=>`<tr><td>${tx(n)}</td><td class="n">${esc(v)}</td><td class="mut">${esc(r||'')}</td></tr>`).join('')}</table></div>`)}
    ${block('간호기록',c.nursing.map(([t,f,D,A,R])=>pre(`${t} [${f}]\nD: ${D}\nA: ${A}\nR: ${R}`)).join(''))}
  </div></section>
  <section class="card"><div class="row" style="margin-top:0">${CRS.map(([k,l,,f])=>`<button type="button" data-cs="${k}" class="${k===sk?'sel':''}">${l}${f.some(([x])=>(d[x]||'').trim())?' ✓':''}</button>`).join('')}</div>
    <p class="hint">${tx(guide)}</p>
    ${fields.map(([k,l])=>`<h4>${l}</h4><textarea data-cf="${k}" aria-label="${l}" style="min-height:${k==='p'||k==='r'||k==='o'?110:64}px">${esc(d[k]||'')}</textarea>`).join('')}
    <div class="row"><button type="button" class="pri" id="crc">${CR.show?'예시 닫기':'점검하고 예시 보기'}</button></div>
    ${CR.show?`<ul id="crk">${checks.map(([t,ok])=>`<li>${ok?'✓':'○'} ${t}</li>`).join('')}</ul><div class="fb"><b>작성 예시</b>${crModel(c,sk).map(([h,v])=>`\n\n<b>${tx(h)}</b>\n${tx(v)}`).join('')}</div><p class="mut">정답은 하나가 아닙니다. 점검 표시는 형식만 확인하며 내용의 옳고 그름은 판단하지 않습니다.</p>`:''}
    <hr><div class="row"><button type="button" id="crx">전체 리포트 글로 뽑기</button></div><textarea id="crout" hidden readonly aria-label="전체 리포트" style="min-height:220px;margin-top:8px"></textarea>
  </section></div>`;
  const on=(q,f)=>$('app').querySelectorAll(q).forEach(e=>e.onclick=()=>f(e));
  $('cra').onchange=e=>{CR.area=e.target.value;const l=REAL.filter(x=>CR.area==='전체'||x.area===CR.area);if(!l.some(x=>x.id===CR.id))Object.assign(CR,{id:l[0].id,step:'data',show:false});caseReport();};
  $('crp').onchange=e=>{Object.assign(CR,{id:e.target.value,step:'data',show:false});caseReport();};
  on('[data-cs]',e=>{CR.step=e.dataset.cs;CR.show=false;caseReport();});
  $('app').querySelectorAll('[data-cf]').forEach(e=>e.oninput=()=>crPut(c.id,e.dataset.cf,e.value));
  on('#crc',()=>{CR.show=!CR.show;caseReport();});
  on('#crx',()=>{const o=$('crout');o.hidden=false;o.value=crText(c,crData(c.id));o.select();});
}
