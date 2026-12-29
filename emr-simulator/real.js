/* 실전 차트: note(경과기록) → lab → order → nursing(DAR) 흐름.
   map: [처방, 시행 전 확인, 수행, 기록]  catch: [내용, 1=챙겨야 함 0=아님, 이유]  lab: [항목, 결과, 참고치] */
const REAL=[
{id:'r1',area:'일반병동',dept:'호흡기내과 병동',title:'지역사회획득 폐렴 (HD #2)',pt:'김OO (M/68)',
flow:[['12/28','응급실','발열·기침으로 내원, CXR에서 RLL consolidation, 혈액·객담 배양 후 항생제 시작'],['12/29 08:30','의사','회진 후 SOAP 작성, 항생제 유지·검사 추적 처방'],['08:45','간호사','발열 사정, 해열제 투여, 교육'],['09:40','간호사','30~60분 뒤 재측정하고 반응(R) 기록'],['12/30 AM','함께','CBC·CRP·BUN/Cr 결과로 치료 반응 평가']],
note:`[Date] 2026-12-29 08:30  [Dept] IM (호흡기내과)
[Adm] 2026-12-28 via ER  [Code] Full code
[Dx] R/O CAP (Community-Acquired Pneumonia)
[P/H] HTN (10yr), T2DM (8yr), ex-smoker (30 PY)
[Allergy] NKDA
[Home Med] Telmisartan 40mg qd / Metformin 500mg bid / Aspirin 100mg qd

S> "열은 어제보단 좀 떨어진 것 같은데 기침할 때 오른쪽 옆구리가 뻐근해요. 가래는 누렇게 나와요."
O> BP 108/68 - PR 96 - RR 22 - BT 38.1 - SpO2 94% (O2 2L/min N/P)
   I/O (prev. 24h): I 1,850 / O 1,100
   G/A: acute ill-looking, alert & oriented x3
   Lung: crackle (+) at RLL, wheezing (-) / Heart: RRR, murmur (-)
   Ext: pitting edema (-)
   CXR (12/28): consolidation at RLL, Rt. CP angle blunting (-)
A> #1. R/O CAP (RLL) - persistent fever, improving oxygenation
   #2. T2DM - uncontrolled (HbA1c 8.2%)
   #3. HTN - borderline low BP, monitor
P> 1. Cont. IV/PO Abx (Ceftriaxone + Azithromycin)
   2. F/U Blood Cx x2, Sputum Cx/GS (pending)
   3. O2 2L/min N/P, keep SpO2 ≥ 94%
   4. Fever 지속 시 내일 chest CT (contrast) → Metformin 48h hold?
   5. CBC, CRP, BUN/Cr F/U (12/30 AM)
   6. Telmisartan 전 BP 확인`,
lab:[['WBC','15.8 ↑','4.0~10.0'],['Neutrophil','84% ↑','40~75'],['Hb / PLT','12.6 / 235','13~17 / 150~400'],['CRP','14.2 ↑','< 0.5'],['Procalcitonin','1.8 ↑','< 0.1'],['Na / K / Cl','134↓ / 3.8 / 99','135~145 / 3.5~5.1 / 98~107'],['BUN / Cr','24↑ / 1.1','8~20 / 0.7~1.2'],['BST (식전)','248 ↑','70~110']],
order:`[Diet] DM diet 1,800 kcal, encourage PO intake
[Fluid] 0.9% N/S 1,000mL IV @ 60cc/hr (24h)
[Med] Ceftriaxone 2g IV q24h (AST(-) 확인)
      Azithromycin 500mg PO q24h
      Telmisartan 40mg PO qd (Hold if SBP < 100)
      Acetaminophen 650mg PO PRN (BT ≥ 38.0, q6h)
      BST tid a.c. + Rapid insulin SC per sliding scale
[Act] Ambulation w/ assist, 낙상주의
[Monitor] V/S q4h, SpO2 continuous, I/O q8h`,
map:[['Ceftriaxone 2g IV q24h','알레르기·AST, 배양 채취 여부, 지난 투여 시각','24시간 간격을 지켜 주입, 주입부 관찰','투여 시각·부위·이상반응'],['Acetaminophen PRN','BT 38.0 이상인지, 마지막 투여 후 6시간 경과','투여 후 30~60분 재측정','전후 BT, 반응'],['Telmisartan (SBP<100 hold)','투여 직전 BP 측정','기준에 따라 투여 또는 보류','측정 BP, 보류 사유와 보고'],['BST + sliding scale','식전 측정, 식사 가능 여부','scale에 맞는 용량을 2인 확인 후 SC','BST, 용량, 부위'],['I/O q8h','측정 용기와 환자 협조','섭취·배설 합산','8시간 합계와 균형']],
nursing:[['08:45','고체온 (Hyperthermia)','BT 38.1, PR 96, RR 22, SpO2 94%(O2 2L). "기침할 때 오른쪽 옆구리가 뻐근하고 오한이 나요". 피부 열감(+).','Acetaminophen 650mg PO 투여. 미온수 마사지·얇은 침구 안내, 수분 섭취 격려. 베개로 흉곽 지지(splinting) 교육. 30~60분 후 BT 재측정 예정.','09:40 BT 37.3으로 하강, 오한 완화. "아까보다 훨씬 괜찮네요". 지속 관찰.']],
catch:[['SpO2 94%는 목표(≥94%)의 하한선',1,'조금만 떨어져도 목표 미달입니다. 연속 감시와 반좌위, 호흡 양상 관찰이 필요합니다.'],['BP 108/68: 평소 고혈압 환자 치고 낮은 편',1,'감염 진행의 신호일 수 있습니다. Telmisartan 전 반드시 재고, 추세를 봅니다.'],['조영 CT 가능성 + Metformin + BUN 상승',1,'신기능(eGFR)과 병원 지침에 따라 보류 여부를 의사에게 확인합니다. 현재 처방에는 Metformin이 없습니다.'],['Home med인 Aspirin·Metformin이 입원 처방에 없음',1,'의도한 중단인지 누락인지 투약 조정(medication reconciliation)으로 확인합니다.'],['식전 BST 248',1,'감염은 혈당을 올립니다. scale 적용 후 추적하고 지속되면 보고합니다.'],['배양 결과 pending',1,'결과가 나오면 항생제 감수성을 확인하고 알립니다.'],['pitting edema (-)라서 I/O는 볼 필요 없음',0,'수액과 발열이 있어 I/O 감시는 필요합니다.'],['WBC가 높으니 해열제를 주지 않고 지켜본다',0,'BT 38.0 이상이면 PRN 처방에 해당합니다.'],['항생제를 q24h보다 자주 주면 빨리 낫는다',0,'처방 간격을 지켜야 합니다.']],
steps:['V/S·SpO2·호흡양상 재사정','PRN 기준 확인 후 Acetaminophen 투여','체위·흉곽지지·수분섭취 등 비약물 간호','30~60분 후 BT 재측정','반응 기록, 호전 없으면 담당의 보고'],
dar:['14:00, "숨이 좀 더 차요". SpO2 91%(O2 2L), RR 28, BT 38.4. 우측 폐 crackle 증가.','비효과적 호흡양상 / 가스교환 장애','14:00 "숨이 더 차요" 호소. RR 28, SpO2 91%(O2 2L N/P), BT 38.4, RLL crackle 증가.','반좌위 취함. 객담 배출·심호흡 격려. 담당의 notify 후 처방에 따라 O2 증량, V/S 15분 간격 측정.','14:20 SpO2 95%, RR 22. "아까보다 숨쉬기 편해요". 지속 관찰.'],
tip:'폐렴은 배양 → 경험적 항생제 → 48~72시간 반응 평가 → 배양 결과에 맞춰 조정하는 흐름입니다. 간호는 산소화, 체온, 객담 배출, 수분 균형, 섬망·패혈증 징후를 봅니다.'},

{id:'r2',area:'응급실',dept:'응급의료센터',title:'하벽 급성 심근경색 (STEMI)',pt:'이OO (M/57)',
flow:[['07:10','간호사','Triage: 증상·V/S 확인, KTAS 2 분류'],['07:15','간호사','10분 안에 12-lead EKG'],['07:18','의사','EKG 판독, 심혈관팀 호출'],['07:20','간호사','정맥로, 채혈, 약물 투여, 시술 준비'],['07:50','함께','심도자실 이송, SBAR 인계']],
note:`[ER Note] 07:18
C/C: 흉통 (onset 06:30), 식은땀, 오심
P/H: HTN, 흡연 1갑/일. 발기부전 치료제 복용 여부 미확인
V/S: BP 92/58 - HR 52 - RR 20 - BT 36.4 - SpO2 95% RA
EKG: ST elevation in II, III, aVF / reciprocal in I, aVL
A> #1. Acute inferior STEMI, R/O RV infarction
P> Right-sided EKG(V4R), Troponin
   Aspirin + Ticagrelor loading, Heparin
   Primary PCI (cath lab activation)`,
lab:[['Troponin-I','0.36 ↑','< 0.04'],['CK-MB','9.1 ↑','< 5'],['K','3.9','3.5~5.1'],['Cr','0.9','0.7~1.2'],['PLT / PT(INR)','231 / 1.0','150~400 / 0.8~1.2']],
order:`[STAT] 12-lead + right-sided EKG, cardiac monitor, defibrillator 대기
[Lab] CBC, BMP, Troponin, PT/aPTT, 혈액형
[Med] Aspirin 300mg chew / Ticagrelor 180mg PO
      Heparin 4,000 U IV bolus
      NS 250mL IV bolus (hypotension)
      Nitroglycerin 금지
[O2] SpO2 < 90% 시 적용
[Etc] NPO, PCI consent, 양측 IV line`,
map:[['Aspirin + Ticagrelor','알레르기, 활동성 출혈, 뇌출혈 과거력','Aspirin은 씹어서 복용','복용 시각'],['Heparin bolus','체중, 출혈 위험','2인 확인 후 IV','용량·시각, 출혈 관찰'],['NS 250mL bolus','폐 청진(crackle)','주입 후 BP·호흡 재평가','전후 BP'],['Cardiac monitor·제세동기','패드 위치, 장비 작동','부정맥 지속 감시','리듬 변화'],['PCI consent·이송','동의서, 팔찌, 금속 제거','모니터 달고 의료진 동행','SBAR 인계']],
nursing:[['07:25','급성 통증 / 심박출량 감소','흉통 NRS 8, 식은땀, BP 92/58, HR 52. EKG II·III·aVF ST 상승.','모니터 적용, 제세동기 준비, 18G IV 2개, 채혈. 처방에 따라 Aspirin·Ticagrelor·Heparin 투여, NS bolus. NTG 투여하지 않음.','07:45 BP 106/66, HR 58, NRS 5. PCI 동의 완료, 심도자실 이송 준비.']],
catch:[['하벽 MI + 저혈압: NTG 투여 위험',1,'우심실 경색에서는 전부하에 의존하므로 질산염이 혈압을 급락시킬 수 있습니다.'],['HR 52 서맥',1,'하벽 경색은 방실차단이 잘 옵니다. 모니터와 atropine·pacing 준비를 합니다.'],['발기부전 치료제 복용 여부 미확인',1,'PDE5 억제제 복용 시 질산염은 금기입니다. 반드시 묻습니다.'],['증상 발생 06:30',1,'재관류까지의 시간이 예후를 좌우합니다. 각 시각을 기록합니다.'],['심실부정맥 위험',1,'제세동기를 곁에 둡니다.'],['SpO2 95%이므로 산소를 고유량으로 꼭 준다',0,'저산소가 아니면 일상적 산소는 권하지 않습니다.'],['통증이 있으니 진정 후 다음 날 검사',0,'응급 재관류 대상입니다.'],['심도자 전 점심식사를 제공',0,'NPO입니다.']],
steps:['모니터 적용·V/S·12-lead EKG','의사 판독 보고 및 심혈관팀 호출 확인','정맥로 확보와 채혈','처방 약물 투여(금기 확인)','동의서·환자 확인 후 모니터 동행 이송'],
dar:['07:40, 모니터에 HR 38, 3도 방실차단 양상. BP 76/44, 어지럼 호소.','심박출량 감소','07:40 HR 38, 3° AV block 양상, BP 76/44, 어지럼 호소.','의사 즉시 호출, 12-lead 재검, 처방에 따라 atropine 투여 및 경피적 심박조율 패드 부착, 수액 확인.','07:45 HR 60(pacing), BP 100/62, 의식 명료.'],
tip:'응급실은 “분류 → 동시 처치 → 최종 치료 부서로 인계” 흐름입니다. 시각 기록(door-to-EKG, door-to-balloon)이 중요합니다.'},

{id:'r3',area:'응급실',dept:'외상 응급실',title:'항응고제 복용 환자의 두부 외상',pt:'박OO (F/79)',
flow:[['20:00','119','계단 낙상 신고, 내원'],['20:10','간호사','GCS·동공·경추 고정, 복용약 확인'],['20:20','의사','Brain CT, 항응고 역전 결정'],['20:50','함께','신경외과 협진, 수술실 또는 NSICU']],
note:`[ER Note] 20:20
C/C: fall down (stair), headache, vomiting 2회
P/H: AF (Warfarin 3mg), HTN
V/S: BP 172/94 - HR 62 - RR 16 - BT 36.5 - SpO2 97%
N/E: GCS E3V4M6 (13), pupil 3/3 prompt, Lt scalp hematoma
CT: Rt. acute SDH 8mm, midline shift 3mm
A> #1. Traumatic acute SDH  #2. Warfarin coagulopathy (INR 3.4)
P> Warfarin reversal (Vit K + PCC), NS consult
   Neuro check q15m, HOB 30, f/u CT 4h`,
lab:[['PT(INR)','3.4 ↑','0.8~1.2'],['Hb','12.1','12~16'],['PLT','182','150~400'],['BST','131','70~110']],
order:`[Monitor] GCS·pupil·V/S q15m × 2h, then q1h
[Med] Vitamin K 10mg IV, 4-factor PCC IV
      Mannitol 는 의사 지시 시
      NSAIDs·Aspirin 금지
[Pos] HOB 30°, 경추 보호대 유지
[Etc] NPO, f/u brain CT 4h, f/u INR`,
map:[['Neuro check q15m','초기 GCS·동공 기준값','같은 방법으로 반복, 비교','E·V·M 각각 기록'],['PCC + Vit K','INR, 체중, 혈전 과거력','주입 속도 준수','투여 시각, f/u INR'],['HOB 30° + 경추','경추 손상 배제 여부','척추 정렬 유지하며 거상','체위'],['NPO','수술 가능성','구강간호','금식 시작 시각']],
nursing:[['20:15','비효과적 뇌조직 관류 위험','GCS 13, 동공 3/3, 두통 NRS 7, 구토 2회. Warfarin 복용(보호자 진술).','경추 보호대 적용, HOB 30°, IV 확보·채혈, CT 동행. 흡인 대비 suction 준비.','20:40 GCS 13 유지. PCC 투여 시작.']],
catch:[['Warfarin 복용 + INR 3.4',1,'출혈이 계속 커질 수 있어 즉시 역전이 필요합니다.'],['구토와 두통',1,'두개내압 상승 징후이며 흡인 위험도 있습니다.'],['BP 상승 + HR 감소 경향 관찰',1,'Cushing 반응의 시작일 수 있습니다.'],['GCS 2점 이상 저하 시 즉시 보고',1,'혈종 확대를 뜻할 수 있습니다.'],['두통에 NSAID를 달라고 하면 투여',0,'출혈을 악화시킵니다.'],['지금 GCS 13이니 4시간 뒤에 한 번만 본다',0,'처방은 q15m입니다. 지연성 악화가 흔합니다.'],['편히 자도록 깨우지 않는다',0,'깨워서 의식을 확인해야 합니다.']],
steps:['ABC 확인과 경추 보호','GCS·동공 기준값 사정','복용약 확인 후 CT 동행','역전제 투여','반복 neuro check, 변화 시 즉시 보고'],
dar:['21:10, 불러야 눈을 뜨고 횡설수설. 우측 동공 5mm, 반응 느림. BP 196/100, HR 50.','두개내압 상승 위험','21:10 GCS E3V3M5(11)로 저하, Rt pupil 5mm sluggish, BP 196/100, HR 50.','즉시 의사 호출, HOB 30° 유지, 기도·suction 준비, 처방에 따라 Mannitol 투여, CT·수술 준비.','21:20 신경외과 도착, 응급 수술 결정. 수술실 SBAR 인계.'],
tip:'두부 외상은 “반복 신경학적 사정”이 핵심 간호입니다. 한 번의 수치보다 변화가 중요합니다.'},

{id:'r4',area:'수술실',dept:'중앙수술실',title:'복강경 담낭절제술 (순환·소독간호)',pt:'최OO (F/49)',
flow:[['전날','병동','동의서, 금식, 검사 확인'],['08:00','간호사','수술실 입실: Sign In'],['08:20','마취의','전신마취'],['08:30','팀 전체','Time Out 후 절개'],['09:40','간호사','계수(count), Sign Out, 검체 확인'],['09:55','간호사','회복실 인계']],
note:`[Pre-op Note]
Dx: GB stone with chronic cholecystitis
Op: Laparoscopic cholecystectomy, general anesthesia
P/H: HTN. 좌측 고관절 금속 인공관절
Allergy: Latex (발진)
환자 진술(07:50): "아침 6시에 우유 넣은 커피 한 잔 마셨어요"
V/S: BP 138/84 - HR 82 - BT 36.6 - SpO2 98%`,
lab:[['Hb','13.0','12~16'],['PT(INR)','1.0','0.8~1.2'],['T.bil / AST / ALT','0.9 / 28 / 31','정상'],['혈액형','B(+)','-']],
order:`[Pre-op] NPO from MN, IV NS KVO
         Cefazolin 2g IV (절개 60분 이내)
         Skin prep, 장신구·의치 제거
[Intra-op] Supine → reverse Trendelenburg, Lt tilt
           ESU 사용, SCD 적용
[Specimen] Gallbladder → pathology`,
map:[['Cefazolin 2g 예방적 항생제','알레르기, 체중, 절개 예정 시각','절개 60분 이내 투여','투여 시각'],['ESU 사용','금속 삽입물 위치','dispersive pad를 근육 많은 곳, 인공관절 반대편에 부착','패드 위치, 전후 피부'],['체위(reverse Trendelenburg)','압박 부위, 신경 손상 위험','패딩, 안전벨트','체위와 보조도구'],['Count','초기 개수','폐복 전·피부봉합 전 2인 계수','계수 결과'],['검체','환자·부위 라벨','2인 확인 후 용기·고정액','검체명·개수·시각']],
nursing:[['08:05','수술 전 확인','팔찌·동의서·수술명 확인. Latex allergy. 06:00 우유 커피 섭취. Lt hip 금속 삽입물.','마취의·집도의에게 금식 위반 보고. Latex-free 물품으로 교체, 알레르기 표시. ESU pad는 우측 대퇴 예정.','08:15 마취과 평가 후 진행 여부 결정(연기 또는 시작 시각 조정).']],
catch:[['06:00 우유 커피 = 금식 위반',1,'우유가 든 음료는 맑은 액체가 아니며 흡인 위험이 있습니다. 마취 전 보고합니다.'],['Latex 알레르기',1,'장갑·카테터 등 latex-free 환경을 준비합니다.'],['좌측 인공관절 + ESU',1,'패드를 금속 삽입물에서 먼 곳에 붙입니다.'],['Time Out에서 환자·수술명·부위·항생제 확인',1,'팀 전체가 멈추고 함께 확인합니다.'],['CO2 주입과 체위에 따른 저혈압·압박 손상',1,'체위 고정과 활력징후를 확인합니다.'],['환자가 마취되면 확인은 생략해도 된다',0,'Time Out과 count는 필수입니다.'],['계수가 안 맞아도 작은 거즈면 봉합한다',0,'봉합을 멈추고 찾으며 필요하면 X-ray를 찍습니다.'],['검체 라벨은 수술 끝나고 모아서 붙인다',0,'즉시 확인·라벨링합니다.']],
steps:['Sign In: 환자·동의·알레르기·금식 확인','항생제 투여와 ESU pad·체위 준비','Time Out','수술 중 물품 관리와 count','Sign Out: 계수·검체·장비 확인 후 인계'],
dar:['09:35, 폐복 전 계수에서 거즈 1장이 모자란다.','수술 중 이물 잔류 위험','09:35 폐복 전 2차 계수 거즈 1장 불일치(초기 10, 확인 9).','집도의에게 즉시 알리고 봉합 중지 요청. 수술야·바닥·폐기물 재확인, 재계수. 미발견 시 X-ray.','09:42 복강 내에서 거즈 발견·제거, 재계수 일치. 병원 절차에 따라 보고.'],
tip:'수술실 간호는 환자 안전 확인(Sign In → Time Out → Sign Out), 무균, 계수, 체위·피부 보호가 중심입니다.'},

{id:'r5',area:'수술실',dept:'회복실(PACU)',title:'전신마취 직후 회복 관리',pt:'정OO (M/62)',
flow:[['11:00','마취의','회복실 인계'],['11:00','간호사','ABC·V/S·Aldrete 평가'],['q15m','간호사','통증·오심·체온·배액 반복'],['기준 충족','함께','Aldrete 9점 이상이면 병동 이동']],
note:`[Anesthesia Record] 11:00
Op: Lap. anterior resection, GA 3h 10m
P/H: OSA(수면무호흡), BMI 31
I/O: fluid 2,100 / UO 250 / EBL 200
Reversal: Sugammadex 투여
V/S: BP 148/88 - HR 94 - RR 10 - BT 35.4 - SpO2 92% (mask 6L)
Status: drowsy, snoring sound`,
lab:[['Hb (POCT)','11.9 ↓','13~17'],['BST','156','70~110']],
order:`[PACU] V/S q15m, SpO2 continuous
[O2] 6L/min mask, keep SpO2 ≥ 94%
[Pain] Fentanyl 25mcg IV PRN NRS ≥ 4 (RR ≥ 12 일 때)
[PONV] Ondansetron 4mg IV PRN
[Temp] Forced-air warming
[D/C] Aldrete score ≥ 9`,
map:[['O2·SpO2 감시','기도 개방, 호흡수','머리 젖히기·턱 들기, 심호흡 유도','SpO2, 중재 전후'],['Fentanyl PRN','RR ≥ 12, 진정 수준','소량 투여 후 재평가','NRS, RR'],['가온','체온, 화상 위험','Forced-air warmer','BT 추이'],['Aldrete','활동·호흡·순환·의식·SpO2','항목별 0~2점','총점과 퇴실 시각']],
nursing:[['11:05','비효과적 기도청결 / 저체온','RR 10, SpO2 92%, 코골이, BT 35.4, 떨림.','jaw thrust 시행, 측위 또는 상체 거상, 심호흡 격려, forced-air warming 적용.','11:20 SpO2 97%, RR 14, BT 36.0. 부르면 눈 뜸.']],
catch:[['코골이 소리 + SpO2 92%',1,'혀에 의한 상기도 폐쇄를 의심합니다. 기도 개방이 먼저입니다.'],['OSA 과거력',1,'마약성 진통제에 의한 호흡억제 위험이 큽니다.'],['RR 10에서는 Fentanyl 보류',1,'처방 조건이 RR 12 이상입니다.'],['BT 35.4 저체온',1,'각성 지연, 출혈, 부정맥 위험이 있습니다.'],['소변량과 배액 확인',1,'출혈·순환 상태를 봅니다.'],['통증을 호소하면 RR과 관계없이 진통제',0,'호흡 상태를 먼저 확인합니다.'],['조용히 자면 SpO2 감시를 꺼도 된다',0,'연속 감시가 필요합니다.']],
steps:['기도 확보와 호흡 확인','순환(V/S·출혈) 확인','의식·통증·오심 평가','가온과 체위','Aldrete 평가 후 병동 SBAR'],
dar:['11:30, 오심 호소하며 구역질. 아직 졸림.','흡인 위험','11:30 오심 호소, 구역질(+). drowsy.','고개·몸을 옆으로, suction 준비, 처방에 따라 Ondansetron 4mg IV.','11:45 오심 소실, 흡인 징후 없음, SpO2 97%.'],
tip:'회복실은 A(기도) → B → C → 의식·통증·체온 순서로 짧은 간격 평가를 반복합니다.'},

{id:'r6',area:'중환자실',dept:'내과계 중환자실(MICU)',title:'패혈성 쇼크·인공호흡기 환자',pt:'강OO (M/71, 60kg)',
flow:[['D0','의사','삽관, 중심정맥관, 승압제 시작'],['매시간','간호사','V/S·MAP·UO·진정 평가'],['교대','간호사','계통별 사정(neuro→resp→CV→GI/GU→skin)'],['매일','팀','진정 중단·발관 가능성·라인 필요성 검토']],
note:`[ICU Progress] 12/29 07:00  (ICU day #2)
Dx: Septic shock d/t pneumonia, AKI
Vent: A/C, VT 360, RR 20, PEEP 10, FiO2 0.6
V/S: BP 84/46 (MAP 59) - HR 118 - BT 38.6 - SpO2 91%
Line: Rt IJ C-line, A-line, Foley, L-tube
Neuro: RASS -4 (target -2 ~ 0)
A> shock 지속, oliguria
P> MAP ≥ 65 유지, 배양 f/u, lung protective ventilation
   daily sedation interruption, VAP bundle`,
lab:[['Lactate','4.6 ↑','< 2.0'],['Cr','2.3 ↑','0.7~1.2'],['ABGA pH / PaCO2 / PaO2','7.29↓ / 46 / 64↓','7.35~7.45 / 35~45 / 80~100'],['WBC','22.1 ↑','4~10']],
order:`[Drip] Norepinephrine 0.05~0.5 mcg/kg/min, titrate to MAP ≥ 65
       Midazolam·Fentanyl, titrate to RASS -2~0
[Vent] HOB 30~45°, oral care q8h, cuff 20~30 cmH2O
[Monitor] V/S q1h, UO q1h, BST q4h, ABGA q6h
[Abx] Piperacillin/Tazobactam (신기능에 따라 조절)`,
map:[['Norepinephrine titration','중심정맥 라인, 펌프, 약 농도','MAP 보며 단계 조절, 라인에 bolus 금지','속도 변경 시각과 MAP'],['진정제','RASS, 혈압','목표에 맞춰 감량·증량','RASS, 용량'],['VAP bundle','HOB, cuff 압, 관 위치','구강간호, 흡인, 체위변경','관 고정 깊이(cm)'],['UO q1h','Foley 개통','시간당 측정','mL/kg/hr'],['억제대(필요 시)','처방·동의','순환 확인','적용 이유와 관찰']],
nursing:[['07:30','비효과적 조직관류','MAP 59, HR 118, UO 15mL/hr, 사지 냉감, lactate 4.6. HOB 10°, cuff 14cmH2O, RASS -4.','Norepinephrine 증량(처방 범위), HOB 30°로 거상, cuff 25cmH2O로 조정, 진정제 감량, 의사 notify.','08:30 MAP 67, UO 30mL/hr, RASS -2.']],
catch:[['MAP 59 (< 65)',1,'장기 관류 부족입니다. 승압제를 조절하고 보고합니다.'],['UO 15mL/hr = 0.25 mL/kg/hr',1,'핍뇨, 급성 신손상 진행입니다.'],['HOB 10°',1,'VAP 예방을 위해 30~45°가 필요합니다.'],['cuff 14cmH2O',1,'분비물이 기도로 새어 들어갈 수 있습니다.'],['RASS -4는 목표보다 깊은 진정',1,'저혈압과 인공호흡기 기간 연장을 유발합니다.'],['MAP을 올리려고 norepinephrine을 bolus로 밀어 넣는다',0,'지속 주입 약물은 bolus 금지입니다.'],['인공호흡기 알람은 반복되면 꺼 둔다',0,'원인을 확인해야 합니다.']],
steps:['환자·인공호흡기·알람 확인','MAP 확인과 승압제 조절','기도 관리(HOB·cuff·흡인)','소변량·lactate 추적','변화 보고 및 시간대별 기록'],
dar:['10:00, 고압 알람. SpO2 86%, 분비물 끓는 소리, 환자 기침.','비효과적 기도청결','10:00 High pressure alarm, SpO2 86%, 객담 끓는 소리(+).','관 꺾임·위치 확인, 산소화 후 무균적 endotracheal suction, 호흡음 재청진, 지속 시 의사·호흡치료 호출.','10:05 황색 객담 다량 흡인, SpO2 94%, 알람 해제.'],
tip:'중환자실은 지속 감시와 “목표값에 맞춘 조절(titration)”이 특징입니다. 라인·약물·장비를 머리부터 발끝까지 점검합니다.'},

{id:'r7',area:'일반병동',dept:'정형외과 병동',title:'대퇴골 경부골절 수술 후 (POD #1)',pt:'윤OO (F/82)',
flow:[['D-1','의사','Hemiarthroplasty 시행'],['POD#1','간호사','통증·신경혈관·배액·섬망 사정'],['POD#1','PT','체중부하 보행 시작'],['매일','함께','DVT·욕창·낙상 예방']],
note:`[Progress] POD #1 08:00
s/p Rt bipolar hemiarthroplasty (posterior approach)
S> "여기가 어디야? 집에 가야 해."
O> BP 124/72 - HR 96 - BT 37.6 - SpO2 95%
   Hemovac 180cc/8h, dressing 소량 oozing
   Rt foot: sensory·motor intact, DP pulse (+)
A> #1. POD#1 안정  #2. R/O postoperative delirium  #3. anemia
P> Early ambulation (PT), DVT prophylaxis, pain control
   탈구 예방 교육, CBC f/u, Foley remove`,
lab:[['Hb','9.1 ↓ (전 11.2)','12~16'],['Na','132 ↓','135~145'],['Cr','0.8','0.6~1.1'],['Albumin','3.0 ↓','3.5~5.2']],
order:`[Med] Enoxaparin 40mg SC qd
      Acetaminophen 1g IV q8h
[Pos] Abduction pillow, 고관절 굴곡 90° 이상·내전·내회전 금지
[Act] Walker 보행 (PT), bed rail
[Care] Hemovac q8h, NV check q4h, Foley remove, 자가배뇨 확인`,
map:[['Abduction pillow·자세 제한','수술 접근법','베개 유지, 통나무 굴리기','자세와 교육'],['Enoxaparin','PLT, 출혈, 척추마취 카테터','복부 SC, 문지르지 않기','부위'],['Foley 제거','소변량·색','6~8시간 내 자가배뇨 확인, bladder scan','제거·배뇨 시각'],['보행','BP, Hb, 어지럼','2인 보조, walker','거리와 반응']],
nursing:[['09:00','급성 혼돈 / 낙상 위험','지남력 저하, 일어나려 함, 통증 표정, Hb 9.1.','침상 낮춤·rail, 안경·보청기 착용, 지남력 제공, 보호자 동반, 통증·배뇨·산소 확인, 의사 보고.','10:00 안정, "병원이구나". 낙상 없음.']],
catch:[['새로 생긴 지남력 저하 = 섬망 의심',1,'통증, 저산소, 감염, 요저류, 전해질을 확인합니다.'],['Hb 11.2 → 9.1',1,'배액·dressing 출혈과 어지럼을 확인합니다.'],['고관절 탈구 예방 자세',1,'다리 꼬기·낮은 의자를 피합니다.'],['Foley 제거 후 배뇨 확인',1,'요저류는 섬망을 악화시킵니다.'],['Na 132, Albumin 3.0',1,'섬망과 상처 회복에 영향을 줍니다.'],['섬망이니 억제대를 바로 적용',0,'비약물 중재가 우선이고 억제대는 처방·최후 수단입니다.'],['탈구 예방을 위해 POD#3까지 절대 움직이지 않는다',0,'조기 이상이 원칙입니다.']],
steps:['안전 확보(침상·rail·동반)','섬망 원인 사정','수술부위·배액·신경혈관 확인','자세 유지하며 PT 보행','교육과 기록'],
dar:['14:00, 다리를 꼬고 앉다가 "뚝" 소리, 심한 통증, 수술한 다리가 짧고 안쪽으로 돌아감.','고관절 탈구 의심','14:00 심한 Rt hip 통증, Rt leg 단축·내회전.','움직이지 않게 지지, 신경혈관 확인, 의사 즉시 호출, NPO, X-ray 준비.','14:30 X-ray상 탈구 확인, 정복 예정.'],
tip:'정형외과는 자세 제한, 신경혈관 사정, DVT·낙상 예방, 조기 재활이 반복되는 핵심입니다.'},

{id:'r8',area:'여성·소아',dept:'산과 병동',title:'제왕절개 수술 당일',pt:'한OO (F/35)',
flow:[['10:00','의사','C/S, 척추마취'],['11:30','간호사','병동 도착, fundus·출혈 확인'],['q15m→q1h','간호사','V/S·오로·소변량'],['POD#1','함께','Foley 제거, 조기보행, 수유 지원']],
note:`[Post-op] 11:30
s/p C/S (breech), spinal anesthesia + intrathecal morphine
EBL 700mL, baby 3.2kg Apgar 8/9
V/S: BP 110/70 - HR 88 - RR 16 - BT 36.4 - SpO2 98%
Fundus firm at umbilicus, lochia rubra moderate
P> Oxytocin 유지, 출혈·호흡 감시, 진통, DVT 예방`,
lab:[['Hb (pre)','11.0','11~16'],['PLT','188','150~400'],['혈액형','Rh(-) A','-']],
order:`[Monitor] V/S·fundus·lochia q15m × 1h → q30m × 2h → q4h
          RR·진정 q1h × 24h
[Med] Oxytocin 20U/NS 1L 125mL/hr
      Ketorolac 30mg IV q8h
[Care] Foley, I/O, SCD
[Etc] 신생아 Rh(+)면 anti-D immunoglobulin 72시간 이내`,
map:[['Fundus·lochia','방광 팽만, 절개 통증','절개 부위 지지하며 촉지','높이·단단함·양'],['척수강 morphine 감시','RR·진정 수준','1시간마다','RR, SpO2'],['anti-D','산모·신생아 혈액형, 항체검사','동의 후 IM','투여 시각·lot'],['SCD·보행','하지 감각 회복','감각 돌아온 뒤 첫 보행 보조','시각']],
nursing:[['12:00','출혈 위험','Fundus firm, 배꼽 높이, lochia 중등도, UO 60mL/h, 통증 NRS 3.','V/S·fundus q15m, 패드 무게 확인, Foley 개통 확인, 수유 자세 지원.','13:00 활력 안정, 출혈 증가 없음.']],
catch:[['척수강 morphine 후 지연성 호흡억제',1,'24시간 RR과 진정 수준을 봅니다.'],['산모 Rh(-)',1,'신생아 혈액형 확인 후 72시간 이내 anti-D를 챙깁니다.'],['제왕절개 후에도 fundus 확인',1,'자궁이완 출혈은 수술 분만에서도 옵니다.'],['DVT 고위험',1,'SCD와 조기보행이 필요합니다.'],['EBL 700 이후 빈맥·저혈압 추세',1,'지속 출혈을 조기에 발견합니다.'],['절개했으니 자궁 촉지는 금지',0,'지지하면서 부드럽게 확인합니다.'],['마취가 안 풀려도 바로 혼자 걷게 한다',0,'감각·근력 회복 확인 후 보조합니다.']],
steps:['ABC·V/S','Fundus·lochia·절개부위','소변량·라인','통증·호흡억제 감시','수유·모아 접촉 지원과 교육'],
dar:['15:00, RR 9, 깨우면 겨우 눈을 뜸. SpO2 91%.','비효과적 호흡양상','15:00 RR 9, 진정 깊음, SpO2 91%. 척수강 morphine 투여력.','자극하여 깨움, 산소 적용, 마취과·담당의 호출, naloxone 준비.','15:10 처방에 따라 naloxone 투여, RR 16, SpO2 98%.'],
tip:'산과는 산모와 아기 두 명을 함께 봅니다. 출혈(fundus·lochia), 혈압, 호흡, 수유가 중심입니다.'},

{id:'r9',area:'여성·소아',dept:'소아병동',title:'급성 위장염·탈수',pt:'서OO (M/2, 12kg)',
flow:[['14:00','의사','탈수 평가, 수액 처방'],['14:30','간호사','정맥로, 체중·I/O(기저귀) 측정'],['수시','간호사','탈수 징후 재평가, 보호자 교육'],['D+1','의사','식이 진행, 퇴원 판단']],
note:`[Adm] 14:00
C/C: vomiting 5회, watery diarrhea 8회 (1일), 소변 감소
P/E: 입마름, 눈 들어감, capillary refill 3초, 눈물 적음
BW 12.0kg (평소 13.0kg)
V/S: HR 152 - RR 30 - BT 38.2 - SpO2 98%
A> Acute gastroenteritis with moderate dehydration
P> Isotonic fluid resuscitation → maintenance
   소변 확인 후 KCl 추가, ORS 시도`,
lab:[['Na / K','134↓ / 3.4↓','135~145 / 3.5~5.1'],['HCO3','17 ↓','22~26'],['BST','68 ↓','70~110'],['BUN / Cr','22↑ / 0.4','5~18 / 0.2~0.5']],
order:`[Fluid] NS 20mL/kg IV bolus
        이후 5% DW + 0.9% NaCl 46mL/hr
        KCl 은 첫 소변 확인 후 혼합
[Med] Acetaminophen 10~15mg/kg PO PRN
[Monitor] V/S q4h, I/O(기저귀 무게), daily BW
[Iso] 접촉격리`,
map:[['NS bolus 20mL/kg','체중','240mL 주입 후 재평가','전후 HR·CRT'],['유지 수액','속도 계산','펌프 사용, 부위 고정·관찰','매시간 주입량'],['KCl 혼합','배뇨 확인, 신기능','희석 혼합, bolus 금지','첫 소변 시각'],['기저귀 I/O','빈 기저귀 무게','무게 차이 = 배설량','횟수·양·양상']],
nursing:[['14:30','체액 부족','HR 152, CRT 3초, 입마름, 8시간 소변 없음, 체중 1kg 감소.','22G IV 확보, NS 240mL bolus, 기저귀 무게 측정, 보호자에게 손위생·ORS 교육.','16:00 HR 128, CRT 2초, 첫 소변 45g.']],
catch:[['체중 13 → 12kg (약 8% 감소)',1,'탈수 정도를 판단하는 가장 객관적인 지표입니다.'],['HR 152, CRT 3초',1,'순환 저하 징후입니다.'],['소변 확인 전 KCl 금지',1,'신기능 확인 없이 넣으면 고칼륨혈증 위험이 있습니다.'],['BST 68',1,'소아는 저혈당에 빠르게 빠집니다. 재검과 포도당 공급을 확인합니다.'],['용량은 체중 기준',1,'12kg로 계산합니다.'],['설사를 멈추게 성인 지사제를 준다',0,'소아에게 임의 지사제는 위험합니다.'],['토하니 수액 속도를 마음대로 2배',0,'과수액 위험이 있어 처방이 필요합니다.']],
steps:['탈수·의식 사정','체중 확인','정맥로와 bolus','재평가와 첫 소변 확인','유지 수액·교육'],
dar:['18:00, IV 부위가 붓고 차갑고 아이가 운다.','침윤(infiltration)','18:00 IV site 부종·냉감·창백, 보챔.','즉시 주입 중단·제거, 사지 올림, 반대쪽 재확보, 둘레 확인, 의사 보고.','19:00 부종 감소, 새 라인 개통 양호.'],
tip:'소아는 체중 기반 계산, 작은 변화에 빠른 악화, 보호자 참여가 핵심입니다.'},

{id:'r10',area:'특수부서',dept:'인공신장실(투석실)',title:'투석 중 저혈압',pt:'조OO (M/66)',
flow:[['투석 전','간호사','체중·BP·혈관 접근로 확인'],['시작','의사·간호사','건체중 기준 제수량(UF) 설정'],['q30~60m','간호사','V/S·증상 감시'],['종료','간호사','지혈, 체중, 교육']],
note:`[HD Record] 주 3회
ESRD on HD (Lt forearm AVF), DM, HTN
Dry weight 62.0kg / 오늘 pre-HD 66.5kg
Home: Amlodipine 10mg (오늘 아침 복용)
Pre V/S: BP 138/78 - HR 80
Plan: HD 4h, UF 4.5L, heparin`,
lab:[['K','5.8 ↑','3.5~5.1'],['Hb','9.6 ↓','13~17'],['BUN / Cr','68↑ / 8.9↑','8~20 / 0.7~1.2'],['P','6.2 ↑','2.5~4.5']],
order:`[HD] 4h, Qb 250, UF 4.5L
     SBP < 90 시 UF 중지, NS 100mL bolus
     BST 확인 if 증상
[Access] AVF thrill·bruit 확인
[Post] 지혈, post BW`,
map:[['UF 4.5L','건체중·오늘 체중','시간당 제수 설정','실제 제수량'],['AVF 천자','thrill·bruit, 감염 징후','무균 천자','접근로 상태'],['저혈압 protocol','BP·증상','UF 중지·하지거상·NS','시각·BP·반응'],['Heparin','출혈, 최근 시술','용량 확인','지혈 시간']],
nursing:[['10:30','체액 불균형 위험','2시간째 "어지럽고 다리에 쥐가 나". BP 84/50, HR 104, 하품.','UF 중지, 다리 올림, NS 100mL, BST 확인, 의사 보고.','10:45 BP 108/64, 증상 완화. UF 목표 조정.']],
catch:[['제수 목표 4.5L (건체중의 7% 초과)',1,'빠른 제수는 저혈압을 유발합니다.'],['아침 Amlodipine 복용',1,'투석 중 저혈압 위험을 높입니다. 복용 시점을 의사와 상의합니다.'],['AVF 팔에서 BP·채혈 금지',1,'혈관 접근로를 보호합니다.'],['하품·쥐·어지럼',1,'저혈압의 전조 증상입니다.'],['K 5.8',1,'EKG 관찰과 식이교육이 필요합니다.'],['저혈압이면 UF를 올려 빨리 끝낸다',0,'UF를 줄이거나 중지합니다.'],['AVF 팔에 혈압계를 감는다',0,'혈전·손상 위험이 있습니다.']],
steps:['UF 중지','다리 올리고 증상 확인','처방된 NS bolus','V/S 재측정','보고·목표 조정·기록'],
dar:['13:00, 투석 종료 후 천자 부위에서 출혈이 계속된다.','출혈 위험','13:00 AVF 천자부위 지속 출혈, heparin 사용.','멸균거즈로 thrill이 느껴질 정도의 압박, V/S 확인, 지속 시 의사 보고.','13:15 지혈 완료, thrill (+).'],
tip:'투석실은 같은 환자를 반복해서 봅니다. 체중 추세, 접근로 관리, 식이·수분 교육이 중요합니다.'},

{id:'r11',area:'특수부서',dept:'혈액종양내과(무균병실)',title:'호중구감소성 발열',pt:'문OO (F/46)',
flow:[['D+10','환자','항암 후 발열'],['0분','간호사','발열 확인, 즉시 보고'],['~60분','의사·간호사','배양 후 광범위 항생제'],['이후','간호사','보호격리, 패혈증 감시']],
note:`[Progress] 21:00
AML, CTx D+10
S> "오한이 나고 입안이 헐었어요."
O> BP 104/62 - HR 112 - RR 22 - BT 38.6
   Rt. PICC site 발적(±), oral mucositis G2
A> #1. Febrile neutropenia (ANC 180)
P> Blood Cx (PICC + peripheral), Cefepime STAT
   Protective isolation, G-CSF 검토`,
lab:[['WBC','0.6 ↓','4~10'],['ANC','180 ↓','> 1500'],['PLT','22 ↓','150~400'],['Hb','8.2 ↓','12~16'],['CRP','11.0 ↑','< 0.5']],
order:`[STAT] Blood Cx x2 (PICC lumen + peripheral)
       Cefepime 2g IV q8h (60분 이내 시작)
[Iso] 역격리, 생화·생식품 제한
[금지] 직장체온·좌약·관장, IM 주사
[Care] 구강함수 q4h, V/S q1~2h`,
map:[['배양 2쌍','채취 부위 소독','항생제 전 채취','부위·시각'],['Cefepime STAT','알레르기, 신기능','1시간 이내 시작','시작 시각'],['역격리','병실·손위생','방문 제한, 마스크','교육 내용'],['금기 처치','PLT·ANC','직장 접촉·IM 피함','주의 표시']],
nursing:[['21:00','감염 위험 / 고체온','BT 38.6, HR 112, ANC 180, PICC 발적±, 구강점막염.','의사 보고, 배양 2쌍 채취, Cefepime 투여, 역격리, 구강간호, 출혈 예방.','22:30 BT 37.8, BP 110/66. 지속 감시.']],
catch:[['ANC 180 + 발열 = 응급',1,'1시간 안에 항생제를 시작해야 합니다.'],['배양은 항생제 전에',1,'원인균 확인을 위해서입니다.'],['PICC 부위 발적',1,'카테터 관련 감염을 의심합니다.'],['PLT 22',1,'출혈 예방(부드러운 칫솔, 낙상 주의)이 필요합니다.'],['증상이 약해도 패혈증일 수 있음',1,'호중구가 없으면 고름·발적이 뚜렷하지 않습니다.'],['직장체온으로 정확히 잰다',0,'점막 손상으로 균이 들어갈 수 있습니다.'],['아침 회진까지 해열제만 준다',0,'지체하면 치명적입니다.']],
steps:['V/S 확인 후 즉시 보고','배양 채취','항생제 투여','역격리·출혈 예방','패혈증 재평가'],
dar:['23:00, BP 82/46, HR 128, 손발이 차갑다.','패혈성 쇼크 위험','23:00 BP 82/46, HR 128, 말초 냉감.','즉시 의사 호출·신속대응팀, 수액 bolus, 산소, UO 감시, lactate 채혈.','23:30 MAP 66, ICU 전동 결정.'],
tip:'항암병동은 감염·출혈·빈혈(호중구·혈소판·Hb)을 검사 수치와 함께 봅니다.'},

{id:'r12',area:'일반병동',dept:'소화기내과 병동',title:'알코올 금단',pt:'남OO (M/52)',
flow:[['입원일','의사','췌장염 치료, 음주력 확인'],['D2','간호사','금단 증상 점수(CIWA-Ar)'],['점수에 따라','간호사','PRN 벤조디아제핀, 재평가'],['회복기','팀','중독 상담 연계']],
note:`[Progress] HD #3 06:00
Adm Dx: alcoholic pancreatitis
SHx: 매일 소주 2병, 마지막 음주 입원 당일(48h 전)
S> "벌레가 기어 다녀요."
O> BP 162/98 - HR 118 - RR 22 - BT 37.7
   tremor(++), sweating, agitation
A> Alcohol withdrawal, R/O delirium tremens
P> CIWA-Ar, Lorazepam, Thiamine, 전해질 교정`,
lab:[['Mg','1.3 ↓','1.7~2.4'],['K','3.2 ↓','3.5~5.1'],['AST / ALT / GGT','142↑ / 66↑ / 410↑','-'],['BST','82','70~110']],
order:`[Monitor] CIWA-Ar q1h (≥ 8 시 PRN)
[Med] Lorazepam 2mg IV PRN CIWA ≥ 8
      Thiamine 100mg IV qd (포도당 수액 전에)
      MgSO4, KCl 교정
[Safety] 낙상·경련 주의, 1:1 관찰 고려`,
map:[['CIWA-Ar','증상 10항목','같은 도구로 반복','점수'],['Lorazepam PRN','RR, 진정, 간기능','투여 후 재평가','점수 전후'],['Thiamine','포도당 수액 여부','포도당보다 먼저','투여 시각'],['안전','주변 위험물','침상 낮춤, 자극 줄이기','관찰 간격']],
nursing:[['06:15','급성 혼돈 / 손상 위험','진전, 발한, 환촉, HR 118, BP 162/98, CIWA-Ar 18.','Lorazepam 2mg IV, 조용한 환경, 침상 낮춤, 경련 대비, Thiamine 투여, 의사 보고.','07:15 CIWA-Ar 9, HR 100, RR 18.']],
catch:[['마지막 음주 48시간 후',1,'섬망 진전(DTs)이 잘 생기는 시기입니다.'],['환촉과 진전, 빈맥',1,'금단 악화 신호입니다.'],['Thiamine을 포도당보다 먼저',1,'Wernicke 뇌병증을 예방합니다.'],['Mg·K 저하',1,'경련·부정맥 위험이 있습니다.'],['Lorazepam 후 호흡·진정 확인',1,'과진정을 감시합니다.'],['환각 내용에 동의하며 함께 벌레를 잡는다',0,'환각을 인정도 논쟁도 하지 않고 현실감을 제공합니다.'],['시끄러우니 혼자 두고 문을 닫는다',0,'관찰이 더 필요합니다.']],
steps:['안전 확보','CIWA-Ar와 V/S','PRN 투여','Thiamine·전해질','재평가와 보고'],
dar:['09:00, 전신 강직성 경련이 시작됐다.','손상 위험(경련)','09:00 전신 강직-간대 경련 시작.','도움 요청, 주변 정리, 옆으로 눕힘, 시간 측정, 입에 물건 넣지 않음, 산소·suction, 처방 약물 투여.','09:02 경련 종료, 기도 개방, SpO2 96%.'],
tip:'입원 3일 전후의 설명되지 않는 빈맥·불안·환각은 금단을 떠올립니다. 음주력 문진이 간호의 시작입니다.'}
];

