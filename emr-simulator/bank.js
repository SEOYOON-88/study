const CASES = [
  {
    id:'ami-01', area:'응급·ICU', dept:'응급의학과 / 순환기내과', lvl:'기본',
    trend:['BP: 112/74 → 96/64 → 88/58 ↓','Troponin-I: 0.42 → 1.35 → 2.84 ↑'],
    pt:'김OO', sex:'M', age:66, ward:'ER 3번', day:'내원 당일',
    allergy:'NKDA',
    vs:[['BP','88/58',1],['HR','118',1],['RR','24',1],['BT','36.6',0],['SpO2','91%',1]],
    dx:'R/O AMI (NSTEMI vs STEMI), HTN, DM',
    cc:'1시간 전부터 시작된 squeezing chest pain, Lt arm radiation',
    orders:`NPO
O2 4L/min via nasal cannula (target SpO2 >= 94%)
ECG STAT & cardiac enzyme (Troponin-I, CK-MB) STAT
NTG 0.6mg SL PRN chest pain (단, SBP < 90mmHg 시 보류 후 노티)
Aspirin 300mg PO chew & swallow STAT`,
    labs:[['Troponin-I','2.84 ng/mL','< 0.04','H'],['CK-MB','18.2 ng/mL','< 5.0','H'],['K+','4.1 mEq/L','3.5~5.1','']],
    note:'S: 66세 남성 흉통 및 발한(diaphoresis)으로 ER 내원.\nB: HTN, DM 복용 중.\nA: BP 88/58, HR 118, SpO2 91%, Troponin-I 상승.\nR: 심근경색 의증으로 PCI 준비 여부 확인 및 노티 완료.',
    terms:['R/O','AMI','NPO','STAT','NTG','SL','PRN','diaphoresis','Troponin-I','PCI','NKDA'],
    mc:{
      q:'현재 처방 중 간호사가 **투여 전에 반드시 보류·확인**해야 하는 약물은?',
      opts:[
        'NTG 0.6mg SL (현재 BP 88/58로 SBP 90 미만이라 저혈압 악화 위험)',
        'O2 4L/min (SpO2 91%라 산소 투여 금기)',
        'Aspirin 300mg (심근경색 의증에 절대 금기)',
        'Troponin-I 검사 (식후에만 채혈 가능)'
      ],
      ans:0,
      why:'현재 혈압이 88/58mmHg(SBP < 90)이므로 혈관확장제인 니트로글리세린(NTG) 설하 투여 시 쇼크가 악화될 수 있어 담당의에게 즉시 보고 후 보류 여부를 확인해야 합니다.'
    },
    sa:{
      q:'차트의 `NPO`와 `NKDA`는 각각 무엇을 뜻하나요? (한글로 간단히, 쉼표로 구분)',
      hint:'예: OO, 약물 OO 없음',
      accept:['금식','약물알레르기없음','약물알레르기 없음','알레르기없음','알레르기 없음','금식, 약물 알레르기 없음','금식, 알레르기 없음'],
      requireAll:[['금식'],['알레르기','알러지']],
      ansText:'금식, 알려진 약물 알레르기 없음 (No Known Drug Allergy)'
    },
    decode:[
      'R/O AMI = 급성 심근경색 의증(감별 필요)',
      'NKDA = 알려진 약물 알레르기 없음',
      'NTG SL PRN = 흉통 시 설하 니트로글리세린 필요시 투여',
      'STAT = 즉시 시행, diaphoresis = 식은땀/발한',
      'PCI = 경피적 관상동맥중재술'
    ],
    action:'활력징후를 자주 재측정하고, SBP < 90일 때 NTG 보류 + 즉시 담당의 노티, 산소 공급 및 심전도 모니터링을 유지하세요.'
  },
  {
    id:'copd-02', area:'내과', dept:'호흡기내과', lvl:'기본',
    pt:'박OO', sex:'M', age:72, ward:'71병동 704호', day:'HD #3',
    allergy:'NKDA',
    vs:[['BP','138/84',0],['HR','104',1],['RR','26',1],['BT','37.1',0],['SpO2','89%',1]],
    dx:'COPD acute exacerbation, r/o Pneumonia',
    cc:'SOB, productive cough (yellowish sputum)',
    orders:`O2 2L/min via NC (target SpO2 88~92%)
ABGA STAT
Salbutamol nebulizer q6h & PRN wheezing
Sputum culture & Gram stain (항생제 투여 전 채취)`,
    labs:[['pH','7.31','7.35~7.45','L'],['PaCO2','58 mmHg','35~45','H'],['PaO2','56 mmHg','80~100','L'],['HCO3-','28 mEq/L','22~26','H']],
    note:'양측 폐하야에서 wheezing 청진됨. 호흡곤란 시 기좌호흡(orthopnea) 자세 유지 중. 아침 첫 객담으로 culture 채취 예정.',
    terms:['COPD','SOB','ABGA','NC','q6h','PRN','wheezing','orthopnea','PaCO2'],
    mc:{
      q:'ABGA 결과(`pH 7.31 / PaCO2 58 / HCO3- 28`)를 보고 파악한 환자 상태는?',
      opts:[
        '호흡성 산증 (CO2 저류) — 보상작용으로 HCO3- 상승',
        '호흡성 알칼리증 — 과호흡으로 CO2 과다 배출',
        '대사성 산증 — 당뇨병케톤산증 의심',
        '정상 동맥혈 가스 분석 결과'
      ],
      ans:0,
      why:'pH가 7.35 미만(산성)이고 PaCO2가 45 초과(58, 호흡성 원인)입니다. 만성 COPD로 CO2가 쌓인 호흡성 산증이며, HCO3-가 28로 신장 보상이 진행 중입니다.'
    },
    sa:{
      q:'처방의 `q6h`와 `wheezing`의 뜻을 적어 보세요. (예: 6시간마다, 천명음)',
      hint:'q6h = 몇 시간마다?, wheezing = 좁은 기도에서 나는 소리',
      accept:['6시간마다, 천명음','6시간마다, 쌕쌕거림','6시간마다 천명음'],
      requireAll:[['6시간','6 시간'],['천명','쌕쌕']],
      ansText:'6시간마다 (밤에도 간격 유지), 천명음 (좁은 기도에서 나는 쌕쌕 소리)'
    },
    decode:[
      'HD #3 = 입원 3일차 (Hospital Day 3)',
      'SOB = 숨가쁨, NC = 비강캐뉼라',
      'ABGA = 동맥혈가스분석, q6h = 6시간마다',
      'orthopnea = 기좌호흡 (누우면 숨차고 앉으면 편함)'
    ],
    action:'COPD 환자는 고농도 산소를 무턱대고 주면 호흡 자극이 저하될 수 있어 목표 SpO2(88~92%)를 확인하며 투여하고, 반좌위(Fowler) 자세와 객담 배출을 돕습니다.'
  },
  {
    id:'hep-03', area:'투약·안전', dept:'혈액종양내과', lvl:'심화',
    pt:'이OO', sex:'F', age:69, ward:'82병동 811호', day:'HD #4',
    allergy:'NKDA',
    vs:[['BP','122/74',0],['HR','96',0],['RR','18',0],['BT','36.7',0],['SpO2','97%',0]],
    dx:'DVT (Lt lower leg), Atrial fibrillation',
    cc:'Lt calf swelling, mild pain',
    orders:`Heparin 1,000 unit/hr IV continuous
aPTT q6h (target 60~80 sec)
Keep protamine sulfate bedside order on standby
Stop heparin immediately if active bleeding`,
    labs:[['aPTT','118 sec','28~40','H'],['PT/INR','1.1','0.8~1.2',''],['PLT','112,000','150k~450k','L']],
    note:'18:00 양치 중 잇몸 출혈 소량 발생, 양쪽 팔에 멍(ecchymosis) 증가 관찰됨. aPTT 118초 확인 후 담당의에게 노티 대기 중.',
    terms:['DVT','IV','aPTT','q6h','PT/INR','PLT','ecchymosis'],
    mc:{
      q:'현재 차트에서 **가장 먼저 의심하고 보고해야 할 위험**은?',
      opts:[
        '헤파린 과다 항응고로 인한 출혈 위험 (aPTT 118초로 목표 초과 + 잇몸 출혈·멍)',
        '와파린 용량 부족으로 인한 혈전 악화 (PT/INR 1.1)',
        '고혈압 위기로 인한 뇌출혈',
        '적혈구증가증으로 인한 점도 상승'
      ],
      ans:0,
      why:'Heparin 모니터링 지표는 aPTT입니다("W-PT, H-PTT"). 목표치(60~80초)를 훨씬 넘은 118초에 실제 출혈 징후(잇몸 출혈, ecchymosis)와 혈소판 감소(112k)까지 동반되어 즉시 노티가 필요합니다.'
    },
    sa:{
      q:'헤파린(Heparin)의 해독제 이름은 무엇인가요?',
      hint:'차트 처방에도 적혀 있어요 (한글 또는 영문)',
      accept:['프로타민','프로타민황산염','protamine','protamine sulfate'],
      requireAll:[['프로타민','protamine']],
      ansText:'프로타민 (Protamine sulfate) — 참고: 와파린 해독제는 비타민 K'
    },
    decode:[
      'DVT = 심부정맥혈전증, ecchymosis = 반상출혈(넓은 멍)',
      'aPTT = 헤파린 효과 확인, PT/INR = 와파린 효과 확인',
      'PLT = 혈소판 (150k 미만으로 감소 시 출혈 주의)'
    ],
    action:'지속 출혈 징후를 즉시 담당의에게 보고하고, 헤파린 일시 중단/감량 처방을 확인하세요. 필요 시 프로타민을 준비하고, 불필요한 정맥천자·근육주사를 피합니다.'
  },
  {
    id:'kcl-04', area:'투약·안전', dept:'병동 공통', lvl:'심화',
    pt:'최OO', sex:'F', age:58, ward:'61병동 602호', day:'HD #2',
    allergy:'Penicillin (rash)',
    vs:[['BP','116/72',0],['HR','88',0],['RR','18',0],['BT','37.6',1],['SpO2','96%',0]],
    dx:'Acute gastroenteritis, Hypokalemia',
    cc:'Watery diarrhea x8/day, generalized weakness',
    orders:`D5W 1L + KCl 20mEq IV mix (infuse over 6hrs)
Cefazolin 1g IV tid — AST 먼저 시행 후 투여
DC: previous NS 500mL IV order
I/O strictly q8h`,
    labs:[['K+','2.7 mEq/L','3.5~5.1','L'],['Na+','134 mEq/L','136~145','L'],['WBC','11,800','4k~10k','H']],
    note:'환자 Penicillin 계열 발진 과거력 있음. 근육 경련·피로 호소. 처방전 DC 오더는 이전 수액 중단 의미임.',
    terms:['D5W','KCl','IV','tid','AST','DC','I/O','NS','Hypokalemia'],
    mc:{
      q:'이 처방에서 **투약 안전상 절대 하면 안 되는 행동**은?',
      opts:[
        'KCl 20mEq를 희석하지 않고 정맥으로 직접 빨리 주사(IV push)한다.',
        'Cefazolin 투여 전 항생제 피부반응검사(AST)를 시행한다.',
        '기존 NS 500mL 처방이 중단(DC)되었는지 확인한다.',
        'K+ 수치가 낮아 심전도 모니터링을 고려한다.'
      ],
      ans:0,
      why:'KCl(염화칼륨)을 희석 없이 직접 IV push하면 치명적인 고칼륨혈증과 심정지가 발생합니다. 반드시 수액에 희석해 정해진 속도로 주입해야 합니다.'
    },
    sa:{
      q:'여기서 `AST`는 간기능 검사가 아니라 무엇을 뜻하나요?',
      hint:'항생제 투여 전에 피부로 확인하는 검사',
      accept:['항생제 피부반응검사','항생제피부반응검사','피부반응검사','antibiotic skin test'],
      requireAll:[['피부반응','skin test']],
      ansText:'항생제 피부반응검사 (Antibiotic Skin Test)'
    },
    decode:[
      'D5W = 5% 포도당액, NS = 0.9% 생리식염수',
      'DC (처방 앞) = Discontinue(처방 중단) / 퇴원(Discharge)과 구별',
      'tid = 하루 3회, I/O = 섭취량·배설량',
      'Hypokalemia = 저칼륨혈증 (근력저하·부정맥 주의)'
    ],
    action:'Penicillin 알레르기 과거력이 있어 교차반응에 유의하며 AST 결과를 15~20분 후 확인합니다. KCl 수액 주입 부위의 혈관통·정맥염 여부도 함께 관찰하세요.'
  },
  {
    id:'dka-05', area:'응급·ICU', dept:'내분비내과 / ER', lvl:'심화',
    trend:['BST: 310 → 428 → 512 mg/dL ↑','의식: alert → confused → drowsy ↓'],
    pt:'정OO', sex:'F', age:29, ward:'ER 중증구역', day:'내원 당일',
    allergy:'NKDA',
    vs:[['BP','96/62',0],['HR','124',1],['RR','30',1],['BT','36.8',0],['SpO2','98%',0]],
    dx:'DM type 1, R/O DKA',
    cc:'N/V, polydipsia, polyuria x 3 days, drowsy mentality',
    orders:`NS 1L IV rapid infusion (1st hour)
Regular insulin IV continuous after K+ check
BST q1h, Electrolyte q2h
ABGA & Urine ketone check STAT`,
    labs:[['BST','512 mg/dL','70~110','H'],['pH','7.19','7.35~7.45','L'],['HCO3-','10 mEq/L','22~26','L'],['Urine ketone','3+','Negative','H'],['K+','5.3 mEq/L','3.5~5.1','H']],
    note:'깊고 빠른 호흡(Kussmaul respiration) 및 입에서 과일향(아세톤 냄새) 감지됨. 의식 수준 drowsy.',
    terms:['DKA','polydipsia','polyuria','BST','NS','IV','ABGA','N/V'],
    mc:{
      q:'이 환자의 현재 소견과 가장 맞는 진단 조합은?',
      opts:[
        '당뇨병케톤산증(DKA) — 대사성 산증 + 고혈당 + 케톤뇨',
        '요붕증(DI) — ADH 부족으로 인한 희석된 다뇨',
        '저혈당 쇼크 — 식은땀 및 혈당 50 미만',
        '갑상샘기능저하증 — TSH 상승'
      ],
      ans:0,
      why:'고혈당(512), 케톤뇨(3+), 대사성 산증(pH 7.19, HCO3- 10), 깊고 빠른 호흡, 의식 저하(drowsy)는 전형적인 DKA(응급) 소견입니다.'
    },
    sa:{
      q:'`polydipsia`는 무슨 뜻인가요? (한글 2글자 이상)',
      hint:'dips/o = 갈증',
      accept:['다음','갈증으로 많이 마심','많이 마심','심한 갈증'],
      requireAll:[['다음','갈증','마심']],
      ansText:'다음(多飮) — 심한 갈증으로 물을 많이 마심'
    },
    decode:[
      'BST = 간이 혈당측정, N/V = 오심·구토',
      'polyuria = 다뇨, polydipsia = 다음, polyphagia = 다식',
      'DKA = 당뇨병케톤산증 (응급!)'
    ],
    action:'수액 공급 후 인슐린 투여 시 칼륨(K+)이 세포 내로 급격히 이동해 저칼륨혈증이 올 수 있으므로 q1~2h 혈당과 전해질(K+)을 면밀히 추적합니다.'
  },
  {
    id:'gib-06', area:'응급·ICU', dept:'소화기내과', lvl:'기본',
    trend:['Hb: 10.6 → 8.9 → 7.1 g/dL ↓ (지속 출혈!)','BP: 112/70 → 96/60 → 86/54 ↓'],
    pt:'조OO', sex:'M', age:61, ward:'51병동 508호', day:'HD #1',
    allergy:'NKDA',
    vs:[['BP','86/54',1],['HR','116',1],['RR','22',1],['BT','36.5',0],['SpO2','95%',0]],
    dx:'LC (Liver cirrhosis), Ascites, R/O UGI bleeding',
    cc:'Hematemesis 1회, melena 2회 (새벽)',
    orders:`NPO
EGD STAT (응급 내시경 지혈술 준비)
PRBC 2 pint crossmatch & transfusion
PPI (Pantoprazole) IV bolus + continuous
Lactulose enema PRN hepatic encephalopathy`,
    labs:[['Hb','7.1 g/dL','13~17','L'],['Hct','21.5%','40~52','L'],['PLT','78,000','150k~450k','L'],['Ammonia','124 ug/dL','15~45','H']],
    note:'환자 약간 혼돈(confusion) 양상, 복수(ascites)로 복부 팽만. 수혈 동의서 확인 완료.',
    terms:['LC','UGI','Hematemesis','melena','EGD','PRBC','PPI','ascites','crossmatch'],
    mc:{
      q:'이 환자에게 `Lactulose`를 처방한 주된 이유는?',
      opts:[
        '암모니아를 배출시켜 간성뇌증을 완화하기 위해',
        '위산을 중화시켜 설사를 멈추기 위해',
        '혈압을 높여 쇼크를 교정하기 위해',
        '지혈을 위해 혈소판을 보충하기 위해'
      ],
      ans:0,
      why:'간경변(LC)과 상부위장관 출혈 후 혈액 단백질이 장에서 분해되며 암모니아가 상승(124)해 간성뇌증이 악화됩니다. 락툴로오스는 장에서 암모니아 배출을 돕습니다.'
    },
    sa:{
      q:'`hematemesis`와 `melena`의 뜻을 각각 적어 보세요.',
      hint:'둘 다 상부위장관 출혈과 관련된 증상',
      accept:['토혈, 흑색변','토혈 흑색변'],
      requireAll:[['토혈'],['흑색변','검은변','짜장변']],
      ansText:'토혈 (피를 토함), 흑색변 (상부위장관 출혈 시사)'
    },
    decode:[
      'LC = 간경변증, ascites = 복수',
      'EGD = 위내시경, PRBC = 농축적혈구',
      'PPI = 양성자펌프억제제 (위산 분비 억제)',
      'crossmatch = 수혈 전 교차시험'
    ],
    action:'수혈 시작 후 첫 15분간 활력징후와 수혈 부작용을 집중 관찰하고, 오심·흡인 예방 및 의식 수준(간성뇌증) 변화를 지속적으로 확인합니다.'
  },
  {
    id:'cva-07', area:'응급·ICU', dept:'신경과', lvl:'기본',
    pt:'강OO', sex:'M', age:71, ward:'ER 1번', day:'내원 당일',
    allergy:'NKDA',
    vs:[['BP','176/98',1],['HR','82',0],['RR','18',0],['BT','36.6',0],['SpO2','96%',0]],
    dx:'R/O CVA (Cerebral infarction vs ICH)',
    cc:'Rt hemiplegia, aphasia (LKW: 50분 전)',
    orders:`Brain CT (non-contrast) STAT
NPO (연하곤란 선별 전까지 경구 금지)
LOC & NIHSS q1h
Keep HOB 30 deg`,
    labs:[['BST','128 mg/dL','70~110','H'],['PT/INR','1.0','0.8~1.2',''],['PLT','210,000','150k~450k','']],
    note:'Last Known Well(LKW) 50분 전. 질문에 이해는 일부 되나 말이 나오지 않음(aphasia). 삼킴 시 사레 위험.',
    terms:['CVA','ICH','hemiplegia','aphasia','LOC','NPO','STAT'],
    mc:{
      q:'이 환자에게 **가장 먼저 `Brain CT`를 즉시(STAT) 찍는 이유**는?',
      opts:[
        '뇌경색(허혈성)인지 뇌출혈(출혈성)인지 감별해야 혈전용해제 투여 여부를 결정할 수 있어서',
        '알츠하이머병 진행 단계를 확인하기 위해',
        '골다공증과 척추측만증을 확인하기 위해',
        '중이염의 고막 천공 여부를 보기 위해'
      ],
      ans:0,
      why:'허혈성 뇌졸중(뇌경색)은 혈전용해제를 쓸 수 있지만, 출혈성(ICH)에 쓰면 치명적입니다. LKW(마지막 정상 시점) 확인과 즉시 Brain CT로 출혈 여부를 가르는 것이 최우선입니다.'
    },
    sa:{
      q:'`aphasia`와 `dysphagia`의 차이를 간단히 적어 보세요.',
      hint:'phas = 말, phag = 먹기/삼킴',
      accept:['실어증, 연하곤란','언어장애, 삼킴곤란'],
      requireAll:[['실어','언어','말'],['연하','삼킴']],
      ansText:'aphasia = 실어증(언어 기능 장애), dysphagia = 연하곤란(삼킴 장애)'
    },
    decode:[
      'CVA = 뇌졸중, ICH = 뇌내출혈',
      'hemiplegia = 편마비 (반대쪽 대뇌 손상 시사)',
      'LOC = 의식수준, HOB 30 deg = 침상머리 30도 상승'
    ],
    action:'연하검사가 끝날 때까지 NPO(약물 포함 경구 금지)를 유지해 흡인을 예방하고, 우측 마비 측 낙상·압박손상 예방 및 주기적 신경학적 사정(LOC)을 시행합니다.'
  },
  {
    id:'ckd-08', area:'내과', dept:'신장내과', lvl:'심화',
    trend:['K+: 4.9 → 5.6 → 6.4 mEq/L ↑','U/O: 45 → 25 → 10 mL/hr ↓'],
    pt:'윤OO', sex:'M', age:67, ward:'42병동 405호', day:'HD #5',
    allergy:'NKDA',
    vs:[['BP','158/92',1],['HR','58',1],['RR','20',0],['BT','36.6',0],['SpO2','95%',0]],
    dx:'CKD stage 5 (on HD), Hyperkalemia',
    cc:'Generalized weakness, tingling sensation',
    orders:`Hold Spironolactone (K+-sparing diuretic)
ECG STAT (check tall T wave)
Strict I/O, Daily BW
Low K+ diet`,
    labs:[['BUN','78 mg/dL','8~20','H'],['Cr','6.4 mg/dL','0.7~1.3','H'],['eGFR','9 mL/min','> 60','L'],['K+','6.4 mEq/L','3.5~5.1','H']],
    note:'어제 HD 시행했으나 식이로 바나나·오렌지 섭취. HR 58회 서맥 관찰됨.',
    terms:['CKD','HD','I/O','BW','BUN','Cr','eGFR','ECG'],
    mc:{
      q:'이 차트에서 **가장 응급으로 확인해야 할 합병증**은?',
      opts:[
        '고칼륨혈증(K+ 6.4)으로 인한 치명적 부정맥 (tall T wave, 서맥)',
        '저칼슘혈증으로 인한 구루병',
        '저혈당으로 인한 의식 소실',
        '고혈압성 천식 발작'
      ],
      ans:0,
      why:'K+ 6.4는 심한 고칼륨혈증으로, 심전도에 뾰족한 T파(tall T wave)·QRS 확장·서맥(HR 58)이 나타나며 심실세동/심정지로 이어질 수 있어 즉각적인 심전도 확인과 교정이 필요합니다.'
    },
    sa:{
      q:'`HD`와 `PD`는 각각 어떤 투석 방법인가요?',
      hint:'H = 혈액, P = 복막',
      accept:['혈액투석, 복막투석','혈액투석 복막투석'],
      requireAll:[['혈액투석'],['복막투석']],
      ansText:'HD = 혈액투석(hemodialysis), PD = 복막투석(peritoneal dialysis)'
    },
    decode:[
      'CKD = 만성콩팥병, eGFR = 사구체여과율',
      'Spironolactone = 칼륨보존이뇨제 (고칼륨혈증 시 Hold!)',
      'BW = 체중 (수분 정체 평가에 중요)'
    ],
    action:'즉시 심전도 모니터를 적용해 부정맥을 감시하고, 칼륨보존이뇨제 보류를 확인하며, 투석용 동정맥루(AVF)가 있는 팔에서는 혈압 측정과 채혈을 금합니다.'
  },
  {
    id:'ob-09', area:'산부·소아·감각', dept:'산부인과', lvl:'기본',
    pt:'한OO', sex:'F', age:33, ward:'분만실 2번', day:'IUP 34+2wks',
    allergy:'NKDA',
    vs:[['BP','112/70',0],['HR','96',0],['RR','20',0],['BT','36.7',0],['SpO2','98%',0]],
    dx:'Placenta previa (complete), painless vaginal bleeding',
    cc:'선홍색 무통성 질출혈 (패드 1장 적심)',
    orders:`Absolute bed rest (ABR)
No vaginal exam (내진 금지!)
NST & FHR continuous monitoring
Type & Crossmatch / Prepare for C/S`,
    labs:[['Hb','9.8 g/dL','12~16','L'],['PLT','198,000','150k~450k','']],
    note:'산과력 GPAL 1-0-0-1. 복부 통증 및 자궁 수축 없음. FHR 142bpm 양호.',
    terms:['Placenta previa','NST','FHR','C/S','GPAL','ABR'],
    mc:{
      q:'전치태반 환자에서 **절대 금기(No)**로 처방된 처치는?',
      opts:[
        '질 내진 (출혈을 폭발적으로 악화시킬 수 있음)',
        '태아심박수(FHR) 감시',
        '혈액형 검사 및 교차시험',
        '절대 안정(ABR)'
      ],
      ans:0,
      why:'전치태반은 태반이 자궁목을 덮고 있어, 질 내진(vaginal exam)을 하면 태반이 손상되어 대량 출혈이 발생할 수 있으므로 절대 금기입니다.'
    },
    sa:{
      q:'`placenta previa`와 `abruptio placentae`를 구별하는 가장 대표적인 증상 차이는?',
      hint:'통증이 있는지 없는지',
      accept:['통증 유무','무통성','통증','무통성 출혈','통증성 출혈'],
      requireAll:[['통증','무통']],
      ansText:'통증 유무 (전치태반 = 무통성 선홍색 출혈, 태반조기박리 = 통증·딱딱한 자궁)'
    },
    decode:[
      'IUP 34+2wks = 임신 34주 2일',
      'GPAL = 임신(G)-만삭출산(P)-유산(A)-생존아(L)',
      'NST = 비수축검사, FHR = 태아심박수, C/S = 제왕절개'
    ],
    action:'출혈량(패드 개수·무게)과 FHR, 모체 활력징후를 면밀히 감시하고 내진 금지를 모든 팀원에게 공유하세요.'
  },
  {
    id:'apx-10', area:'외과·수술', dept:'외과', lvl:'기본',
    pt:'송OO', sex:'F', age:22, ward:'ER 5번', day:'내원 당일',
    allergy:'NKDA',
    vs:[['BP','114/70',0],['HR','98',0],['RR','20',0],['BT','38.3',1],['SpO2','99%',0]],
    dx:'R/O Acute appendicitis',
    cc:'RLQ pain, anorexia, N/V',
    orders:`NPO for Op
Abd CT with contrast
NS 1L IV 80mL/hr
Avoid enema & heat pad on abdomen`,
    labs:[['WBC','15,600','4k~10k','H'],['CRP','6.8 mg/dL','< 0.5','H']],
    note:'McBurney point 압통 및 반발통(rebound tenderness) 양성. 복부 온찜질·관장은 천공 위험으로 금기.',
    terms:['RLQ','anorexia','N/V','NPO','WBC','CRP','enema'],
    mc:{
      q:'충수염 의심 환자에서 **복부 온찜질과 관장(enema)을 피하는 이유**는?',
      opts:[
        '충수 천공(파열) 및 복막염 위험을 높이기 때문에',
        '혈당을 급격히 올리기 때문에',
        '방광염을 유발하기 때문에',
        '백혈구 수치를 가짜로 낮추기 때문에'
      ],
      ans:0,
      why:'염증이 심한 충수에 열을 가하거나 장을 자극(관장·완하제)하면 충수가 터져 복막염(peritonitis)으로 진행할 위험이 있습니다.'
    },
    sa:{
      q:'충수절제술을 영어 의학용어로 적으면? (힌트: append + 절제술)',
      hint:'-ectomy = 절제술',
      accept:['appendectomy'],
      requireAll:[['appendectomy']],
      ansText:'appendectomy (충수절제술)'
    },
    decode:[
      'RLQ = 우하복부 (충수 위치)',
      'anorexia = 식욕부진, N/V = 오심·구토',
      'Op = 수술, enema = 관장'
    ],
    action:'금식(NPO)과 수액 유지, 수술 전 동의서·알레르기·금속 제거를 확인하고 통증이 갑자기 사라졌다가 전 복부로 번지면 천공을 의심해 즉시 보고합니다.'
  },
  {
    id:'sah-11', area:'응급·ICU', dept:'신경외과 ICU', lvl:'심화',
    pt:'임OO', sex:'F', age:51, ward:'NSICU 2번', day:'POD #1',
    allergy:'NKDA',
    vs:[['BP','156/86',1],['HR','54',1],['RR','14',0],['BT','37.2',0],['SpO2','97%',0]],
    dx:'SAH (aneurysm rupture) s/p craniotomy & clipping',
    cc:'drowsy → stupor tendency',
    orders:`Neuro check (GCS, pupil reflex) q1h
Mannitol 20% 100mL IV q6h
HOB 30 deg, Keep neck neutral`,
    labs:[['Na+','138 mEq/L','136~145',''],['Osmolality','298','280~295','H']],
    note:'GCS E2V2M4(8점)로 어제(12점)보다 하락. 우측 동공 5mm 고정(fixed), 수축기 혈압 상승 + 서맥(HR 54).',
    terms:['SAH','s/p','craniotomy','GCS','stupor','HOB','Mannitol'],
    mc:{
      q:'**SBP 상승 + 서맥(HR 54) + GCS 하락 + 동공 변화**가 의미하는 응급 상태는?',
      opts:[
        '두개내압 상승(IICP) 및 뇌탈출 위험 (즉시 담당의 노티)',
        '기립성 저혈압으로 인한 일시적 어지럼',
        '만성 치매의 서서히 진행하는 양상',
        '정상적인 수술 후 회복 과정'
      ],
      ans:0,
      why:'수축기 혈압 상승·맥압 확장·서맥(Cushing triad)과 GCS 급락(12→8), 동공 확대/고정은 전형적인 두개내압 상승(IICP) 응급 신호입니다.'
    },
    sa:{
      q:'`craniotomy`는 어떤 수술인가요? (한글 3글자)',
      hint:'crani/o(두개골) + -tomy(절개)',
      accept:['개두술','두개골절개술','두개골 절개'],
      requireAll:[['개두','두개']],
      ansText:'개두술 (두개골을 엶)'
    },
    decode:[
      'SAH = 지주막하출혈, s/p = ~을 한 상태',
      'POD #1 = 수술 후 1일차 (Post-Operative Day 1)',
      'stupor = 혼미 (강한 자극에만 반응), Mannitol = 삼투성 이뇨제(뇌압 하강)'
    ],
    action:'즉시 신경외과 담당의에게 노티하고, 침상머리 30도 상승·목 중립 유지·기침/흡인 최소화 등 IICP 예방 간호를 시행합니다.'
  },
  {
    id:'chf-12', area:'내과', dept:'심장내과', lvl:'기본',
    pt:'오OO', sex:'M', age:76, ward:'72병동 701호', day:'HD #3',
    allergy:'NKDA',
    vs:[['BP','144/86',0],['HR','62',0],['RR','24',1],['BT','36.7',0],['SpO2','91%',1]],
    dx:'CHF, Pulmonary edema',
    cc:'Orthopnea, bilateral leg pitting edema (2+)',
    orders:`Fowler position / O2 3L/min via NC
Furosemide 40mg IV bid
Digoxin 0.125mg PO qd (HR < 60 시 보류)
Daily BW, Strict I/O, Low salt diet`,
    labs:[['BNP','1,420 pg/mL','< 100','H'],['K+','3.2 mEq/L','3.5~5.1','L']],
    note:'양측 폐기저부 crackle 청진됨. 어제보다 체중 1.2kg 증가.',
    terms:['CHF','Orthopnea','crackle','BNP','Furosemide','Digoxin','qd','I/O'],
    mc:{
      q:'이 환자에서 `Furosemide`(고리작용이뇨제)와 `Digoxin`을 함께 쓸 때 **특히 주의해야 할 수치**는?',
      opts:[
        'K+ 3.2 (저칼륨혈증) — 디곡신 독성·부정맥 위험을 높임',
        '체온 36.7도 (저체온 위험)',
        'SpO2 91% (산소 중독 위험)',
        '혈압 144/86 (저혈압 쇼크)'
      ],
      ans:0,
      why:'푸로세미드는 칼륨을 배출시켜 저칼륨혈증(K+ 3.2)을 잘 일으키는데, 저칼륨혈증 상태에서는 디곡신 독성(부정맥·오심·시각이상) 위험이 크게 올라갑니다.'
    },
    sa:{
      q:'디곡신(Digoxin) 투여 전에 **1분간** 반드시 확인해야 하는 맥박은?',
      hint:'가슴(심장 끝)에서 청진기로 듣는 맥박',
      accept:['심첨맥박','apical pulse','심첨 맥박'],
      requireAll:[['심첨','apical']],
      ansText:'심첨맥박 (Apical pulse) 1분간 확인 — 성인 60회 미만이면 보류·보고'
    },
    decode:[
      'CHF = 울혈성 심부전, BNP = 심부전 평가 지표',
      'crackle = 수포음 (폐포에 액체), orthopnea = 기좌호흡',
      'qd = 매일 1회 (오류 위험 약어 → daily로 풀어 쓰기 권장)'
    ],
    action:'매일 같은 시간·같은 옷·같은 저울로 체중(BW)을 측정하고 I/O 균형과 저칼륨혈증 여부를 확인해 보고합니다.'
  },
  {
    id:'sepsis-13', area:'응급·ICU', dept:'감염내과', lvl:'기본',
    trend:['BT: 37.8 → 38.5 → 39.1℃ ↑','BP: 114/70 → 98/62 → 88/52 ↓'],
    pt:'서OO', sex:'F', age:64, ward:'ER 6번', day:'내원 당일',
    allergy:'NKDA',
    vs:[['BP','88/52',1],['HR','122',1],['RR','24',1],['BT','39.1',1],['SpO2','94%',0]],
    dx:'Urosepsis, Acute pyelonephritis',
    cc:'Lt flank pain, chills, dysuria',
    orders:`Blood culture x2 & Urine culture STAT
Ceftriaxone 2g IV (배양 채취 직후 투여!)
NS 30mL/kg IV resuscitation
Lactate, CBC, CRP, U/A`,
    labs:[['WBC','19,200','4k~10k','H'],['CRP','18.4 mg/dL','< 0.5','H'],['Lactate','3.8 mmol/L','< 2.0','H'],['U/A','Pyuria 3+, Nitrite (+)','Negative','H']],
    note:'옆구리 타진통(CVAT) 좌측 양성. Foley catheter 삽입 후 소변배양 채취 예정.',
    terms:['pyelonephritis','dysuria','pyuria','U/A','CRP','WBC','STAT','NS'],
    mc:{
      q:'패혈증 의심 환자에서 **처치 순서가 올바른 것**은?',
      opts:[
        '혈액·소변 배양검사를 먼저 채취한 직후 항생제(Ceftriaxone)를 정맥 투여한다.',
        '항생제를 먼저 맞히고 다음 날 아침에 혈액배양을 나간다.',
        '체온이 37도 이하로 떨어질 때까지 수액을 주지 않는다.',
        'Lactate가 높아 경구 완하제를 즉시 투여한다.'
      ],
      ans:0,
      why:'원인균이 항생제에 의해 억제되면 배양검사에서 균이 검출되지 않을 수 있어, 반드시 항생제 투여 전에 배양(Blood/Urine culture)을 채취한 뒤 지체 없이 항생제를 시작합니다.'
    },
    sa:{
      q:'`dysuria`와 `pyuria`의 뜻을 각각 적어 보세요.',
      hint:'-uria = 소변 상태',
      accept:['배뇨곤란, 농뇨','배뇨통, 농뇨','배뇨곤란 농뇨'],
      requireAll:[['배뇨','소변'],['농뇨','고름']],
      ansText:'dysuria = 배뇨곤란(배뇨통), pyuria = 농뇨(소변에 고름)'
    },
    decode:[
      'pyelonephritis = 신우신염 (옆구리 통증·발열)',
      'U/A = 요검사, Lactate 상승 = 조직 저관류(패혈증 지표)',
      'NS = 0.9% 생리식염수'
    ],
    action:'저혈압·고열·빈맥이 있는 패혈증 응급 상황으로, 배양 후 신속한 항생제와 수액 투여 및 시간당 소변량(목표 ≥ 0.5mL/kg/hr) 관찰이 핵심입니다.'
  },
  {
    id:'fx-14', area:'외과·수술', dept:'정형외과', lvl:'심화',
    pt:'문OO', sex:'M', age:24, ward:'91병동 903호', day:'HD #1',
    allergy:'NKDA',
    vs:[['BP','126/78',0],['HR','106',1],['RR','20',0],['BT','37.1',0],['SpO2','98%',0]],
    dx:'Lt tibia shaft open fracture s/p ORIF',
    cc:'진통제(opioid) 투여 후에도 극심한 종아리 통증',
    orders:`Cast/dressing loosening if tight
Distal CMS (Circulation, Motor, Sensation) q1h
R/O Compartment syndrome — notify OS immediately`,
    labs:[['CK','1,840 U/L','30~200','H'],['WBC','12,400','4k~10k','H']],
    note:'발가락을 수동으로 펴줄 때(passive stretch) 극심한 통증, 발등 맥박(DP pulse) 약화, 발끝 저림(paresthesia) 호소.',
    terms:['open fracture','ORIF','paresthesia','opioid','R/O'],
    mc:{
      q:'이 환자에게서 의심되는 **응급 합병증**과 가장 알맞은 대처는?',
      opts:[
        '구획증후군 — 붕대·부목을 느슨하게 하고 다리를 심장 높이 정도로 두며 즉시 정형외과에 보고한다.',
        '정상적인 수술 통증 — 진통제만 주고 아침까지 지켜본다.',
        '단순 염좌 — 얼음찜질과 강한 압박붕대를 더 단단히 감는다.',
        '골다공증 — 칼슘제만 처방한다.'
      ],
      ans:0,
      why:'진통제로 조절되지 않는 통증, 수동 신전 시 극심한 통증, 저림(paresthesia), 맥박 약화는 구획증후군(compartment syndrome)의 대표 신호이며 방치 시 조직 괴사가 오므로 응급 보고가 필수입니다.'
    },
    sa:{
      q:'`ORIF`의 한국어 정식 이름은 무엇인가요?',
      hint:'Open Reduction and Internal Fixation',
      accept:['관혈적 정복 내고정술','관혈적정복내고정술','관혈적 정복 및 내고정술'],
      requireAll:[['관혈적','정복'],['내고정']],
      ansText:'관혈적 정복 내고정술 (절개해 뼈를 맞추고 핀/판으로 고정)'
    },
    decode:[
      'open fracture = 개방골절 (피부 손상으로 감염 위험)',
      'paresthesia = 감각이상 (저리거나 따끔거림)',
      'CMS = 순환·운동·감각 확인'
    ],
    action:'압박되는 드레싱/붕대를 즉시 확인하고, 사지를 심장보다 과도하게 올리지 않도록 주의하며(혈류 저하 방지), 응급 근막절개술 가능성을 대비합니다.'
  },
  {
    id:'eye-15', area:'산부·소아·감각', dept:'안과 / 병동', lvl:'기본',
    pt:'유OO', sex:'F', age:68, ward:'안과 외래', day:'추적관찰',
    allergy:'NKDA',
    vs:[['BP','130/80',0],['HR','74',0],['RR','16',0],['BT','36.5',0],['SpO2','98%',0]],
    dx:'Glaucoma (OU), Cataract (OS)',
    cc:'안구 묵직함, 시야가 뿌옇게 보임',
    orders:`Antiglaucoma eye drop 1 gtt OU bid
Mydriatic eye drop 1 gtt OS (검사 전)
IOP check & VA test f/u`,
    labs:[['IOP OD','26 mmHg','10~21','H'],['IOP OS','29 mmHg','10~21','H']],
    note:'녹내장 환자에게 산동제(mydriatic)는 안압 상승 위험이 있어 주의. 점안 후 누점 압박 교육.',
    terms:['OU','OS','OD','gtt','bid','IOP','VA','f/u','Mydriatic'],
    mc:{
      q:'점안 처방 `1 gtt OU bid`와 `1 gtt OS`를 맞게 읽은 것은?',
      opts:[
        '양쪽 눈에 1방울씩 하루 2회, 왼쪽 눈에 1방울',
        '오른쪽 눈에 1방울씩 하루 2회, 양쪽 귀에 1방울',
        '왼쪽 귀에 1방울씩 하루 2회, 오른쪽 눈에 1방울',
        '양쪽 귀에 1방울씩 하루 4회, 왼쪽 눈에 1방울'
      ],
      ans:0,
      why:'OD=오른쪽 눈, OS=왼쪽 눈, OU=양쪽 눈! (AD/AS/AU는 귀). gtt=방울, bid=하루 2회입니다.'
    },
    sa:{
      q:'`mydriatic`과 `miotic` 중 **동공을 넓히는 약**은 어느 것인가요?',
      hint:'"긴 단어가 크게!"',
      accept:['mydriatic','산동제'],
      requireAll:[['mydriatic','산동']],
      ansText:'mydriatic (산동제) — miotic은 축동제(동공을 좁힘)'
    },
    decode:[
      'IOP = 안압 (정상 약 10~21mmHg), VA = 시력',
      'Glaucoma = 녹내장, Cataract = 백내장',
      'f/u = 추적관찰 (follow up)'
    ],
    action:'점안약은 약병 끝이 눈에 닿지 않게 점안하고, 녹내장 점안제는 전신 흡수 방지를 위해 내안각(누점)을 가볍게 눌러 주도록 교육합니다.'
  },
  {
    id:'endo-16', area:'투약·안전', dept:'내분비내과 / 영상의학과', lvl:'심화',
    pt:'배OO', sex:'M', age:60, ward:'외래 검사실', day:'검사 전날',
    allergy:'Iodine contrast (이전 두드러기)',
    vs:[['BP','134/82',0],['HR','78',0],['RR','16',0],['BT','36.6',0],['SpO2','98%',0]],
    dx:'DM type 2, R/O HCC (간세포암)',
    cc:'상복부 불편감, 체중 감소',
    orders:`Abd CT with contrast 예정
Metformin 1,000mg PO bid pc — 검사 전후 Hold 지시 확인
Pre-medication for contrast allergy`,
    labs:[['Cr','1.5 mg/dL','0.7~1.3','H'],['eGFR','49 mL/min','> 60','L'],['HbA1c','7.9%','< 6.5','H']],
    note:'이전 조영제 CT 후 urticaria(두드러기) 및 가려움(pruritus) 과거력 있음.',
    terms:['HCC','PO','bid','pc','HbA1c','eGFR','urticaria','pruritus'],
    mc:{
      q:'조영제 CT를 앞둔 이 환자에게 **반드시 확인해야 할 2가지 핵심**은?',
      opts:[
        '메트포르민(Metformin) 일시 중단 여부와 조영제 알레르기 전처치 확인',
        '레보티록신 아침 공복 복용 여부와 혈액배양 채취',
        '디곡신 심첨맥박과 아나필락시스용 항응고제 투여',
        '24시간 소변 수집과 KCl 직접 IV push'
      ],
      ans:0,
      why:'신기능 저하(eGFR 49)가 있는 당뇨 환자에서 조영제와 Metformin이 겹치면 젖산산증 위험이 있어 검사 전후 보류(Hold) 확인이 필요하며, 이전 조영제 알레르기(두드러기)에 대한 전처치 확인도 필수입니다.'
    },
    sa:{
      q:'`PO bid pc`를 한글로 풀어 써 보세요.',
      hint:'PO=경구, bid=하루 2회, pc=식?',
      accept:['경구로 하루 2회 식후','경구 하루 2회 식후','경구 하루 두 번 식후','경구 1일 2회 식후'],
      requireAll:[['경구'],['2회','두 번','두번'],['식후']],
      ansText:'경구로 하루 2회, 식후에 복용'
    },
    decode:[
      'HCC = 간세포암, HbA1c = 당화혈색소 (2~3개월 평균 혈당)',
      'urticaria = 두드러기, pruritus = 가려움',
      'Hold = 잠시 보류'
    ],
    action:'검사 전 금식 시간, 조영제 알레르기 과거력(스테로이드/항히스타민 전처치), 신기능(Cr/eGFR), Metformin 보류 및 재복용 시점을 확인하세요.'
  },
  {
    id:'tb-17', area:'내과', dept:'호흡기내과 (격리)', lvl:'기본',
    pt:'신OO', sex:'M', age:41, ward:'음압격리병실 1번', day:'HD #1',
    allergy:'NKDA',
    vs:[['BP','118/74',0],['HR','92',0],['RR','20',0],['BT','37.9',1],['SpO2','95%',0]],
    dx:'R/O Pulmonary TB (결핵)',
    cc:'3주간 기침, 미열, 야간 발한, 소량의 hemoptysis',
    orders:`Airborne precaution (N95 mask, 음압격리)
AFB stain x3 (consecutive mornings)
Sputum culture & CXR
Antitubercular drug (HERZ) 예정`,
    labs:[['AFB stain','2+','Negative','H'],['ESR','48 mm/hr','< 15','H']],
    note:'기침 시 혈담(hemoptysis) 소량. 면회객 및 의료진 N95 마스크 착용 필수.',
    terms:['TB','hemoptysis','AFB stain','CXR','ESR'],
    mc:{
      q:'이 환자의 `hemoptysis`와 격리 주의 유형으로 옳은 것은?',
      opts:[
        '객혈(기침할 때 피가 나옴) — 공기주의(Airborne precaution)',
        '토혈(피를 토함) — 비말주의',
        '혈뇨(소변에 피) — 접촉주의',
        '비출혈(코피) — 보호격리'
      ],
      ans:0,
      why:'결핵(TB)은 공기 전파 감염이므로 음압격리와 N95 마스크가 필요한 공기주의(airborne precaution)를 적용합니다. hemoptysis는 객혈입니다.'
    },
    sa:{
      q:'`CXR`과 `ESR`의 한글 뜻을 적어 보세요.',
      hint:'CXR = 흉부 O선, ESR = 적혈구 OOOO',
      accept:['흉부 X선, 적혈구침강속도','흉부엑스레이, 적혈구침강속도'],
      requireAll:[['흉부'],['적혈구침강','침강속도']],
      ansText:'CXR = 흉부 X선, ESR = 적혈구침강속도 (염증 지표)'
    },
    decode:[
      'AFB stain = 항산균 도말검사 (결핵균 확인)',
      'hemoptysis = 객혈 (호흡기 출혈) vs hematemesis = 토혈 (소화기 출혈)',
      'Antitubercular drug = 항결핵제 (여러 약 장기 병용)'
    ],
    action:'항결핵제는 내성을 막기 위해 처방된 여러 약을 임의로 중단하지 않고 장기간 규칙적으로 복용하도록 교육합니다.'
  },
  {
    id:'dnr-18', area:'투약·안전', dept:'병동 야간 인계', lvl:'기본',
    pt:'안OO', sex:'M', age:84, ward:'302호', day:'HD #9',
    allergy:'NKDA',
    vs:[['BP','104/66',0],['HR','88',0],['RR','22',0],['BT','37.8',1],['SpO2','93%',0]],
    dx:'Pneumonia, CKD, DNR consent (+)',
    cc:'야간 갑자기 헛소리와 초조함 (delirium)',
    orders:`Fall precaution, Side rail up
R/O Delirium vs Dementia
V/S q4h, Check O2 saturation & U/A`,
    labs:[['SpO2','93%','>= 95%','L'],['WBC','13,100','4k~10k','H']],
    note:'낮에는 사람·장소 잘 알아보았으나(alert) 22시부터 갑자기 시간·장소 혼란, 수액줄 잡아당김. 보호자 DNR 동의서 작성 완료.',
    terms:['DNR','delirium','dementia','V/S','U/A'],
    mc:{
      q:'이 환자의 야간 의식 변화를 **`dementia`(치매)**가 아니라 **`delirium`(섬망)**으로 보는 결정적 단서는?',
      opts:[
        '낮에는 정상이었으나 야간에 **갑자기(급성)** 시작되고 주의력이 변동해서',
        '84세 고령이기 때문',
        'DNR 동의서가 작성되어 있어서',
        '항상 수년 동안 서서히 진행하기 때문에'
      ],
      ans:0,
      why:'섬망(delirium)은 급성 발병·시간에 따른 변동·주의력 저하가 특징이며 감염·저산소증·약물·환경 변화가 원인이 될 수 있습니다. 치매(dementia)는 만성·점진적입니다.'
    },
    sa:{
      q:'`DNR`의 영어 원문 또는 한글 뜻을 적어 보세요.',
      hint:'심폐소생술과 관련된 사전 결정',
      accept:['심폐소생술 거부','do not resuscitate','소생술 거부','연명의료 거부'],
      requireAll:[['심폐소생술','소생술','resuscitate']],
      ansText:'Do Not Resuscitate (심폐소생술 거부 결정)'
    },
    decode:[
      'delirium = 섬망 (급성·변동), dementia = 치매 (만성·진행)',
      'fall precaution = 낙상 주의, side rail up = 침상 난간 올리기',
      'V/S = 활력징후'
    ],
    action:'갑작스런 섬망은 저산소증(SpO2 93%), 감염(발열 37.8·WBC 상승), 요저류, 통증이 숨어 있을 수 있으므로 원인을 먼저 확인하고 낙상·관 발거를 예방하세요.'
  },
  {
    id:'anaph-19', area:'응급·ICU', dept:'병동 응급상황', lvl:'기본',
    pt:'임OO', sex:'F', age:35, ward:'53병동 515호', day:'HD #1',
    allergy:'Seafood',
    vs:[['BP','76/44',1],['HR','134',1],['RR','28',1],['BT','36.9',0],['SpO2','87%',1]],
    dx:'Anaphylaxis (IV 항생제 투여 5분 후)',
    cc:'전신 urticaria, 호흡곤란, 목이 부어오르는 느낌',
    orders:`Stop suspected IV antibiotic immediately
Call Code Blue / Notify STAT
Epinephrine 0.3mg IM STAT (outer thigh)
O2 10L/min via non-rebreather mask
NS rapid IV bolus`,
    labs:[],
    note:'목에서 고음의 stridor 청진됨. 급격한 혈압 저하 및 전신 발적·부종.',
    terms:['Anaphylaxis','urticaria','stridor','IM','STAT','NS'],
    mc:{
      q:'아나필락시스에서 **가장 먼저 투여해야 할 1차 응급 약물**과 `stridor`의 뜻은?',
      opts:[
        '에피네프린(IM), 상기도 폐쇄 시 들리는 고음(협착음)',
        '경구 항히스타민제, 폐포 액체 소리(수포음)',
        '제산제, 좁은 소기도의 쌕쌕 소리(천명음)',
        '이뇨제, 심장 판막 잡음'
      ],
      ans:0,
      why:'아나필락시스의 1차 생명을 구하는 약물은 에피네프린(IM)입니다. stridor는 상기도 폐쇄의 고음으로 즉시 기도 확보를 대비해야 하는 응급 징후입니다.'
    },
    sa:{
      q:'`IM`과 `SC`는 각각 어떤 주사 경로인가요?',
      hint:'muscle / subcutaneous',
      accept:['근육주사, 피하주사','근육 내, 피하','근육, 피하'],
      requireAll:[['근육'],['피하']],
      ansText:'IM = 근육 내(intramuscular), SC = 피하(subcutaneous)'
    },
    decode:[
      'Anaphylaxis = 급성 전신 알레르기 반응 (응급!)',
      'urticaria = 두드러기, stridor = 협착음',
      'Code Blue = 원내 심정지 방송'
    ],
    action:'원인 항생제를 즉시 중단하되 IV 라인은 생리식염수로 유지(확보)하고, 에피네프린 IM 투여·고유량 산소·기도 확보를 동시에 진행합니다.'
  },
  {
    id:'tkr-20', area:'외과·수술', dept:'정형외과', lvl:'기본',
    pt:'구OO', sex:'F', age:73, ward:'92병동 912호', day:'POD #2',
    allergy:'NKDA',
    vs:[['BP','124/76',0],['HR','78',0],['RR','16',0],['BT','36.9',0],['SpO2','97%',0]],
    dx:'OA (Lt knee) s/p Lt TKR',
    cc:'무릎 운동 시 통증 (NRS 4)',
    orders:`CPM & ROM exercise
PT (Physical Therapy) at 14:00
Heparin lock keep
Analgesic PRN pain
Elastic stocking (DVT prophylaxis)`,
    labs:[['Hb','10.4 g/dL','12~16','L']],
    note:'수술 부위 dressing clean. 발끝 감각·순환 양호. 보행기(walker)로 early ambulation 시작.',
    terms:['OA','TKR','POD','ROM','PT','DVT','PRN','dressing','ambulation'],
    mc:{
      q:'이 차트에서 `PT at 14:00`와 `DVT prophylaxis`의 뜻은?',
      opts:[
        '오후 2시 물리치료, 심부정맥혈전증 예방',
        '오후 2시 프로트롬빈시간 채혈, 당뇨병 예방',
        '오후 2시 폐기능검사, 욕창 예방',
        '오후 2시 환자 퇴원, 낙상 예방'
      ],
      ans:0,
      why:'PT는 문맥에 따라 물리치료(Physical Therapy), 혈액검사(Prothrombin Time), 환자(Patient)로 쓰입니다. 정형외과 재활 시간표라면 물리치료입니다.'
    },
    sa:{
      q:'`TKR`과 `THR`은 각각 어느 관절을 치환하는 수술인가요?',
      hint:'K = knee, H = hip',
      accept:['무릎관절, 엉덩관절','슬관절, 고관절','무릎, 엉덩이'],
      requireAll:[['슬관절','무릎'],['고관절','엉덩']],
      ansText:'TKR = 슬관절(무릎) 전치환술, THR = 고관절(엉덩관절) 전치환술'
    },
    decode:[
      'OA = 골관절염 (퇴행성 관절염)',
      'ROM = 관절가동범위, early ambulation = 조기이상(보행)',
      'heparin lock = 수액을 빼고 남겨 둔 정맥로'
    ],
    action:'수술 후 부동으로 인한 DVT 예방(탄력스타킹·조기보행)과 낙상 예방, 통증 조절 및 수술 부위 출혈·감염 징후를 관찰합니다.'
  }

  ,{
    id:'derm-21', area:'내과', dept:'피부과 / 감염내과', lvl:'기본',
    pt:'고OO', sex:'F', age:79, ward:'62병동 608호', day:'HD #5',
    allergy:'NKDA',
    vs:[['BP','122/74',0],['HR','90',0],['RR','18',0],['BT','38.0',1],['SpO2','96%',0]],
    trend:['피부 범위: 종아리 반점 → 열감·부종 확산(erythema)','욕창 크기: 3×3cm → 4×4cm, 삼출물(pus) 증가'],
    dx:'Cellulitis (Rt leg), Pressure injury stage 3 (sacrum)',
    cc:'오른쪽 다리 발적·열감·부종, 꼬리뼈 부위 욕창 악화',
    orders:`Wound culture & swab (항생제 변경 전 채취)
Debridement 예정 (괴사조직 제거)
Position change q2h (체위변경)
Wet dressing bid`,
    labs:[['WBC','14,200','4k~10k','H'],['CRP','9.6 mg/dL','< 0.5','H']],
    note:'꼬리뼈 부위 Stage 3 pressure injury. 흑색 괴사조직 관찰됨.',
    terms:['Cellulitis','Pressure injury','Debridement','erythema','q2h','bid','dressing'],
    mc:{
      q:'욕창(pressure injury) 예방과 치유의 가장 기본 간호와 `debridement`의 뜻은?',
      opts:[
        '2시간마다 체위변경(q2h), 괴사조직 제거(변연절제)',
        '하루 한 번 마사지 후 고정, 피부이식',
        '온찜질로 땀 배출, 절개배농',
        '항진균제 도포, 봉합술'
      ],
      ans:0,
      why:'욕창 예방의 핵심은 압력 분산(2시간마다 체위변경)이고, debridement는 치유를 방해하는 죽은 조직을 제거하는 변연절제입니다.'
    },
    sa:{
      q:'`cellulitis`와 `erythema`의 한글 뜻을 각각 적어 보세요.',
      hint:'진피·피하조직 감염 / 피부가 붉어짐',
      accept:['연조직염, 홍반','봉와직염, 홍반'],
      requireAll:[['연조직','봉와직'],['홍반']],
      ansText:'연조직염(봉와직염), 홍반(피부가 붉어짐)'
    },
    decode:['Cellulitis = 연조직염(봉와직염)','Debridement = 변연절제(괴사조직 제거)','q2h = 2시간마다'],
    action:'상처 배양검사는 항생제 투여 전에 채취하고, 발적 경계선에 펜으로 표시해 확산 여부를 매일 추적합니다.'
  },
  {
    id:'ob-22', area:'산부·소아·감각', dept:'산부인과', lvl:'심화',
    pt:'나OO', sex:'F', age:36, ward:'분만실 1번', day:'IUP 35+0wks',
    allergy:'NKDA',
    vs:[['BP','168/108',1],['HR','92',0],['RR','11',1],['BT','36.6',0],['SpO2','95%',0]],
    trend:['BP: 148/92 → 156/100 → 168/108 mmHg ↑','RR: 18 → 14 → 11회/분 ↓ (억제 주의!)'],
    dx:'Severe Preeclampsia, R/O Eclampsia',
    cc:'심한 두통, 시야 흐림, 상복부 통증',
    orders:`MgSO4 IV continuous (자간증 경련 예방) — MSO4(모르핀)와 절대 혼동 금지!
Check DTR (심부건반사), RR, I/O q1h
Keep calcium gluconate (해독제) bedside`,
    labs:[['Urine protein','3+','Negative','H'],['PLT','108,000','150k~450k','L']],
    note:'슬개건 반사(DTR) 소실, 호흡수 11회/분으로 저하됨. MgSO4 독성 의심되어 즉시 보고 필요.',
    terms:['Preeclampsia','Eclampsia','MgSO4','MSO4','DTR','RR','I/O'],
    mc:{
      q:'**RR 11회/분 저하 + DTR(건반사) 소실** 소견에서 즉시 취해야 할 조치는?',
      opts:[
        '황산마그네슘(MgSO4) 독성을 의심해 주입 중단/노티하고 해독제(글루콘산칼슘)를 준비한다.',
        '모르핀(MSO4)으로 착각해 날록손을 즉시 투여한다.',
        '자간증 예방을 위해 MgSO4 주입 속도를 2배로 올린다.',
        '정상 반응이므로 내일 아침까지 지켜본다.'
      ],
      ans:0,
      why:'MgSO4 독성의 대표 신호는 호흡억제(RR < 12), 심부건반사(DTR) 소실, 소변량 감소입니다. 해독제는 글루콘산칼슘(calcium gluconate)이며 MSO4(모르핀)와 절대 혼동하면 안 됩니다.'
    },
    sa:{
      q:'`MgSO4`와 `MSO4` 중 **자간증 경련 예방약**은 어느 것인가요?',
      hint:'마그네슘(Mg) vs 모르핀(M)',
      accept:['mgso4','황산마그네슘'],
      requireAll:[['mgso4','마그네슘']],
      ansText:'MgSO4 (황산마그네슘) — MSO4는 모르핀(마약성 진통제)'
    },
    decode:['Preeclampsia = 자간전증, Eclampsia = 자간증(경련 동반)','MgSO4 = 황산마그네슘 (오류 위험 약어 → 풀어 쓰기 권장)','DTR = 심부건반사'],
    action:'자간전증 환자는 조용하고 어두운 환경을 유지하고 경련 대비(흡인기·산소·침상 패드)를 해 두며, RR·DTR·U/O를 매시간 확인합니다.'
  },
  {
    id:'thy-23', area:'외과·수술', dept:'내분비외과', lvl:'심화',
    pt:'변OO', sex:'F', age:46, ward:'81병동 802호', day:'POD #0',
    allergy:'NKDA',
    vs:[['BP','128/78',0],['HR','104',1],['RR','22',1],['BT','36.9',0],['SpO2','94%',0]],
    trend:['입술 주변·손끝 저림: 없음 → 점점 심해짐','목소리: 정상 → 쉰 목소리 + 답답함'],
    dx:'Thyroid cancer s/p Total thyroidectomy',
    cc:'입술·손끝 저림, 근육 떨림(tetany 의심), 목 부기',
    orders:`Keep tracheostomy set bedside
Check Serum Ca2+ & PTH STAT
Monitor voice, dyspnea, neck swelling q1h`,
    labs:[['Ca2+','6.9 mg/dL','8.6~10.2','L']],
    note:'Chvostek sign 양성(뺨 톡톡 치면 입꼬리 떨림). 수술 부위 드레싱 뒤쪽 목덜미 피 스밈 확인 필요.',
    terms:['thyroidectomy','tetany','dyspnea','tracheostomy','STAT'],
    mc:{
      q:'갑상샘절제술 직후 `Ca2+ 6.9`와 `입술·손끝 저림(tetany)`이 나타난 이유는?',
      opts:[
        '수술 중 부갑상샘 손상으로 인한 저칼슘혈증',
        '갑상샘호르몬 과다로 인한 고혈당증',
        '항생제 알레르기로 인한 아나필락시스',
        '수분 과다로 인한 부종'
      ],
      ans:0,
      why:'갑상샘 뒤에 붙어 있는 부갑상샘이 손상되면 PTH(부갑상샘호르몬)가 줄어 저칼슘혈증(tetany, 저림, Chvostek/Trousseau 징후)이 생깁니다.'
    },
    sa:{
      q:'저칼슘혈증으로 근육이 뻣뻣하게 강직되는 증상 용어는?',
      hint:'t로 시작하는 6글자 (한글 또는 영문)',
      accept:['tetany','테타니'],
      requireAll:[['tetany','테타니']],
      ansText:'tetany (테타니)'
    },
    decode:['Total thyroidectomy = 갑상샘 전절제술','tracheostomy set = 기관절개술 세트 (기도폐쇄 대비)','tetany = 저칼슘혈증으로 인한 근육 강직'],
    action:'목 부종·호흡곤란·쉰 목소리를 최우선 감시하고(뒤쪽 목덜미 출혈 확인), 기관절개 세트를 침상 옆에 비치합니다.'
  },
  {
    id:'gb-24', area:'내과', dept:'소화기내과', lvl:'기본',
    pt:'마OO', sex:'M', age:50, ward:'52병동 503호', day:'HD #1',
    allergy:'NKDA',
    vs:[['BP','108/68',0],['HR','108',1],['RR','22',1],['BT','37.7',1],['SpO2','96%',0]],
    trend:['Amylase: 180 → 640 → 1,280 U/L ↑','통증(NRS): 4 → 7 → 9 (등으로 뻗치는 통증)'],
    dx:'Acute pancreatitis s/p ERCP',
    cc:'심한 상복부 통증(등 방사), 구토',
    orders:`Strict NPO (췌장 휴식!)
NS 1L IV 150mL/hr
Pain control (IV analgesic)
Amylase, Lipase, Ca2+ f/u`,
    labs:[['Amylase','1,280 U/L','30~110','H'],['Lipase','940 U/L','10~140','H'],['Ca2+','7.8 mg/dL','8.6~10.2','L']],
    note:'ERCP 후 발생한 급성 췌장염. 무릎을 가슴 쪽으로 구부린 자세로 통증 완화.',
    terms:['pancreatitis','ERCP','NPO','NS','IV','f/u'],
    mc:{
      q:'급성 췌장염 환자에서 **`Strict NPO`(엄격한 금식)**를 지시한 주된 이유는?',
      opts:[
        '췌장 효소 분비를 억제해 췌장의 자가소화와 염증을 줄이기 위해',
        '담낭의 결석을 녹이기 위해',
        '장내 유산균을 늘리기 위해',
        '위식도역류질환을 진단하기 위해'
      ],
      ans:0,
      why:'음식이 들어가면 췌장 소화효소가 분비되어 스스로를 손상시키므로(자가소화), 초기 치료의 핵심은 금식(NPO)과 충분한 수액·통증 조절입니다.'
    },
    sa:{
      q:'급성 췌장염 진단에 가장 대표적인 두 효소 검사는?',
      hint:'a와 l로 시작하는 효소 (한글 또는 영문)',
      accept:['아밀라아제, 리파아제','amylase, lipase','아밀라제, 리파제'],
      requireAll:[['아밀라','amylase'],['리파','lipase']],
      ansText:'Amylase & Lipase (아밀라아제·리파아제)'
    },
    decode:['ERCP = 내시경역행담췌관조영술','pancreatitis = 췌장염','Strict NPO = 엄격한 금식'],
    action:'금식 유지, 충분한 IV 수액 공급, 통증 사정, 저칼슘혈증·호흡곤란(ARDS/흉막삼출) 징후를 감시합니다.'
  },
  {
    id:'ent-25', area:'산부·소아·감각', dept:'이비인후과', lvl:'심화',
    pt:'주OO', sex:'F', age:44, ward:'41병동 409호', day:'HD #3',
    allergy:'NKDA',
    vs:[['BP','118/74',0],['HR','76',0],['RR','16',0],['BT','37.2',0],['SpO2','98%',0]],
    trend:['어지럼(vertigo): 가벼움 → 빙빙 도는 현훈 악화','이명(tinnitus): 간헐적 → 지속적'],
    dx:'Chronic Otitis media s/p Tympanoplasty',
    cc:'otalgia, otorrhea, tinnitus, vertigo',
    orders:`Gentamicin (aminoglycoside) IV q8h — ototoxic drug 주의!
Audiometry f/u
Avoid blowing nose & water in ear`,
    labs:[['Cr','1.8 mg/dL','0.7~1.3','H']],
    note:'아미노글리코사이드 항생제 투여 중 이명·현훈·청력 저하 악화 호소. 이독성 의심으로 노티 필요.',
    terms:['Otitis media','Tympanoplasty','otalgia','otorrhea','tinnitus','vertigo','ototoxic drug','Audiometry'],
    mc:{
      q:'이 환자에서 `Gentamicin` 투여 중 **이명·현훈이 악화**되었을 때 의심할 부작용은?',
      opts:[
        '이독성(ototoxicity) — 신기능 저하(Cr 1.8)와 겹쳐 청신경 손상 위험 증가',
        '간독성 — 빌리루빈 상승으로 인한 황달',
        '고혈당 — 인슐린 저항성 악화',
        '갑상샘기능항진증 — 대사 증가'
      ],
      ans:0,
      why:'아미노글리코사이드계(젠타마이신 등)는 대표적인 이독성·신독성 약물입니다. 이명·현훈·청력저하가 나타나면 즉시 담당의에게 보고해야 합니다.'
    },
    sa:{
      q:'`otorrhea`와 `otalgia`의 한글 뜻은 각각 무엇인가요?',
      hint:'ot/o = 귀, -rrhea = 분비, -algia = 통증',
      accept:['이루, 귀통증','귀 분비물, 귀통증','이루, 이통'],
      requireAll:[['이루','분비'],['귀통증','이통','통증']],
      ansText:'otorrhea = 이루(귀 분비물), otalgia = 귀통증(이통)'
    },
    decode:['Tympanoplasty = 고막성형술','vertigo = 현훈(빙빙 도는 어지럼)','Audiometry = 청력검사'],
    action:'귀에 물이 들어가지 않도록 하고 코를 세게 풀지 않게 교육하며, 이독성 증상(이명·어지럼·난청)을 즉시 보고합니다.'
  },
  {
    id:'ped-26', area:'산부·소아·감각', dept:'소아청소년과', lvl:'기본',
    pt:'김OO', sex:'M', age:3, ward:'소아병동 205호', day:'HD #1',
    allergy:'NKDA',
    vs:[['BP','92/58',0],['HR','138',1],['RR','38',1],['BT','39.2',1],['SpO2','92%',1]],
    trend:['BT: 38.1 → 38.7 → 39.2℃ ↑','RR: 28 → 34 → 38회/분 ↑'],
    dx:'RSV Bronchiolitis, Hx of febrile seizure',
    cc:'기침, 콧물(rhinorrhea), 쌕쌕거림, 고열',
    orders:`Antipyretic (Acetaminophen syrup) PO PRN BT >= 38.0 (체중 14kg 기준)
Contact & Droplet precaution
O2 1L/min via NC PRN SpO2 < 92%
Keep suction & padded side rail (seizure precaution)`,
    labs:[['RSV Ag','Positive','Negative','H'],['WBC','11,200','5k~15k','']],
    note:'보호자 불안해함. 과거 39도 이상 열날 때 열성경련(febrile seizure) 1회 있었음.',
    terms:['Bronchiolitis','seizure','rhinorrhea','Antipyretic','PRN','NC','suction'],
    mc:{
      q:'소아 RSV 세기관지염 + 열성경련 과거력 환자 간호로 **가장 알맞은 것**은?',
      opts:[
        '체중 기반 해열제 투여, 접촉·비말주의, 경련 대비(흡인기·안전 난간) 및 호흡수 관찰',
        '열이 나도 해열제를 금지하고 찬물에 담근다.',
        '경련 시 입에 숟가락을 강제로 넣는다.',
        '성인 용량 아스피린을 즉시 먹인다.'
      ],
      ans:0,
      why:'소아 투약은 반드시 체중(kg) 기준으로 계산하며, 경련 시 입에 물건을 넣지 말고 옆으로 눕혀 기도를 확보합니다. (소아 바이러스 열에 아스피린은 라이증후군 위험으로 금기!)'
    },
    sa:{
      q:'`antipyretic`과 `rhinorrhea`의 한글 뜻은?',
      hint:'열을 내리는 약 / 코에서 흐르는 분비물',
      accept:['해열제, 콧물','해열제 콧물'],
      requireAll:[['해열'],['콧물','비루']],
      ansText:'antipyretic = 해열제, rhinorrhea = 콧물'
    },
    decode:['Bronchiolitis = 세기관지염','febrile seizure = 열성경련','Contact & Droplet = 접촉·비말주의'],
    action:'보호자에게 경련 시 대처법(시간 측정, 억지로 잡거나 입에 넣지 않기, 옆으로 눕히기)을 차분히 설명하고 수분 섭취와 SpO2를 감시합니다.'
  },
  {
    id:'psy-27', area:'내과', dept:'정신건강의학과', lvl:'기본',
    pt:'오OO', sex:'F', age:31, ward:'정신건강의학과 보호병동', day:'HD #6',
    allergy:'NKDA',
    vs:[['BP','116/72',0],['HR','84',0],['RR','16',0],['BT','36.6',0],['SpO2','98%',0]],
    trend:['수면시간: 2시간/일 → 5시간/일','목/턱 근육 강직(EPS 의심) 신규 발생'],
    dx:'Major depressive disorder, Bipolar spectrum',
    cc:'불면증(insomnia), 우울감, 최근 항정신병제 증량 후 목 뻣뻣함',
    orders:`Antidepressant (SSRI) PO qd (효과 발현까지 몇 주 소요)
Antipsychotic PO hs
Hypnotic PRN insomnia (낙상 주의!)
Suicide precaution & Safety rounding q15m`,
    labs:[['Na+','137 mEq/L','136~145',''],['TSH','2.1','0.4~4.0','']],
    note:'환자 "약 먹어도 기분이 바로 안 좋아진다"고 호소. hs(취침 시) 약물 복용 후 어지럼 호소.',
    terms:['insomnia','Antidepressant','Antipsychotic','Hypnotic','hs','PRN','qd'],
    mc:{
      q:'항우울제(`Antidepressant`) 복용 교육과 `hs`의 뜻으로 옳은 것은?',
      opts:[
        '항우울제는 효과가 나타나기까지 몇 주 걸릴 수 있음을 설명하고, hs는 취침 시 복용이다.',
        '항우울제는 먹자마자 10분 만에 기분이 좋아지며, hs는 식전이다.',
        '기분이 안 좋으면 임의로 하루에 3배씩 먹어도 된다.',
        'hs는 절반 농도(half-strength)만을 뜻한다.'
      ],
      ans:0,
      why:'항우울제는 보통 2~4주 이상 꾸준히 복용해야 효과가 나타나므로 임의 중단하지 않도록 교육합니다. hs는 hora somni(취침 시)입니다.'
    },
    sa:{
      q:'수면을 유도하는 약(`hypnotic`)과 잠들기 어려운 증상(`insomnia`)의 한글 뜻은?',
      hint:'불면증 / 수면제',
      accept:['수면제, 불면증','불면증, 수면제'],
      requireAll:[['수면제'],['불면']],
      ansText:'hypnotic = 수면제, insomnia = 불면증'
    },
    decode:['hs = 취침 시 (half-strength와 혼동 주의)','Suicide precaution = 자살 안전 주의','rounding = 병실 순회 확인'],
    action:'취침 시 수면·진정제 복용 후 낙상 주의(천천히 일어나기), 자살 위험 신호 지속 관찰, 항정신병제 부작용(근육 강직 등) 보고를 챙깁니다.'
  },
  {
    id:'pacu-28', area:'외과·수술', dept:'마취통증의학과 / PACU', lvl:'심화',
    pt:'류OO', sex:'M', age:56, ward:'회복실(PACU) 4번', day:'OP 직후',
    allergy:'NKDA',
    vs:[['BP','106/68',0],['HR','68',0],['RR','8',1],['BT','36.0',1],['SpO2','89%',1]],
    trend:['RR: 16 → 11 → 8회/분 ↓ (위험!)','SpO2: 98% → 93% → 89% ↓'],
    dx:'s/p Laparoscopic gastrectomy (전신마취 종료 15분)',
    cc:'drowsy, 깊은 수면 양상, 자극에도 느리게 반응',
    orders:`PCA (opioid: Fentanyl) IV keep
O2 5L/min via simple mask
Keep Naloxone bedside`,
    labs:[],
    note:'PCA 버튼 누른 기록 확인됨. 동공 축소(pinpoint pupil), RR 8회/분, SpO2 89%.',
    terms:['gastrectomy','opioid','RR','SpO2','drowsy','IV'],
    mc:{
      q:'회복실 환자의 **RR 8회 + SpO2 89% + 동공 축소**에서 의심할 원인과 해독제는?',
      opts:[
        '마약성 진통제(opioid) 과다로 인한 호흡억제 — 해독제: 날록손(Naloxone)',
        '헤파린 과다로 인한 출혈 — 해독제: 프로타민',
        '와파린 과다로 인한 출혈 — 해독제: 비타민 K',
        '황산마그네슘 독성 — 해독제: 글루콘산칼슘'
      ],
      ans:0,
      why:'마약성 진통제(opioid)의 가장 치명적인 부작용은 호흡억제(RR < 10~12)입니다. 즉시 PCA/opioid를 중단하고 산소 공급·기도 유지·자극과 함께 해독제 날록손(Naloxone)을 준비·투여합니다.'
    },
    sa:{
      q:'마약성 진통제(`opioid`)의 해독제 이름은?',
      hint:'N으로 시작하는 약 (한글 또는 영문)',
      accept:['날록손','naloxone'],
      requireAll:[['날록손','naloxone']],
      ansText:'날록손 (Naloxone)'
    },
    decode:['PACU = 마취회복실','gastrectomy = 위절제술','opioid = 마약성 진통제 (호흡억제·변비 주의)'],
    action:'즉시 환자를 깨워 심호흡을 유도하고, PCA를 잠근 뒤 고유량 산소와 담당의/마취과 호출, 날록손 투여 준비를 동시에 합니다.'
  },
  {
    id:'err-29', area:'투약·안전', dept:'병동 투약안전 훈련', lvl:'심화',
    pt:'박OO', sex:'F', age:63, ward:'73병동 710호', day:'HD #2',
    allergy:'NKDA',
    vs:[['BP','132/78',0],['HR','80',0],['RR','18',0],['BT','36.6',0],['SpO2','97%',0]],
    trend:['어제 인슐린 투여량: 8 units → 오늘 처방이 "8U"로 적혀 80으로 오독 위험'],
    dx:'DM type 2, Atrial fibrillation',
    cc:'정기 투약 오더 확인 필요',
    orders:`Regular Insulin 8U SC ac (주의: "U" → "units"로!)
Digoxin .25mg PO qd (주의: leading zero 누락! → "0.25mg daily")
Warfarin 2mg PO qod (주의: "qod" → "every other day")`,
    labs:[['BST','192 mg/dL','70~110','H'],['PT/INR','2.4','2.0~3.0','']],
    note:'고위험 오류 약어(Do Not Use list) 확인 훈련용 차트입니다.',
    terms:['SC','ac','qd','qod','PO','PT/INR','BST'],
    mc:{
      q:'다음 중 **가장 안전한 처방 표기**로 고친 것은?',
      opts:[
        'Regular Insulin 8 units subcut / Digoxin 0.25mg daily / Warfarin 2mg every other day',
        'Regular Insulin 8U SQ / Digoxin .25mg qd / Warfarin 2mg qod',
        'Regular Insulin 8IU SC / Digoxin 0.250mg qd / Warfarin 2mg hs',
        'Regular Insulin 8U IV push / Digoxin 2.5mg qod'
      ],
      ans:0,
      why:'"U"는 0으로, ".25"는 25로(leading zero 누락!), "qd"와 "qod"는 서로 혼동되기 쉬워 실제 투약 사고가 많습니다. 항상 units, 0.25mg, daily, every other day로 풀어 쓰는 것이 원칙입니다.'
    },
    sa:{
      q:'`qd`와 `qod`는 각각 무슨 뜻인가요? (쉼표로 구분)',
      hint:'매일 1회 / 격일',
      accept:['매일 1회, 격일','매일1회, 격일','하루 1회, 격일'],
      requireAll:[['매일','하루 1회','하루1회'],['격일']],
      ansText:'qd = 매일 1회 (daily 권장), qod = 격일 (every other day 권장)'
    },
    decode:['U/IU → units로 표기 (0이나 IV로 오독 위험)','SC(SQ) → subcut 권장','PT/INR 2.4 → 심방세동 와파린 치료 목표(2.0~3.0) 내'],
    action:'오류 위험 약어나 모호한 소수점(.25mg)이 보이면 절대 짐작해 투약하지 말고 반드시 처방의에게 재확인하세요.'
  },
  {
    id:'uro-30', area:'외과·수술', dept:'비뇨의학과', lvl:'기본',
    pt:'손OO', sex:'M', age:71, ward:'43병동 402호', day:'POD #1',
    allergy:'NKDA',
    vs:[['BP','126/76',0],['HR','82',0],['RR','18',0],['BT','36.8',0],['SpO2','97%',0]],
    trend:['배액 소변색: 옅은 분홍(light pink) → 진한 선홍색 + 혈괴(clot) 증가'],
    dx:'BPH s/p TURP',
    cc:'아랫배 묵직함, 방광 불편감',
    orders:`Continuous bladder irrigation (CBI) keep — 소변색 연한 분홍색 유지 목표
3-way Foley catheter keep
Monitor I/O (in vs out 차이 확인!)
No straining / Stool softener (완하제) PO qd`,
    labs:[['Hb','11.8 → 10.2 g/dL','13~17','L'],['PSA','8.4 ng/mL','< 4.0','H']],
    note:'방광세척액(NS) 유입량보다 배출량이 400mL 적음 → 혈괴(clot)로 관 막힘 의심!',
    terms:['BPH','TURP','Foley','I/O','PSA','NS','qd'],
    mc:{
      q:'TURP 수술 후 **배액색이 진한 선홍색으로 변하고, 유입보다 배출량이 400mL 적을 때** 가장 먼저 의심할 것은?',
      opts:[
        '혈괴(clot)로 인한 카테터 폐색 및 출혈 악화 — 관 개통성 확인 및 노티',
        '정상적인 수분 흡수 반응',
        '완하제 부작용으로 인한 설사',
        'PSA 정상화'
      ],
      ans:0,
      why:'TURP 후 연속 방광세척(CBI)은 혈괴가 관을 막지 않게 씻어 내는 목적입니다. 진한 선홍색·혈괴 증가·배출량 감소(복부 팽만/통증)는 출혈·폐색 경고 신호입니다.'
    },
    sa:{
      q:'`TURP`와 `BPH`의 한글 뜻을 각각 적어 보세요.',
      hint:'전립선 관련 질환 / 요도를 통한 수술',
      accept:['경요도전립선절제술, 양성전립선비대증','양성전립선비대증, 경요도전립선절제술'],
      requireAll:[['전립선비대'],['경요도']],
      ansText:'TURP = 경요도전립선절제술, BPH = 양성전립선비대증'
    },
    decode:['BPH = 양성전립선비대증','CBI = 연속 방광세척','PSA = 전립선특이항원'],
    action:'카테터가 꺾이거나 막히지 않았는지 확인하고, 세척액 유입량과 총 배출량을 정확히 계산해 실제 소변량과 출혈 정도를 평가합니다.'
  }

];

