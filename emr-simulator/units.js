/* 계통별 추가 케이스. 각 항목: [단원, 성별, 나이, 진료과, 질병명, Dx, 차트, [질문, 정답, 오답…], [S,B,A,R]] */
const addTerms=(n,s)=>{const c=CHAPTERS[n-1];s.split('|').map(x=>x.split('=')).forEach(t=>{if(!c.t.some(y=>y[0]===t[0]))c.t.push(t);});};
addTerms(1,'hepatitis=간염|polyp=용종|adenoma=선종|carcinoma=암종|metastasis=전이|remission=관해(증상 완화)|recurrence=재발|prophylaxis=예방');
addTerms(2,'periumbilical=배꼽 주위의|rebound tenderness=반발압통|guarding=근성 방어|distention=팽만|flank=옆구리|midline=정중선|superficial=표면의|deep=깊은');
addTerms(3,'herpes zoster=대상포진|burn=화상|bulla=대수포|eczema=습진|lichenification=태선화|excoriation=긁은 상처|crust=가피(딱지)|dermatome=피부분절|graft=이식편');
addTerms(4,'hypoxia=저산소증|spirometry=폐활량측정|bronchodilator=기관지확장제|night sweat=야간발한|cyanosis=청색증|chest tube=흉관|tension pneumothorax=긴장성 기흉');
addTerms(5,'heart failure=심부전|atrial fibrillation=심방세동|anticoagulant=항응고제|orthopnea=기좌호흡|diuretic=이뇨제|cardioversion=심율동전환|ejection fraction=박출률|reperfusion=재관류');
addTerms(6,'iron deficiency=철결핍|purpura=자반|petechia=점상출혈|epistaxis=코피|immune thrombocytopenia=면역성 혈소판감소증|urticaria=두드러기|stridor=협착음|splenectomy=비장절제술|reticulocyte=망상적혈구');
addTerms(7,'esophageal varices=식도정맥류|hepatic encephalopathy=간성뇌증|paracentesis=복수천자|hernia=탈장|bowel sound=장음|flatus=가스 배출|adhesion=유착');
addTerms(8,'azotemia=질소혈증|uremia=요독증|edema=부종|hypoalbuminemia=저알부민혈증|hyperlipidemia=고지혈증|nephrotic syndrome=신증후군|arteriovenous fistula=동정맥루|suprapubic=치골 위의');
addTerms(9,'vaginal bleeding=질출혈|salpingostomy=난관개구술|culdocentesis=더글라스와 천자|proteinuria=단백뇨|convulsion=경련|nocturia=야간뇨|hesitancy=배뇨 지연|retention=요정체|transurethral resection=경요도 절제술');
addTerms(10,'bradycardia=느린맥|cold intolerance=추위 못 견딤|myxedema=점액부종|polyuria=다뇨|dehydration=탈수|hypernatremia=고나트륨혈증|vasopressin=바소프레신|fruity odor=과일향(아세톤) 냄새');
addTerms(11,'nuchal rigidity=목 경직|photophobia=눈부심|subarachnoid hemorrhage=지주막하출혈|amnesia=기억상실|disorientation=지남력 장애|anisocoria=동공부등|hemorrhage=출혈|thunderclap headache=벼락두통');
addTerms(12,'radiculopathy=신경뿌리병증|sciatica=좌골신경통|diskectomy=추간판절제술|ecchymosis=반상출혈|swelling=부기|range of motion=관절가동범위|splint=부목|ligament=인대');
addTerms(13,'otoscopy=이경검사|effusion=삼출액|floaters=비문증|photopsia=광시증|vitrectomy=유리체절제술|mydriasis=산동|iridotomy=홍채절개술|nausea=오심');