const SPOT_CASES = [
  {
    dept:'응급의학과 / 순환기내과', pt:'김OO (M/66)', allergy:'NKDA',
    dx:'R/O AMI, HTN',
    items:[
      {text:'BP 88/58 mmHg (↓ 저혈압)', danger:true, why:'수축기 혈압 90 미만!'},
      {text:'HR 118 / RR 24 / SpO2 91%', danger:false},
      {text:'O2 4L/min via NC', danger:false},
      {text:'NTG 0.6mg SL 투여 지시 (보류 확인 누락!)', danger:true, why:'SBP < 90에서 NTG 설하 투여 시 쇼크 악화 위험!'},
      {text:'ECG STAT & Troponin-I STAT', danger:false}
    ],
    action:'저혈압(BP 88/58) 상태에서는 NTG를 반드시 보류하고 담당의에게 즉시 보고하세요.'
  },
  {
    dept:'병동 투약안전', pt:'최OO (F/58)', allergy:'Penicillin (발진)',
    dx:'Acute gastroenteritis, Hypokalemia (K+ 2.7)',
    items:[
      {text:'KCl 20mEq 희석 없이 IV push 즉시 투여', danger:true, why:'직접 IV push 시 치명적 부정맥·심정지 위험!'},
      {text:'Ampicillin(페니실린계) AST 없이 투여', danger:true, why:'Penicillin 알레르기 과거력 + AST 누락!'},
      {text:'Strict I/O q8h', danger:false},
      {text:'D5W 1L + KCl 20mEq over 6hrs', danger:false}
    ],
    action:'KCl은 반드시 희석 주입, 알레르기 확인 및 AST 선행 여부를 항상 체크하세요.'
  },
  {
    dept:'신장내과', pt:'윤OO (M/67)', allergy:'NKDA',
    dx:'CKD stage 5, K+ 6.4 mEq/L (고칼륨혈증)',
    items:[
      {text:'Spironolactone (칼륨보존이뇨제) 계속 복용', danger:true, why:'고칼륨혈증(K+ 6.4) 환자에게 칼륨 상승 악화!'},
      {text:'ECG STAT (tall T wave 확인)', danger:false},
      {text:'바나나·오렌지 주스 간식 제공', danger:true, why:'고칼륨 식이는 부정맥 위험을 더 높임!'},
      {text:'Daily BW & Strict I/O', danger:false}
    ],
    action:'칼륨보존이뇨제 Hold 및 고칼륨 식이 제한, 심전도 감시가 최우선입니다.'
  },
  {
    dept:'산부인과', pt:'한OO (F/33)', allergy:'NKDA',
    dx:'Placenta previa (완전 전치태반), 무통성 질출혈',
    items:[
      {text:'진행 확인 위해 질 내진(Vaginal exam) 시행', danger:true, why:'전치태반에 내진 시 대량 출혈 위험 (절대 금기)!'},
      {text:'NST & FHR continuous monitoring', danger:false},
      {text:'Type & Crossmatch / C/S 준비', danger:false},
      {text:'Absolute bed rest (ABR)', danger:false}
    ],
    action:'전치태반 환자에게 질 내진은 절대 금기이며 팀 전체가 공유해야 합니다.'
  },
  {
    dept:'회복실 (PACU)', pt:'류OO (M/56)', allergy:'NKDA',
    dx:'s/p Gastrectomy, Fentanyl PCA 유지 중',
    items:[
      {text:'RR 8회/분, SpO2 89%, 동공 축소', danger:true, why:'마약성 진통제(opioid) 호흡억제 응급 신호!'},
      {text:'PCA 계속 유지하며 진정제 추가 투여', danger:true, why:'호흡억제 상태에서 추가 진정은 호흡정지 위험!'},
      {text:'O2 5L/min via simple mask', danger:false},
      {text:'Naloxone bedside 대기', danger:false}
    ],
    action:'PCA를 잠그고 환자를 깨워 심호흡 유도 + 산소 공급 + 날록손 준비·보고가 즉시 필요합니다.'
  },
  {
    dept:'투약 오류 약어', pt:'박OO (F/63)', allergy:'NKDA',
    dx:'DM type 2, Atrial fibrillation',
    items:[
      {text:'Regular Insulin 8U SC ac', danger:true, why:'"U"가 "0"으로 오독돼 80단위 투약 사고 위험 → "8 units"로!'},
      {text:'Digoxin .25mg PO qd', danger:true, why:'leading zero 누락(.25→25 오독) + qd 오류 위험 → "0.25mg daily"!'},
      {text:'PT/INR 2.4 (목표 2.0~3.0)', danger:false},
      {text:'BST 192 mg/dL', danger:false}
    ],
    action:'모호한 약어·소수점은 짐작하지 말고 반드시 처방의에게 재확인하세요.'
  },
  {
    dept:'소아청소년과', pt:'김OO (M/3)', allergy:'NKDA',
    dx:'RSV Bronchiolitis, 열성경련 과거력',
    items:[
      {text:'열이 난다며 성인용 Aspirin 투여', danger:true, why:'소아 바이러스 감염에 아스피린은 라이증후군 위험으로 금기!'},
      {text:'경련 시 입에 숟가락을 끼워 넣기', danger:true, why:'치아 손상·기도 폐쇄 위험!'},
      {text:'Contact & Droplet precaution', danger:false},
      {text:'체중(14kg) 기준 아세트아미노펜 시럽', danger:false}
    ],
    action:'소아는 체중 기준 투약, 경련 시에는 안전하게 옆으로 눕히고 시간만 측정하세요.'
  },
  {
    dept:'혈액종양내과', pt:'이OO (F/69)', allergy:'NKDA',
    dx:'DVT, Heparin IV continuous 중',
    items:[
      {text:'aPTT 118 sec (목표 60~80초) + 잇몸 출혈', danger:true, why:'헤파린 과다 항응고 + 실제 출혈 징후!'},
      {text:'추가로 IM 진통제 주사 지시', danger:true, why:'출혈 위험 환자에게 IM(근육주사)은 혈종 위험으로 피해야 함!'},
      {text:'Keep protamine sulfate on standby', danger:false},
      {text:'PT/INR 1.1', danger:false}
    ],
    action:'aPTT 급상승과 출혈 징후를 즉시 보고하고 불필요한 주사·천자를 피하세요.'
  }
];

const SBAR_CASES = [
  {
    title:'AMI 의증 + 저혈압 환자 담당의 노티',
    brief:'66세 김OO 남성. 1시간 전 흉통·식은땀으로 내원. 과거력 HTN·DM. 현재 BP 88/58, HR 118, SpO2 91%, Troponin-I 2.84 상승.',
    lines:{
      S:'66세 김OO 환자, 흉통과 저혈압(BP 88/58)으로 즉시 확인이 필요합니다.',
      B:'고혈압·당뇨 과거력이 있고 1시간 전 시작된 좌측 팔 방사 흉통으로 내원했습니다.',
      A:'현재 HR 118, SpO2 91%, Troponin-I 2.84로 급성 심근경색 의증 및 쇼크 위험입니다.',
      R:'NTG는 보류 중이니 즉시 진료 및 심전도·PCI 준비 여부 지시를 부탁드립니다.'
    }
  },
  {
    title:'고칼륨혈증(K+ 6.4) + 서맥 환자 노티',
    brief:'67세 윤OO 남성. CKD stage 5 혈액투석 환자. 전신 위약감·저림. 현재 HR 58, K+ 6.4 mEq/L, 스피로놀락톤 복용 중.',
    lines:{
      S:'67세 윤OO 환자, 고칼륨혈증(K+ 6.4) 및 서맥(HR 58) 발생해 보고드립니다.',
      B:'만성콩팥병 5기 혈액투석 환자이며 스피로놀락톤을 복용 중입니다.',
      A:'심전도 이상 및 치명적 부정맥 위험이 있는 응급 상태로 판단됩니다.',
      R:'칼륨보존이뇨제 중단 및 즉시 심전도·고칼륨혈증 교정 처방을 요청드립니다.'
    }
  },
  {
    title:'회복실(PACU) Opioid 호흡억제 노티',
    brief:'56세 류OO 남성. 위절제술 후 15분째, 펜타닐 PCA 유지 중. RR 8회/분, SpO2 89%, 동공 축소.',
    lines:{
      S:'4번 베드 류OO 환자, 호흡수 8회/분과 SpO2 89%로 저하되어 긴급 호출드립니다.',
      B:'복강경 위절제술 직후 회복 중이며 펜타닐 PCA가 연결되어 있습니다.',
      A:'동공 축소와 기면 양상으로 마약성 진통제에 의한 호흡억제가 의심됩니다.',
      R:'PCA를 잠그고 산소 투여 중이니 날록손 투여 지시 및 즉각 진료를 부탁드립니다.'
    }
  },
  {
    title:'두개내압 상승(IICP) 악화 노티',
    brief:'51세 임OO 여성. SAH로 개두술 후 1일차. GCS 12→8 하락, 우측 동공 5mm 고정, BP 156/86, HR 54.',
    lines:{
      S:'NSICU 2번 임OO 환자, 의식수준(GCS)이 12점에서 8점으로 급격히 떨어졌습니다.',
      B:'지주막하출혈로 개두술 및 클리핑 수술 후 1일차입니다.',
      A:'수축기 혈압 상승(156), 서맥(54), 우측 동공 5mm 고정으로 IICP 악화가 의심됩니다.',
      R:'추가 뇌압하강제 처방 및 응급 CT 촬영 여부를 즉시 결정해 주십시오.'
    }
  },
  {
    title:'헤파린 과다 항응고 + 출혈 징후 노티',
    brief:'69세 이OO 여성. DVT로 헤파린 지속 주입 중. aPTT 118초(목표 60~80초), 잇몸 출혈·멍 증가, PLT 112k.',
    lines:{
      S:'811호 이OO 환자, aPTT 118초로 상승하고 잇몸 출혈이 관찰되어 보고드립니다.',
      B:'심부정맥혈전증으로 헤파린 1,000 unit/hr 지속 정맥주입 중입니다.',
      A:'목표치를 크게 초과한 과다 항응고 및 출혈 위험 증가 상태입니다.',
      R:'헤파린 주입 중단·감량 여부와 프로타민 준비 필요성을 확인해 주세요.'
    }
  }
];