/* 기존 단원 차트(u1~u13)의 SBAR */
const BASE_SBAR=[
['만성 위염 환자가 명치 통증 악화를 호소해 보고드립니다.','3개월 전부터 증상이 있었고 chronic gastritis 과거력이 있습니다.','acute하게 악화되어 gastric ulcer 감별이 필요해 보입니다.','endoscopy와 biopsy 일정을 확인해 주십시오.'],
['낙상 환자가 우상복부 압통과 허리 통증을 호소합니다.','낙상 후 응급실에 왔고 Lt forearm 부종이 있습니다.','RUQ tenderness가 있어 복부 장기 손상을 배제해야 합니다.','복부 영상검사 처방과 진찰을 부탁드립니다.'],
['우측 하퇴 cellulitis 환자의 피부 병변을 보고드립니다.','erythema와 pruritus로 입원했습니다.','vesicle, pustule과 발뒤꿈치 eschar가 있어 감염 진행이 우려됩니다.','debridement 필요성과 항생제를 검토해 주십시오.'],
['COPD 환자가 dyspnea 악화와 hemoptysis를 보입니다.','emphysema가 있고 2일 전부터 증상이 시작됐습니다.','RR 28, hypoxemia·hypercapnia이며 RLL pneumonia와 effusion이 있습니다.','산소 조절 처방과 thoracentesis 필요 여부를 확인해 주십시오.'],
['흉통 환자의 혈압이 92/60, 맥박이 122회라 보고드립니다.','hypertension과 atherosclerosis 과거력이 있고 syncope가 1회 있었습니다.','ST depression과 arrhythmia가 있어 myocardial infarction 위험이 있습니다.','즉시 진료와 cardiac catheterization 여부를 결정해 주십시오.'],
['pancytopenia 환자가 잇몸 출혈과 발열을 보입니다.','leukemia 감별을 위해 입원했습니다.','neutropenia와 thrombocytopenia로 감염·출혈 위험이 높습니다.','배양·항생제와 혈소판 수혈 처방을 요청드립니다.'],
['RUQ 통증과 구토가 있는 환자를 보고드립니다.','기름진 식사 후 시작됐고 US에서 cholelithiasis가 확인됐습니다.','jaundice와 Murphy sign 양성으로 acute cholecystitis가 의심됩니다.','NPO 유지 중이니 항생제와 수술 일정 처방을 부탁드립니다.'],
['Lt flank pain과 발열이 있는 환자의 소변량이 줄었습니다.','ureter stone과 hydronephrosis가 확인된 상태입니다.','pyelonephritis에 요로 폐색이 겹쳐 sepsis 위험이 있습니다.','감압 시술과 항생제를 검토해 주십시오.'],
['menorrhagia 환자가 어지럼을 호소합니다.','multiple leiomyoma로 수술 예정이며 salpingectomy 과거력이 있습니다.','출혈에 의한 anemia 가능성이 있습니다.','CBC 처방과 수혈 필요성을 확인해 주십시오.'],
['hyperthyroidism 환자가 두근거림을 호소합니다.','체중감소와 polyphagia, polyuria가 동반됐습니다.','FT4 상승과 hyperglycemia가 있습니다.','antithyroid drug와 혈당 검사 처방을 확인해 주십시오.'],
['cerebral infarction 환자의 의식이 drowsy합니다.','금일 아침 cephalalgia와 vertigo 후 발생했습니다.','Lt hemiparesis와 dysarthria가 있고 뇌부종 악화를 감시해야 합니다.','neuro check 주기와 추가 영상 처방을 부탁드립니다.'],
['Rt femur neck fracture 환자가 통증을 호소합니다.','osteoporosis가 있는 78세로 낙상 후 입원했습니다.','다리 단축과 외회전이 있고 수술 전 부동 합병증 위험이 있습니다.','진통제와 arthroplasty 일정, DVT 예방 처방을 확인해 주십시오.'],
['양안 안압이 높은 환자를 보고드립니다.','cataract, glaucoma, chronic otitis media가 있습니다.','IOP OD 24, OS 27로 안압 조절이 필요합니다.','안압하강 점안제 처방을 확인해 주십시오.']];