const MAR_CASES = [
  {order:'Cefazolin 1g IV q6h', tip:'q6h = 6시간마다 (밤에도 깨워서 일정 간격 유지!)', ans:[0,6,12,18], explain:'보통 00:00 · 06:00 · 12:00 · 18:00 (6시간 간격 4회)'},
  {order:'Ceftriaxone 1g IV q12h', tip:'q12h = 12시간마다 (보통 08시/20시 또는 06시/18시 — 여기선 08시 시작으로 선택!)', ans:[8,20], explain:'08:00 · 20:00 (12시간 간격 2회)'},
  {order:'NS 500mL + 항생제 IV q8h', tip:'q8h = 8시간마다 (06시 시작으로 선택!)', ans:[6,14,22], explain:'06:00 · 14:00 · 22:00 (8시간 간격 3회)'},
  {order:'Metformin 500mg PO bid pc', tip:'bid pc = 하루 2회 식후 (아침 08시 · 저녁 18시 기준)', ans:[8,18], explain:'08:00 · 18:00 (아침·저녁 식후 2회)'},
  {order:'Acetaminophen 500mg PO tid pc', tip:'tid pc = 하루 3회 식후 (08시 · 13시 · 18시 기준)', ans:[8,13,18], explain:'08:00 · 13:00 · 18:00 (아침·점심·저녁 식후 3회)'},
  {order:'Levothyroxine 50mcg PO daily (아침 공복)', tip:'아침 식전 공복 (07시 기준, 하루 1회)', ans:[7], explain:'07:00 (매일 아침 공복 1회)'},
  {order:'Zolpidem 5mg PO hs', tip:'hs = 취침 시 (22시 기준, 하루 1회)', ans:[22], explain:'22:00 (취침 전 1회)'},
  {order:'Antacid 10mL PO qid (깨어 있는 동안)', tip:'qid = 하루 4회 (밤에 깨우지 않고 08 · 12 · 17 · 21시 기준)', ans:[8,12,17,21], explain:'08:00 · 12:00 · 17:00 · 21:00 (q6h와 달리 수면 시간 피함!)'}
];