const EXTRA=[
[1,'F',52,'소화기내과','지방간·간비대','Fatty liver with hepatomegaly, R/O hepatitis',
`C/C: RUQ discomfort, 피로
PI: chronic한 symptom. 음주력 없음.
P/E: hepatomegaly (+). 특이 sign: 황달 없음.
Lab: AST/ALT 상승. hepatitis 바이러스 검사 f/u.
Plan: etiology 확인 후 diagnosis 확정. 체중 조절 교육. prognosis 양호.`,
['hepatomegaly의 단어 구성으로 옳은 것은?','hepat(간) + -megaly(비대)','hemat(혈액) + -megaly(비대)','hepat(간) + -algia(통증)','nephr(신장) + -megaly(비대)'],
['피로와 RUQ 불편감이 있는 환자의 간수치 상승을 보고드립니다.','음주력은 없고 증상은 chronic하게 지속됐습니다.','hepatomegaly가 있어 hepatitis 감별이 필요합니다.','바이러스 검사와 복부 초음파 처방을 부탁드립니다.']],
[1,'M',64,'소화기내과','대장 용종·암 감별','Colon polyp, R/O carcinoma',
`C/C: 혈변, 체중감소
PI: 정기 endoscopy에서 polyp 발견.
Plan: biopsy 결과 adenoma인지 carcinoma인지 확인 (benign / malignant). malignant이면 metastasis 검사. 절제 후 recurrence 추적.`,
['biopsy에서 malignant로 나오면 다음으로 확인할 것은?','metastasis(전이) 여부','prophylaxis 여부','remission 기간','etiology 삭제'],
['대장 polyp 환자의 조직검사 확인이 필요해 연락드립니다.','혈변과 체중감소로 endoscopy를 시행했습니다.','carcinoma 가능성이 있어 결과에 따라 metastasis 평가가 필요합니다.','biopsy 결과 확인 후 추가 영상검사를 결정해 주십시오.']],
[1,'F',29,'내과','과민성 증후군','Irritable bowel syndrome (idiopathic)',
`C/C: 반복되는 복통, 설사
PI: 스트레스 시 acute하게 악화, 평소 chronic. 증상 사이 remission 있음.
Lab / endoscopy: 기질적 이상 없음. biopsy 정상.
A: idiopathic syndrome.
Plan: symptom 일지, 식이 조절, 악화 prophylaxis 교육.`,
['idiopathic의 뜻으로 알맞은 것은?','원인불명의','양성의','급성의','전이성의'],
['복통과 설사가 반복되는 환자의 검사 결과를 보고드립니다.','스트레스 때 악화되고 사이에 remission이 있습니다.','endoscopy와 biopsy가 정상이라 idiopathic syndrome으로 보입니다.','대증 치료와 식이 교육 처방을 부탁드립니다.']],
[2,'M',23,'외과','충수염 (우하복부)','Acute appendicitis',
`C/C: periumbilical pain → RLQ로 이동
P/E: supine에서 RLQ tenderness, rebound tenderness (+), guarding (+). LLQ 정상.
Plan: CT 후 수술. 수술 절개는 midline 아닌 RLQ 접근.`,
['통증의 이동 방향으로 옳은 것은?','배꼽 주위 → 우하복부','우상복부 → 좌하복부','명치 → 좌상복부','옆구리 → 목'],
['RLQ 통증이 심해진 환자를 보고드립니다.','periumbilical pain으로 시작해 RLQ로 이동했습니다.','rebound tenderness와 guarding이 있어 appendicitis와 복막 자극이 의심됩니다.','CT 처방과 외과 진료를 부탁드립니다.']],
[2,'F',66,'외과','게실염 (좌하복부)','Acute diverticulitis',
`C/C: LLQ pain, fever
P/E: LLQ tenderness, abdominal distention. superficial 압박에는 통증 경미, deep palpation에서 심함. RLQ / RUQ 정상.
Plan: NPO, IV antibiotics, CT f/u. guarding 발생 시 보고.`,
['주된 압통 부위는?','좌하복부','우하복부','우상복부','명치'],
['게실염 환자의 복부 팽만이 있어 보고드립니다.','LLQ pain과 발열로 입원해 항생제 투여 중입니다.','distention이 있어 천공 여부를 관찰해야 합니다.','복부 진찰과 CT 추적 여부를 확인해 주십시오.']],
[2,'M',31,'응급의학과','비장 손상 (좌상복부)','R/O Splenic injury after TA',
`C/C: 교통사고 후 LUQ pain, Lt shoulder pain
P/E: LUQ tenderness, guarding. Lt flank 멍. thoracic cage lateral 압통, posterior 정상.
BP 96/60.
Plan: 눕힌 자세(supine) 유지, FAST / abdominal CT, CBC f/u.`,
['손상이 의심되는 장기가 위치한 사분면은?','좌상복부','우상복부','우하복부','좌하복부'],
['교통사고 환자의 LUQ 통증과 혈압 저하를 보고드립니다.','Lt flank에 멍이 있고 왼쪽 어깨 통증이 동반됩니다.','splenic injury에 의한 복강 내 출혈이 의심됩니다.','즉시 진료와 CT, 교차시험 처방을 부탁드립니다.']],
[3,'F',71,'피부과','대상포진','Herpes zoster, Rt T5 dermatome',
`C/C: Rt chest 따가운 통증, pruritus
P/E: unilateral dermatome 분포의 erythema 위 vesicle 다발. 일부 crust. midline 넘지 않음.
Plan: antiviral 조기 투여. vesicle 터뜨리지 않기, 접촉 주의.`,
['대상포진 병변의 특징적 분포는?','한쪽 피부분절을 따라 나타남','양측 전신에 대칭으로 나타남','손발톱에만 나타남','두피에만 나타남'],
['dermatome을 따라 vesicle이 생긴 환자를 보고드립니다.','며칠 전부터 Rt chest에 따가운 통증이 있었습니다.','herpes zoster로 보이며 통증 조절이 필요합니다.','antiviral과 진통제, 격리 지침 처방을 부탁드립니다.']],
[3,'M',44,'외과','2도 화상','Burn, 2nd degree (Lt arm, anterior trunk)',
`C/C: 뜨거운 물에 의한 burn
P/E: erythema와 bulla, 진물. 일부 창백(pallor). 통증 심함.
Plan: cooling, IV hydration, wet dressing. 깊은 부위는 debridement 후 graft 고려.`,
['2도 화상의 대표 소견은?','수포(bulla)와 심한 통증','통증 없는 검은 eschar','점상출혈만 보임','탈모만 보임'],
['화상 환자의 수액과 통증 처방 확인을 위해 연락드립니다.','뜨거운 물에 Lt arm과 앞 몸통을 데였습니다.','bulla를 동반한 2도 burn으로 체액 손실과 감염 위험이 있습니다.','수액 속도, 진통제, dressing 처방을 부탁드립니다.']],
[3,'F',17,'피부과','아토피 피부염','Atopic dermatitis (eczema)',
`C/C: 팔오금·목의 pruritus, 밤에 악화
P/E: eczema, lichenification, excoriation. xerosis(건조). pustule 없음.
Plan: 보습, topical steroid, 손톱 짧게. 2차 감염(cellulitis) sign 교육.`,
['excoriation이 생긴 주된 원인은?','가려워 긁어서','화상 때문에','압력 때문에','곰팡이 이식 때문에'],
['아토피 환자가 가려움으로 잠을 못 자 보고드립니다.','밤에 pruritus가 악화되는 양상이 지속됐습니다.','excoriation이 있어 2차 감염 위험이 있습니다.','항히스타민제와 도포제 처방을 부탁드립니다.']],
[4,'F',27,'호흡기내과','천식 급성 악화','Asthma, acute exacerbation',
`C/C: dyspnea, 마른기침, 가슴 답답
P/E: wheezing (+), tachypnea, accessory muscle 사용. SpO2 90% (hypoxia).
Plan: bronchodilator nebulizer, steroid, O2. 안정 후 spirometry. 호흡음 감소 시 intubation 대비.`,
['가장 먼저 사용할 약물 계열은?','기관지확장제(bronchodilator)','이뇨제','진정제','항응고제'],
['천식 환자의 SpO2가 90%로 떨어져 보고드립니다.','asthma로 치료 중 금일 악화됐습니다.','wheezing과 accessory muscle 사용이 있어 급성 악화입니다.','bronchodilator 반복과 steroid 처방을 부탁드립니다.']],
[4,'M',58,'감염내과','폐결핵','Pulmonary tuberculosis',
`C/C: 3주 이상 기침, sputum, night sweat
PI: 최근 hemoptysis, 체중감소.
CXR: RUL 공동. AFB (+).
Plan: 음압격리, N95. sputum 검체 3회, 항결핵제. pleural effusion 관찰.`,
['적용해야 할 격리는?','공기주의','접촉주의만','비말주의만','보호격리'],
['AFB 양성 환자의 격리 확인을 위해 연락드립니다.','3주 이상 기침과 night sweat가 있었습니다.','hemoptysis가 있는 활동성 결핵으로 공기 전파 위험이 있습니다.','음압격리와 항결핵제 처방을 확인해 주십시오.']],
[4,'M',20,'흉부외과','자연 기흉','Spontaneous pneumothorax (Rt)',
`C/C: 갑작스런 Rt chest pain, dyspnea
P/E: Rt breath sound 감소. tachypnea.
CXR: Rt pneumothorax, atelectasis. pleural effusion 없음.
Plan: O2, chest tube 삽입. 기관 편위·저혈압 시 tension pneumothorax로 응급 감압.`,
['긴장성 기흉을 의심해야 하는 소견은?','기관 편위와 저혈압','콧물과 미열','다뇨와 다음','가려움과 홍반'],
['기흉 환자의 dyspnea가 심해져 보고드립니다.','Rt spontaneous pneumothorax로 입원했습니다.','호흡음 감소와 tachypnea가 있어 진행이 우려됩니다.','chest tube 삽입과 CXR 추적을 부탁드립니다.']],
[5,'F',77,'순환기내과','심부전','Heart failure (ejection fraction 30%)',
`C/C: dyspnea, orthopnea, 양하지 edema
P/E: JVD, crackle, cardiomegaly on CXR.
echocardiography: ejection fraction 30%.
Plan: diuretic IV, daily BW, I/O, 저염식. hypotension 관찰.`,
['diuretic 효과를 평가하는 가장 좋은 지표 조합은?','매일 체중과 I/O','시력과 청력','혈당만','머리둘레'],
['heart failure 환자의 orthopnea가 악화돼 보고드립니다.','ejection fraction 30%로 diuretic 치료 중입니다.','edema와 crackle이 있어 체액 과다로 판단됩니다.','이뇨제 추가와 산소 처방을 부탁드립니다.']],
[5,'M',69,'순환기내과','심방세동','Atrial fibrillation with RVR',
`C/C: palpitation, 어지럼
EKG: atrial fibrillation, tachycardia 142회. arrhythmia 지속.
PMH: hypertension.
Plan: rate control, anticoagulant로 thrombus / embolism 예방, 불안정하면 cardioversion.`,
['anticoagulant를 쓰는 이유는?','심방 내 혈전에 의한 색전증 예방','혈압을 올리기 위해','부종을 줄이기 위해','통증 조절'],
['맥박 142회의 환자를 보고드립니다.','hypertension이 있고 금일 palpitation이 시작됐습니다.','EKG상 atrial fibrillation이며 embolism 위험이 있습니다.','rate control과 anticoagulant 처방을 확인해 주십시오.']],
[5,'M',56,'순환기내과','ST분절 상승 심근경색','Acute myocardial infarction (STEMI)',
`C/C: 30분 이상 지속되는 chest pain, diaphoresis
EKG: ST elevation. Troponin 상승.
BP 100/64.
Plan: 즉시 cardiac catheterization 및 angioplasty로 reperfusion. arrhythmia 감시, fibrillation 시 defibrillation.`,
['치료의 핵심 목표는?','빠른 재관류','수면 유도','이뇨','해열'],
['STEMI 환자의 시술 준비를 위해 연락드립니다.','chest pain과 diaphoresis가 30분 이상 지속됐습니다.','ST elevation이 있어 ischemia가 진행 중입니다.','catheterization실 호출과 항혈소판제 처방을 부탁드립니다.']],
[6,'F',33,'혈액내과','철결핍성 빈혈','Iron deficiency anemia',
`C/C: 어지럼, 피로, pallor
PI: menorrhagia 2년.
Lab: Hb 8.4, ferritin 저하 (iron deficiency). reticulocyte 감소. leukocytosis 없음.
Plan: 철분제(공복·비타민C), 출혈(hemorrhage) 원인 평가.`,
['빈혈의 가장 가능성 높은 원인은?','만성 출혈에 의한 철 결핍','용혈반응','백혈병','수분 과다'],
['어지럼이 있는 빈혈 환자를 보고드립니다.','2년간 menorrhagia가 있었습니다.','Hb 8.4의 iron deficiency anemia로 낙상 위험이 있습니다.','철분제 처방과 산부인과 협진을 부탁드립니다.']],
[6,'F',25,'혈액내과','면역성 혈소판감소증','Immune thrombocytopenia',
`C/C: 다리 purpura, petechia, epistaxis
Lab: thrombocytopenia (PLT 9,000). Hb, WBC 정상.
Plan: steroid, IVIG. 근육주사 금지, 부드러운 칫솔. 두통·의식변화(뇌출혈) 관찰. 불응 시 splenectomy.`,
['이 환자에게 피해야 할 처치는?','근육주사','부드러운 칫솔 사용','신경학적 관찰','낙상 예방'],
['PLT 9,000 환자의 출혈을 보고드립니다.','purpura와 petechia로 입원했고 epistaxis가 발생했습니다.','심한 thrombocytopenia로 두개내 출혈 위험이 있습니다.','혈소판 수치 재검과 치료 처방을 부탁드립니다.']],
[6,'M',40,'응급의학과','아나필락시스','Anaphylaxis (antibiotic)',
`C/C: 항생제 투여 직후 urticaria, dyspnea
P/E: stridor, BP 78/40, tachycardia.
A: allergy 반응 → anaphylaxis.
Plan: 원인 약물 중단, epinephrine IM, O2, 수액. allergy 기록 갱신.`,
['1차 약물은?','epinephrine 근육주사','경구 항히스타민제','이뇨제','철분제'],
['항생제 투여 직후 anaphylaxis가 의심되어 긴급 호출합니다.','방금 정맥 항생제를 시작했고 알레르기 과거력은 없었습니다.','stridor와 BP 78/40으로 기도와 순환이 위험합니다.','즉시 와 주시고 epinephrine 투여를 확인해 주십시오.']],
[7,'M',59,'소화기내과','식도정맥류 출혈','Esophageal varices bleeding, cirrhosis',
`C/C: hematemesis, melena
PMH: cirrhosis, hepatitis B. ascites (+).
BP 90/54, HR 118.
Plan: NPO, 수혈, 응급 endoscopy 결찰. lactulose로 hepatic encephalopathy 예방. 필요 시 paracentesis.`,
['가장 우선해야 할 것은?','기도와 순환 유지 후 내시경 지혈','복수천자','식사 제공','대장내시경'],
['hematemesis 환자의 혈압 저하를 보고드립니다.','cirrhosis와 ascites가 있는 분입니다.','esophageal varices 재출혈에 의한 쇼크가 의심됩니다.','수혈과 응급 endoscopy 처방을 부탁드립니다.']],
[7,'F',67,'외과','장폐색','Mechanical ileus (adhesion)',
`C/C: 복통, emesis, constipation
PMH: 개복수술력 → adhesion 의심. hernia 없음.
P/E: 복부 팽만, 금속성 bowel sound, flatus 없음.
Plan: NPO, L-tube 감압, 수액. 통증 지속·발열 시 peritonitis 감별.`,
['장폐색 호전을 알리는 신호는?','flatus(가스 배출)','emesis 증가','복부 팽만 증가','발열'],
['ileus 환자의 구토가 지속되어 보고드립니다.','개복수술력이 있어 adhesion이 의심됩니다.','flatus가 없고 복부 팽만이 심해지고 있습니다.','L-tube 삽입과 복부 영상 처방을 부탁드립니다.']],
[7,'M',36,'소화기내과','급성 췌장염','Acute pancreatitis (alcoholic)',
`C/C: 등으로 뻗치는 epigastric pain, nausea, emesis
PI: 과음 후 발생. jaundice (-), diarrhea (-).
Lab: amylase, lipase 상승.
Plan: NPO, IV hydration, 진통. pancreatitis 합병증 및 ileus 관찰.`,
['pancreatitis의 단어 구성은?','pancreat(췌장) + -itis(염증)','pancreat(췌장) + -ectomy(절제)','hepat(간) + -itis(염증)','col(결장) + -itis(염증)'],
['췌장염 환자의 통증이 조절되지 않아 보고드립니다.','과음 후 epigastric pain으로 입원했습니다.','통증과 nausea가 심하고 수액 반응 평가가 필요합니다.','진통제 조정과 수액 속도 확인을 부탁드립니다.']],
[8,'F',26,'비뇨의학과','급성 방광염','Acute cystitis',
`C/C: dysuria, frequency, urgency
P/E: suprapubic tenderness. flank pain 없음, fever 없음.
U/A: pyuria, hematuria.
Plan: urine culture 후 antibiotics, 수분 섭취. 발열·옆구리 통증 시 pyelonephritis 평가.`,
['신우신염으로 진행을 의심할 소견은?','발열과 옆구리 통증','빈뇨 감소','치골 위 통증 호전','갈증 감소'],
['방광염 환자에게 발열 여부를 확인해 보고드립니다.','dysuria와 frequency로 내원했습니다.','pyuria가 있고 현재는 하부 요로감염으로 보입니다.','urine culture 후 항생제 처방을 부탁드립니다.']],
[8,'M',65,'신장내과','만성콩팥병 투석','ESRD on hemodialysis',
`C/C: dyspnea, edema, nausea
Lab: azotemia, K 6.1. uremia 증상.
Access: Lt arm arteriovenous fistula (thrill +). oliguria.
Plan: 응급 hemodialysis, 수분 제한. fistula 팔 BP 측정·채혈 금지.`,
['동정맥루가 있는 팔에서 해야 할 것은?','진동(thrill) 확인','혈압 측정','정맥주사','채혈'],
['투석 환자의 K 6.1과 dyspnea를 보고드립니다.','ESRD로 hemodialysis 중이며 Lt arm에 fistula가 있습니다.','edema와 uremia 증상이 있어 응급 투석이 필요해 보입니다.','EKG와 투석 처방을 부탁드립니다.']],
[8,'M',8,'소아청소년과','신증후군','Nephrotic syndrome',
`C/C: 눈 주위와 다리 edema, 체중 증가
U/A: proteinuria 4+.
Lab: hypoalbuminemia, hyperlipidemia.
I/O: oliguria.
Plan: steroid, 저염식, daily BW. 감염 주의.`,
['신증후군의 특징 조합은?','단백뇨·저알부민혈증·부종','혈뇨·결석·통증','다뇨·다음·다식','농뇨·배뇨통·발열'],
['신증후군 아동의 체중 증가를 보고드립니다.','edema로 입원해 steroid 치료 중입니다.','proteinuria 4+와 oliguria가 있어 체액 저류가 진행 중입니다.','알부민·이뇨제 필요 여부를 확인해 주십시오.']],
[9,'F',31,'산부인과','자궁외임신','Ectopic pregnancy (Rt tube)',
`C/C: amenorrhea 7주, vaginal bleeding, RLQ pain
hCG (+), US: 자궁 내 태낭 없음.
BP 92/58, 어깨 통증.
Plan: 수술 (salpingectomy 또는 salpingostomy), culdocentesis 고려, CBC·혈액형.`,
['가장 위험한 합병증은?','난관 파열에 의한 복강 내 출혈','자궁근종','유선염','요실금'],
['ectopic pregnancy 환자의 혈압 저하를 보고드립니다.','amenorrhea 7주이고 질출혈이 있습니다.','어깨 통증이 있어 난관 파열과 복강 내 출혈이 의심됩니다.','즉시 수술 준비와 수혈 처방을 부탁드립니다.']],
[9,'F',34,'산부인과','자간전증','Severe preeclampsia, IUP 33wks',
`C/C: 두통, 시야 흐림
OB: gravida 1, para 0.
BP 170/112, proteinuria 3+, edema.
Plan: MgSO4, 항고혈압제, 태아 감시. convulsion(eclampsia) 대비.`,
['MgSO4를 주는 목적은?','경련 예방','자궁수축 촉진','혈당 강하','해열'],
['중증 preeclampsia 산모의 혈압 170/112를 보고드립니다.','IUP 33주 초산모입니다.','두통과 시야 흐림이 있어 eclampsia로 진행할 위험이 있습니다.','항고혈압제와 MgSO4 처방을 부탁드립니다.']],
[9,'M',72,'비뇨의학과','전립선비대증','Benign prostatic hyperplasia, urinary retention',
`C/C: 소변이 안 나옴, 하복부 팽만
PI: nocturia, hesitancy 수개월. 금일 retention.
Plan: catheterization, 전립선 약물. 반복 시 transurethral resection 또는 prostatectomy.`,
['지금 가장 먼저 필요한 처치는?','도뇨(catheterization)','정관절제술','유방촬영','회음절개'],
['소변을 보지 못하는 환자를 보고드립니다.','benign prostatic hyperplasia로 nocturia와 hesitancy가 있었습니다.','하복부 팽만이 있어 급성 retention으로 판단됩니다.','도뇨 처방을 부탁드립니다.']],
[10,'F',19,'내분비내과','당뇨병케톤산증','Diabetic ketoacidosis, type 1 DM',
`C/C: nausea, 복통, drowsy
PI: polydipsia, polyuria, insulin 중단.
P/E: dehydration, fruity odor, Kussmaul 호흡.
Lab: hyperglycemia 520, ketoacidosis, hyponatremia.
Plan: 수액 → insulin CIV, K 감시.`,
['가장 먼저 시작할 치료는?','수액 공급','경구 혈당강하제','이뇨제','갑상샘절제술'],
['DKA 환자의 의식 저하를 보고드립니다.','type 1 DM이며 insulin을 중단했습니다.','hyperglycemia와 ketoacidosis, dehydration이 있습니다.','수액과 insulin, 전해질 검사 처방을 부탁드립니다.']],
[10,'F',61,'내분비내과','갑상샘기능저하증','Hypothyroidism',
`C/C: 피로, 체중증가, cold intolerance
P/E: bradycardia 52회, myxedema, goiter (+). constipation.
Lab: TSH 상승, FT4 저하. hyponatremia.
Plan: levothyroxine 아침 공복. 저체온·의식저하 관찰.`,
['levothyroxine 복용 교육으로 옳은 것은?','아침 공복에 복용','취침 직전 우유와 복용','증상 있을 때만 복용','식후 즉시 제산제와 복용'],
['hypothyroidism 환자의 맥박 52회를 보고드립니다.','피로와 cold intolerance로 입원했습니다.','bradycardia와 hyponatremia가 있어 myxedema 악화를 감시해야 합니다.','갑상샘호르몬 용량과 Na 추적 처방을 확인해 주십시오.']],
[10,'M',48,'내분비내과','요붕증','Diabetes insipidus (after pituitary surgery)',
`C/C: 심한 polydipsia, polyuria
I/O: 소변 시간당 400mL, 비중 1.002.
Lab: hypernatremia 151. 혈당 정상(hyperglycemia 없음).
P/E: dehydration.
Plan: vasopressin 제제, I/O q1h, Na f/u.`,
['당뇨병과 구별되는 요붕증의 소견은?','혈당 정상이며 희석뇨','심한 고혈당','케톤뇨','핍뇨'],
['수술 후 환자의 다뇨를 보고드립니다.','뇌하수체 수술 후 상태입니다.','소변 시간당 400mL와 hypernatremia로 diabetes insipidus가 의심됩니다.','vasopressin과 수액 처방을 부탁드립니다.']],
[11,'M',21,'신경과','세균성 수막염','Bacterial meningitis',
`C/C: fever, 심한 cephalalgia, emesis
N/E: nuchal rigidity, photophobia, mental drowsy. petechia.
Plan: 비말격리, 혈액배양, lumbar puncture, 즉시 antibiotics. seizure 대비.`,
['수막 자극 징후는?','nuchal rigidity','ataxia','hemiplegia','dysarthria'],
['수막염 의심 환자의 의식 저하를 보고드립니다.','fever와 cephalalgia로 응급실에 왔습니다.','nuchal rigidity와 petechia가 있어 bacterial meningitis가 의심됩니다.','격리, 배양, 항생제 처방을 즉시 부탁드립니다.']],
[11,'F',54,'신경외과','지주막하출혈','Subarachnoid hemorrhage (aneurysm)',
`C/C: thunderclap headache, emesis, syncope
N/E: nuchal rigidity, photophobia. anisocoria 관찰.
CT: subarachnoid hemorrhage.
Plan: 절대안정, 혈압 조절, 재출혈 감시, craniotomy 또는 coil.`,
['SAH를 강하게 시사하는 두통 양상은?','갑자기 벼락 치듯 심한 두통','서서히 생긴 가벼운 두통','식후에만 생기는 두통','수개월 된 둔한 통증'],
['SAH 환자의 동공부등을 보고드립니다.','thunderclap headache와 syncope 후 입원했습니다.','anisocoria가 새로 생겨 재출혈이나 뇌압 상승이 의심됩니다.','즉시 진료와 CT 재촬영을 부탁드립니다.']],
[11,'F',83,'신경과','치매에 겹친 섬망','Dementia with superimposed delirium',
`C/C: 밤에 갑자기 소리 지름
PI: 기존 dementia(amnesia 점진적). 2일 전부터 disorientation 급격히 악화.
Lab: 요로감염 소견.
Plan: 원인 치료, 낙상 예방, 재지남력 교육. seizure (-).`,
['급격한 악화를 설명하는 상태는?','delirium(섬망)','quadriplegia','aphasia','hydrocephalus'],
['치매 환자의 급격한 행동 변화를 보고드립니다.','기존에 dementia가 있으나 2일 전부터 disorientation이 심해졌습니다.','요로감염에 의한 delirium이 의심됩니다.','감염 치료와 안전 처방을 부탁드립니다.']],
[12,'M',42,'정형외과','요추 추간판탈출증','Herniated disc L5-S1',
`C/C: lumbar pain, Lt sciatica
P/E: 하지직거상 (+), Lt 발 paresthesia. radiculopathy 소견. range of motion 제한.
MRI: herniated disc.
Plan: 진통, PT. 마비·배뇨장애 시 diskectomy / laminectomy 응급.`,
['응급 수술을 고려할 소견은?','배뇨장애와 마비 진행','가벼운 요통','근육통 호전','기침'],
['추간판탈출증 환자의 증상 변화를 보고드립니다.','L5-S1 herniated disc로 보존 치료 중입니다.','Lt sciatica와 paresthesia가 있어 신경 압박 평가가 필요합니다.','신경학적 진찰과 진통 처방을 부탁드립니다.']],
[12,'F',26,'정형외과','발목 염좌·골절 감별','Ankle sprain, R/O fracture',
`C/C: 계단에서 접질림
P/E: lateral malleolus swelling, ecchymosis, ligament 압통. crepitus (-). dislocation (-).
X-ray: fracture 없음 → sprain.
Plan: RICE, splint, 목발.`,
['sprain이 손상시키는 구조는?','인대(ligament)','뼈','근육 자체','추간판'],
['발목 손상 환자의 검사 결과를 보고드립니다.','계단에서 접질려 내원했습니다.','swelling과 ecchymosis가 있으나 X-ray상 fracture는 없습니다.','splint와 진통제 처방을 부탁드립니다.']],
[12,'F',72,'정형외과','무릎 골관절염 수술 후','Osteoarthritis s/p total knee arthroplasty',
`C/C: 수술 부위 통증, 종아리 swelling
PMH: osteoarthritis, osteoporosis.
P/E: Lt calf 열감·압통. range of motion 70도.
Plan: DVT 평가(US), 조기 보행, contracture 예방.`,
['종아리 부종·열감에서 감별해야 할 것은?','심부정맥혈전증','척추측만증','백내장','결막염'],
['무릎 arthroplasty 환자의 종아리 부종을 보고드립니다.','osteoarthritis로 수술한 상태입니다.','Lt calf 열감과 압통이 있어 DVT가 의심됩니다.','도플러 초음파 처방을 부탁드립니다.']],
[13,'M',4,'이비인후과','급성 중이염','Acute otitis media (Rt)',
`C/C: fever, otalgia, 보챔
otoscopy: 고막 발적·팽륜, effusion. otorrhea (-).
Plan: antibiotics, 해열. 반복 시 myringotomy 및 튜브 삽입. 청력 f/u (audiometry).`,
['고막 절개를 뜻하는 용어는?','myringotomy','tympanoplasty','tonometry','iridotomy'],
['중이염 아동의 고열을 보고드립니다.','fever와 otalgia로 내원했습니다.','otoscopy상 effusion을 동반한 급성 중이염입니다.','해열제와 항생제 처방을 부탁드립니다.']],
[13,'M',59,'안과','망막박리','Retinal detachment (OD)',
`C/C: 갑작스런 floaters, photopsia, 커튼 친 듯한 시야
PMH: 고도 myopia.
Fundus: retinal detachment. 통증 없음.
Plan: 안정, 머리 움직임 제한, 응급 vitrectomy.`,
['망막박리의 특징적 증상은?','비문증·광시증·커튼 시야','심한 귀 통증','가려움과 눈곱','이명과 현훈'],
['망막박리 환자의 시야 결손 진행을 보고드립니다.','고도 myopia가 있고 floaters와 photopsia가 생겼습니다.','통증 없이 시야가 가려지는 retinal detachment입니다.','응급 수술 협의를 부탁드립니다.']],
[13,'F',63,'안과','급성 폐쇄각 녹내장','Acute angle-closure glaucoma (OS)',
`C/C: 극심한 눈 통증, 두통, nausea
P/E: OS 충혈, 각막 혼탁, mydriasis 고정. photophobia.
tonometry: IOP 52.
Plan: 안압강하제, 산동제 금지, laser iridotomy.`,
['이 환자에게 금기인 점안제는?','산동제','축동제','안압강하제','인공눈물'],
['눈 통증과 IOP 52 환자를 긴급 보고드립니다.','갑자기 두통과 nausea가 시작됐습니다.','mydriasis가 고정된 급성 glaucoma로 실명 위험이 있습니다.','안압강하제 처방과 즉시 진료를 부탁드립니다.']]
];
