/* 용어사전: "용어[,다른표기]|우리말|설명" */
const GLOSS={};
`
## 질환·상태
pneumonia,폐렴,CAP,Community-Acquired|폐렴 (CAP=지역사회획득)|폐포에 염증·삼출액이 차는 감염. 발열·기침·객담, SpO2 저하를 봅니다.
STEMI|ST분절 상승 심근경색|관상동맥이 완전히 막혀 심근이 괴사 중인 상태. 빨리 다시 뚫는 것(PCI)이 핵심입니다.
MI,심근경색|심근경색|심장근육의 허혈성 괴사. 흉통, EKG 변화, Troponin 상승.
stroke,뇌졸중|뇌졸중|뇌혈관이 막히거나(허혈성) 터지는(출혈성) 병. 마지막 정상 시각(LKW)이 중요합니다.
ischemic,ischemia,허혈|허혈(성)|혈류가 부족해 산소 공급이 안 되는 상태.
aneurysm,동맥류|동맥류|동맥 벽이 약해져 부푼 것. 터지면 대출혈입니다.
dissection,박리|박리|혈관 벽 안쪽이 찢어져 층이 갈라진 상태. 대동맥 박리는 초응급입니다.
대동맥 박리|대동맥 박리|갑자기 찢어지는 흉통·등 통증, 좌우 혈압 차. 항응고제는 위험합니다.
SAH,지주막하출혈|지주막하출혈|뇌를 싸는 막 아래 출혈. 벼락 두통. 며칠 뒤 혈관연축을 감시합니다.
EDH,경막외혈종|경막외혈종|두개골과 경막 사이 출혈. 잠깐 멀쩡하다(lucid interval) 급격히 나빠질 수 있습니다.
vasospasm,혈관연축|혈관연축|혈관이 오그라들어 뇌허혈이 생기는 SAH 합병증(주로 4~14일).
TBI|외상성 뇌손상|의식수준(GCS)·동공·ICP를 반복 사정합니다.
AF,심방세동|심방세동|심방이 가늘게 떨려 맥이 불규칙. 혈전→뇌졸중 위험.
VT|심실빈맥|심실에서 나오는 빠른 리듬. 맥이 없으면 제세동 대상.
shock,쇼크|쇼크|조직에 피가 충분히 안 가는 상태. 저혈압·빈맥·핍뇨·의식 변화.
cardiogenic|심인성|심장 펌프 기능 저하가 원인. 수액을 많이 주면 폐부종이 생깁니다.
septic,sepsis,패혈증|패혈증(성)|감염에 대한 몸의 반응이 장기를 망가뜨리는 상태. 배양→항생제→수액이 시간 싸움.
hemorrhagic|출혈성|피가 나서 생긴 상태.
hypotension,저혈압|저혈압|보통 SBP 90 미만 또는 MAP 65 미만.
hypercapnic|고탄산(성)|CO2가 몸에 쌓인 상태. 졸림·혼돈이 신호입니다.
COPD,AECOPD|만성폐쇄성폐질환 (AE=급성악화)|기도가 좁아진 만성 폐병. 산소는 목표 범위(보통 88~92%)로 조절합니다.
asthma,천식|천식|기도 염증과 수축. 쌕쌕거림. 소리가 갑자기 사라지면 위험.
ARDS|급성호흡곤란증후군|심한 폐 염증으로 산소화가 안 됨. 저일회환기량, 복와위.
RDS|신생아 호흡곤란증후군|미숙아의 surfactant 부족.
Bronchiolitis,세기관지염|세기관지염|영아의 작은 기도 감염(주로 RSV).
RSV|호흡기세포융합바이러스|영아 세기관지염의 흔한 원인.
embolism,폐색전증|색전증 (폐색전증)|떠다니던 혈전 등이 혈관을 막음. 갑작스런 호흡곤란·빈맥.
pneumothorax,기흉|기흉|흉막강에 공기가 차 폐가 눌림.
긴장성 기흉|긴장성 기흉|공기가 갇혀 심장까지 눌리는 응급. 호흡음 소실, 저혈압, 경정맥 팽대.
aspiration,흡인|흡인|음식·위액이 기도로 넘어가는 것(aspiration). 바늘·관으로 “빨아낸다”는 뜻으로도 씁니다.
atelectasis,무기폐|무기폐|폐포가 쭈그러든 상태. 수술 후 심호흡으로 예방.
appendicitis,충수염|충수염|맹장 꼬리의 염증. RLQ 통증.
pancreatitis,췌장염|췌장염|췌장 효소가 자기를 소화. 금식·수액·통증 조절.
cholecystitis,담낭염|담낭염|담낭의 염증. RUQ 통증.
CBD|총담관|담즙이 십이지장으로 가는 관. 결석이 막으면 황달·담관염.
ulcer,궤양|궤양|점막이나 피부가 깊게 헌 것.
peptic|소화성|위산·펩신과 관련된.
perforated,perforation,천공|천공|장기 벽에 구멍. 복막염이 됩니다.
peritonitis,복막염|복막염|복막 염증. 판자처럼 딱딱한 배, 반발통.
leak,누출|누출|문합부 등이 새는 것.
ascites,복수|복수|복강에 물이 참.
HE,간성뇌증|간성뇌증|간이 암모니아를 못 걸러 의식이 변함.
LC,간경변|간경변|간이 딱딱하게 굳은 만성 질환. 출혈·복수·뇌증 위험.
varix,정맥류|정맥류|늘어난 정맥. 식도정맥류는 터지면 대출혈.
gastroenteritis,AGE|위장관염|구토·설사. 소아는 탈수를 먼저 봅니다.
difficile|C. difficile|항생제 후 설사를 일으키는 균. 아포라 비누 손씻기.
AKI|급성신손상|수시간~수일 내 Cr 상승·핍뇨.
CKD,CKD3|만성콩팥병 (숫자=단계)|신장 기능 저하가 3개월 이상. 약 용량·수액·조영제 주의.
ESRD|말기신부전|투석이나 이식이 필요한 상태. AVF 팔에 채혈·혈압 금지.
pyelonephritis,신우신염|신우신염|신장의 세균 감염. 옆구리 통증·고열.
hydronephrosis,수신증|수신증|소변 길이 막혀 신장이 붓는 것.
stone,결석|결석|돌.
hyperkalemia,고칼륨혈증|고칼륨혈증|K 상승. 뾰족한 T파, 심정지 위험.
DKA|당뇨병케톤산증|인슐린 부족으로 케톤·산증. 수액→인슐린, K 감시.
HHS|고삼투압성 고혈당 상태|주로 2형 당뇨 고령. 케톤·산증은 적고 탈수가 심합니다.
hypoglycemia,저혈당|저혈당|보통 70 미만. 식은땀·떨림·의식변화.
DM,T2DM,당뇨|당뇨병|혈당 조절 이상. 감염·상처·신장 문제를 함께 봅니다.
HTN,고혈압|고혈압|혈압이 지속적으로 높은 상태.
HF,심부전|심부전|심장이 피를 충분히 못 보냄. 수액 과다 주의, 매일 체중.
neuropathy,신경병증|신경병증|신경 손상으로 감각이 둔해짐.
cellulitis,연조직염|연조직염(봉와직염)|피부 아래 조직의 감염.
OA|골관절염|관절 연골이 닳는 병.
fx,fracture,골절|골절|뼈가 부러짐.
hemoperitoneum,혈복강|혈복강|복강 안 출혈.
hematoma,혈종|혈종|조직 속에 고인 피.
anaphylaxis,아나필락시스|아나필락시스|급격한 전신 알레르기. epinephrine IM이 먼저.
poisoning,중독|중독|독성물질에 의한 상태.
overdose|과다복용|약을 정해진 양보다 많이 먹음.
epilepsy,뇌전증|뇌전증|반복 발작을 일으키는 뇌 질환.
seizure,경련|경련·발작|뇌의 비정상 전기 활동. 시간 측정이 중요.
Parkinson|파킨슨병|도파민 부족. 약 시간 엄수.
Bipolar|양극성장애|조증과 우울이 번갈아 옴.
Schizophrenia,조현병|조현병|망상·환각 등.
delirium,섬망|섬망|갑자기 생긴 주의력·의식 장애. 원인을 찾습니다.
gout,통풍|통풍|요산 결정에 의한 관절염.
RSI,급속순차유도|급속순차유도|흡인 위험 환자의 빠른 마취·삽관.
악성고열|악성고열|마취제에 의한 유전성 과대사 반응. EtCO2 상승, 해독제 dantrolene.
TUR 증후군|TUR 증후군|전립선 절제 중 세척액이 흡수돼 저나트륨·과수액.
ovarian torsion,염전,torsion|염전|장기가 꼬여 혈류가 막힘.
preeclampsia,자간전증|자간전증|임신 20주 이후 고혈압+장기 이상. 경련하면 자간증.
tachysystole|자궁수축 과다|10분에 5회 초과 수축.
deceleration,감속|태아심박 감속|후기 감속은 태반 관류 부족 신호.
neutropenic,neutropenia,호중구감소|호중구감소|감염과 싸우는 백혈구가 매우 적음. 발열은 응급.
mucositis,점막염|점막염|항암 후 입안·장 점막 손상.
dehydration,탈수|탈수|체액 부족. 소변량·점막·체중.
hyperthermia,고체온|고체온|체온조절 실패로 상승. 해열제가 아닌 냉각.
jitteriness|떨림(신생아)|저혈당 등에서 보이는 잔떨림.
intussusception,장중첩증|장중첩증|장이 장 속으로 말려 들어감. 딸기잼 변.
Kawasaki,가와사키|가와사키병|소아 혈관염. 5일 이상 열, 관상동맥 합병증.
compartment,구획증후군|구획증후군|근육 구획 압력 상승. 진통제에 안 듣는 통증.
DVT|심부정맥혈전증|다리 깊은 정맥의 혈전. 마사지 금지.
PONV|수술 후 오심·구토|항구토제, 흡인 주의.
## 증상·사정
dyspnea,호흡곤란|호흡곤란|숨이 차는 것.
sputum,객담|객담(가래)|색·양·냄새를 기록.
fever,febrile|발열|보통 38.0 이상.
crackle,수포음|수포음|폐에서 나는 거품·바스락 소리. 물이나 분비물.
wheezing,천명|천명음|좁은 기도의 쌕쌕 소리.
stridor|협착음|상기도가 좁아진 높은 흡기음. 응급.
grunting|끙끙거림|신생아·영아의 호흡곤란 신호.
retraction,함몰|흉부 함몰|숨쉴 때 갈비 사이가 들어감.
flaring|비익 확장|콧구멍 벌렁거림.
orthopnea,기좌호흡|기좌호흡|누우면 숨차 앉아야 함.
melena,흑색변|흑색변|위장관 상부 출혈의 검은 변.
hematochezia,혈변|혈변|선홍색 피가 섞인 변.
oozing|스며남(삼출성 출혈)|조금씩 배어 나오는 출혈.
tremor,진전|떨림|flapping tremor는 간성뇌증의 손 퍼덕임.
flapping|퍼덕임 진전|손을 뒤로 젖히면 퍼덕이는 떨림.
drowsy,기면|기면(졸림)|자극하면 깨지만 곧 다시 잠.
stupor,혼미|혼미|강한 자극에만 반응.
alert|명료|깨어 있고 반응이 정확.
oriented,지남력|지남력|사람·장소·시간을 아는 것.
alarm|경보|장비 알람.
distension,팽만|팽만|부풀어 있음.
rigidity,강직|강직|뻣뻣함.
edema,부종|부종|조직에 물이 차 부음.
pitting|함요(부종)|누르면 자국이 남음.
rubra,lochia,오로|오로|분만 후 질 분비물.
fundus|자궁저부(분만 후)|단단해야 정상. 물렁하면 이완출혈.
boggy|물렁한(자궁)|수축 안 된 자궁.
apnea,무호흡|무호흡|숨이 멈춤(20초 이상).
pallor,창백|창백|혈색 없음.
numbness,저림|감각저하·저림|
clot|혈전·응고덩어리|
pulseless|맥박 없음|즉시 CPR.
irregular|불규칙|
peripheral|말초|몸 끝부분.
perioral|입 주위|
NRS|숫자통증척도|0~10. 중재 후 다시 잽니다.
CPOT|중환자 통증 관찰도구|말 못하는 환자의 통증 평가(0~8).
RASS|진정·초조 척도|+4 공격적 ~ 0 명료 ~ -5 무반응.
GCS|글래스고 혼수척도|눈(E)·언어(V)·운동(M), 3~15. 8 이하면 기도 보호 고려.
NIHSS|뇌졸중 중증도 점수|높을수록 심함.
CAM-ICU|중환자 섬망 선별|
CIWA,CIWA-Ar|알코올 금단 평가|점수가 높으면 약 투여.
APGAR,Apgar|아프가 점수|신생아 1·5분 상태(0~10).
Aldrete|회복실 회복 점수|9점 이상이면 보통 병실 이동.
CHA2DS2-VASc|심방세동 뇌졸중 위험점수|
KTAS|한국형 응급환자 분류|1(가장 급함)~5.
TBSA|체표면적 화상 비율|
LKW|마지막 정상 확인 시각|뇌졸중 치료 시간 계산 기준.
V/S,vital|활력징후|BP·HR·RR·BT(+SpO2).
BP|혈압|
SBP|수축기혈압|
MAP|평균동맥압|보통 65 이상 목표.
HR|심박수|성인 60~100.
RR|호흡수|성인 12~20.
BT|체온|
SpO2|말초 산소포화도|보통 95% 이상. CO 중독에선 믿을 수 없습니다.
UO|소변량|보통 0.5mL/kg/h 이상.
BW|체중|부종·투석·심부전의 핵심 지표.
BMI|체질량지수|
I/O|섭취량/배설량|
FHR|태아심박수|정상 110~160.
NST|비수축검사|태아 상태 확인.
ICP|두개내압|보통 22 미만 목표.
CPP|뇌관류압|MAP − ICP.
CVP|중심정맥압|
TV|일회호흡량|
PEEP|호기말양압|폐포가 주저앉지 않게 유지.
FiO2|흡입산소분율|0.21이 공기.
EtCO2|호기말 CO2|환기 상태를 실시간 감시.
PEFR|최대호기유속|천식 중증도.
QTc|보정 QT 간격|길면 치명적 부정맥 위험.
QRS|심실 탈분극파|넓어지면 위험(고K 등).
sinus,SR|동리듬|정상 심장 리듬.
## 검사
WBC|백혈구|↑ 감염·염증, ↓ 감염 취약. 참고 4~10(천/µL).
Hb|혈색소|↓ 빈혈·출혈.
Hct|적혈구용적률|↑ 탈수·농축, ↓ 출혈.
PLT|혈소판|↓ 출혈 위험.
CRP|C반응단백|↑ 염증·감염.
ESR|적혈구침강속도|↑ 염증.
Procalcitonin|프로칼시토닌|↑ 세균 감염·패혈증 시사.
Lactate|젖산|↑ 조직 산소 부족. 2 초과면 주의, 4 이상 위험.
PT,INR|프로트롬빈시간/INR|외인성 응고. warfarin 감시. ↑ 출혈 위험.
aPTT|활성화부분트롬보플라스틴시간|heparin 감시.
Fibrinogen|피브리노겐|↓ 출혈 위험.
D-dimer|디다이머|↑ 혈전 가능성(음성이면 배제에 도움).
BUN|혈중요소질소|↑ 신기능 저하·탈수·위장출혈.
Cr|크레아티닌|↑ 신기능 저하.
eGFR|추정 사구체여과율|↓ 신기능 저하. 60 미만 주의.
CrCl|크레아티닌 청소율|약 용량 조절 기준.
Na|나트륨|135~145. 이상 시 의식 변화.
K|칼륨|3.5~5.1. 높거나 낮으면 부정맥.
Cl|염소|
Ca,iCa|칼슘 (i=이온화)|↓ 저림·경련.
Mg|마그네슘|↓ 부정맥.
P|인|
HCO3|중탄산염|↓ 대사성 산증.
pH|산도|7.35~7.45. 낮으면 산증.
PaCO2|동맥혈 CO2 분압|35~45. ↑ 환기 부족.
PaO2|동맥혈 산소분압|80~100.
ABGA|동맥혈가스분석|산·염기와 산소화.
Osm|삼투압|
AST,ALT|간효소|↑ 간세포 손상.
ALP,GGT|담도 효소|↑ 담즙 정체.
T.bil,bilirubin,bil,빌리루빈|빌리루빈|↑ 황달.
Alb,Albumin|알부민|↓ 부종·상처회복 지연.
Ammonia|암모니아|↑ 간성뇌증.
Amylase,Lipase|췌장 효소|↑ 췌장염(lipase가 더 특이적).
BNP|뇌나트륨이뇨펩타이드|↑ 심부전.
Troponin,Troponin-I|트로포닌|↑ 심근 손상.
CK,CK-MB|크레아틴키나제|↑ 근육(CK-MB는 심근) 손상.
BST,POCT|혈당검사(현장)|
HbA1c|당화혈색소|2~3개월 평균 혈당.
Uric|요산|↑ 통풍·종양용해.
TSH|갑상샘자극호르몬|
PTH|부갑상샘호르몬|칼슘 조절.
ketone,케톤|케톤|지방 분해 산물. DKA에서 상승.
COHb,CO-Hb,CO-oximetry|일산화탄소혈색소|CO 중독 지표.
Cholinesterase|콜린에스테라제|↓ 유기인계 중독.
hCG|임신호르몬|가임 여성은 처치 전 확인.
U/A|소변검사|
pyuria,농뇨|농뇨|소변의 백혈구. 요로감염.
CBC|전혈구검사|WBC·Hb·PLT.
BMP|기본 화학검사|전해질·신기능·혈당.
LFT|간기능검사|
CSF|뇌척수액|
Cx,culture,배양|배양검사|균을 키워 확인. 항생제 전에 채취.
trough|최저혈중농도|다음 투약 직전 채혈.
CTA|CT 혈관조영|
CT|컴퓨터단층촬영|조영제 사용 시 알레르기·신기능 확인.
MRI|자기공명영상|금속 확인.
US|초음파|
CXR,X-ray|X선 촬영|
EKG,ECG|심전도|
EEG|뇌파검사|
FAST|외상 초음파|복강·심낭 출혈 확인.
TCD|경두개 도플러|뇌혈류 속도.
ABI|발목상완지수|말초동맥 혈류 평가.
Doppler|도플러|혈류 검사.
echo|심장초음파|
CAG|관상동맥조영술|
EGD|위내시경|
ERCP|내시경적 담췌관조영술|
EST|내시경 유두괄약근절개|
biopsy|조직검사|
## 처치·수술·장치
PCI|경피적 관상동맥중재술|막힌 관상동맥을 풍선·스텐트로 뚫음.
stent|스텐트|혈관·관을 벌려 두는 그물관.
tPA,Alteplase|혈전용해제|뇌졸중·색전의 혈전을 녹임. 출혈이 가장 큰 위험.
EVT|혈관내 혈전제거술|
CABG|관상동맥우회술|
defibrillator,제세동|제세동기|
CPR|심폐소생술|
ACLS|전문심장소생술|
ROSC|자발순환 회복|
intubated,삽관|기관삽관|
ETT|기관내관|깊이(cm)를 매번 확인.
EVD|뇌실외배액관|높이에 따라 배액량이 달라집니다.
CRRT,CVVHDF|지속적 신대체요법|
ECMO|체외막산소공급|
HFNC|고유량 비강 캐뉼라|
CPAP,nCPAP|지속적 양압|
BiPAP,NIV|비침습 환기|
NRB|비재호흡 마스크|고농도 산소.
Venturi|벤투리 마스크|산소 농도를 정확히 조절.
BVM|백밸브마스크|손으로 환기.
HBOT|고압산소치료|
L-tube|비위관|위치 확인 후 사용.
PEG|위루관|
Foley|유치도뇨관|필요 없으면 빨리 제거(감염).
PCN|경피적 신루술|
C-line|중심정맥관|감염·공기색전 주의.
A-line|동맥관|연속 혈압·채혈.
AVF|동정맥루|투석 통로. thrill 확인, 그 팔에 채혈·BP 금지.
thrill|진동|AVF에서 손으로 느끼는 떨림.
bruit|잡음|청진되는 혈류 소리.
JP,Hemovac|배액관|색·양·냄새 기록.
drain|배액|
CBI|지속 방광세척|
TUR,TURP|경요도 절제술|
tourniquet|지혈대|적용 시간 기록.
dressing|드레싱|
suction,흡인기|흡인(석션)|
appendectomy|충수절제술|
cholecystectomy|담낭절제술|
thyroidectomy|갑상샘절제술|
mastectomy|유방절제술|
SLNB,SLN|감시림프절 생검|
TKR|인공슬관절 치환술|
hemiarthroplasty|반인공관절 치환술|
laparotomy|개복술|
Lap,Laparoscopic|복강경|
craniotomy|개두술|
NSVD|자연분만|
C/S|제왕절개|
fusion|유합술|척추뼈를 붙임.
spinal|척추(마취)|
MAC|감시하 마취관리|
prone|복와위(엎드림)|
HOB|침상머리 각도|
Trendelenburg|트렌델렌버그|머리를 낮춘 자세.
C-arm|이동식 투시장비|방사선 방호.
Time Out|타임아웃|절개 직전 환자·부위·수술을 팀이 함께 확인.
count|계수|거즈·기구·바늘 수 확인.
specimen,검체|검체|
## 약
antibiotic,Abx,항생제|항생제|배양 후 투여, 알레르기 확인.
Ceftriaxone,Cefazolin,Cefepime,Cephalosporin|세팔로스포린계 항생제|β-lactam. 페니실린 알레르기 양상을 확인합니다.
Penicillin,Ampicillin,Piperacillin,Sulbactam,Tazobactam|페니실린계·복합제|β-lactam. 아나필락시스 병력 확인.
Azithromycin|아지스로마이신|마크로라이드. QT 연장 주의.
Levofloxacin,Fluoroquinolone|퀴놀론계 항생제|임신·소아 주의, QT·힘줄.
Doxycycline|독시사이클린|임신·소아 금기.
Vancomycin|반코마이신|MRSA·C. difficile(경구). IV는 천천히, 농도·신기능.
Metronidazole|메트로니다졸|혐기균. 음주 금지.
Rifaximin|리팍시민|장내 암모니아 생성균 억제.
Fidaxomicin|피닥소마이신|C. difficile 치료제.
Acyclovir|아시클로버|항바이러스제. 수분 공급.
Aspirin|아스피린|항혈소판. 출혈 확인.
Ticagrelor|티카그렐러|항혈소판(P2Y12).
DAPT|이중항혈소판요법|스텐트 후 임의 중단 금지.
Heparin|헤파린|항응고. aPTT, 혈소판 감시. 길항제 protamine.
Enoxaparin|에녹사파린(저분자량 헤파린)|피하주사, 문지르지 않음.
Apixaban|아픽사반|경구 항응고제(DOAC).
Warfarin|와파린|경구 항응고. INR 감시, 길항 Vit K.
PCC|프로트롬빈 복합농축제|응고인자 긴급 보충.
Protamine|프로타민|heparin 길항제.
TXA,Tranexamic|트라넥삼산|지혈제. 외상은 3시간 이내.
Nitroglycerin,NTG,Nitrate|니트로글리세린|혈관확장. 저혈압·PDE5 억제제 복용 시 금기.
PDE5|PDE5 억제제|발기부전 치료제. 질산염과 병용 금기.
Norepinephrine|노르에피네프린|승압제. MAP 목표로 조절, 유출 주의.
Epinephrine,에피네프린|에피네프린|아나필락시스·심정지 1차.
Dobutamine|도부타민|강심제.
Ephedrine|에페드린|마취 중 저혈압.
Atropine|아트로핀|서맥, 유기인계 중독.
Furosemide|푸로세미드|이뇨제. K·소변량.
Spironolactone|스피로노락톤|K 보존 이뇨제. 고K 주의.
HCTZ,Thiazide|티아지드 이뇨제|K↓, 요산↑.
Losartan,Telmisartan|ARB 혈압약|K↑·신기능.
Amlodipine|암로디핀|CCB 혈압약.
Diltiazem|딜티아젬|심박 조절. EF 낮으면 피함.
Amiodarone|아미오다론|항부정맥.
Digoxin|디곡신|맥박 60 미만이면 보류 확인.
Labetalol,Nicardipine|주사 강압제|
Nimodipine|니모디핀|SAH 혈관연축 예방. 혈압 확인.
beta-blocker|베타차단제|HR·BP 낮춤. 천식 주의.
insulin|인슐린|고위험 약물. 2인 확인, 저혈당 감시.
RI|속효성(레귤러) 인슐린|IV 가능.
glargine|글라진(지속형 인슐린)|
lispro|리스프로(초속효성)|식사와 함께.
Metformin|메트포르민|신부전·조영제 때 보류 검토.
DW|포도당 수액|
NS,NaCl|생리식염수 (3%는 고장식염수)|
LR,Lactated,Ringer|락테이티드 링거|K·젖산 포함.
KCl|염화칼륨|IV push 절대 금지.
MgSO4,MgO,Mg|마그네슘 제제|MgSO4는 DTR·호흡·소변량 감시.
Calcium,gluconate|칼슘글루코네이트|고K에서 심근 보호, 저Ca 교정.
Mannitol|만니톨|ICP 감소 삼투이뇨제.
Morphine,Fentanyl,Hydromorphone,opioid|마약성 진통제|호흡수·진정 감시, 변비.
naloxone|날록손|마약성 진통제 길항.
Ketorolac,Naproxen,ibuprofen,NSAID,NSAIDs|비스테로이드 소염진통제|신장·위·출혈 주의.
Acetaminophen,APAP|아세트아미노펜|과량 시 간독성.
NAC,N-acetylcysteine|N-아세틸시스테인|아세트아미노펜 해독.
Midazolam,Lorazepam,Diazepam,Chlordiazepoxide,Benzodiazepine|벤조디아제핀|진정·항경련. 호흡억제, 길항 flumazenil.
Flumazenil|플루마제닐|벤조디아제핀 길항.
Propofol|프로포폴|진정·마취. 길항제 없음.
Cisatracurium,NMBA|근이완제|반드시 진정·진통과 함께.
Sugammadex|수가마덱스|근이완 회복제.
dantrolene|단트롤렌|악성고열 치료제.
Lidocaine,Bupivacaine|국소마취제|전신독성 주의.
Haloperidol|할로페리돌|항정신병약. QT, 파킨슨병 금기.
Metoclopramide|메토클로프라미드|항구토. 파킨슨병 금기.
Ondansetron|온단세트론|항구토. QT.
Zolpidem|졸피뎀|수면제. 낙상 주의.
Levodopa,carbidopa|레보도파|파킨슨병 약. 시간 엄수.
Lithium|리튬|기분조절제. 농도 0.6~1.2, 탈수 시 독성.
Valproate,Levetiracetam|항경련제|
Steroid,Prednisolone,Methylprednisolone,Betamethasone|스테로이드|혈당↑, 감염. 임의 중단 금지.
Salbutamol,Ipratropium|기관지확장제|흡입. 빈맥·떨림.
surfactant|폐표면활성제|
Caffeine|카페인시트레이트|미숙아 무호흡.
Oxytocin|옥시토신|자궁수축제. 펌프, 수축·FHR 감시.
Methylergonovine|메틸에르고노빈|자궁수축제. 고혈압 금기.
Carboprost|카보프로스트|자궁수축제. 천식 금기.
anti-D|항D 면역글로불린|Rh(-) 산모.
IVIG,immunoglobulin|정맥 면역글로불린|주입 반응 감시.
G-CSF|호중구 생성 촉진제|
Tacrolimus|타크로리무스|면역억제제. trough, 신독성.
Doxorubicin,Vincristine|항암제|혈관 밖으로 새면 조직 손상.
Dexrazoxane,Hyaluronidase|유출 해독제|
Rasburicase,Allopurinol|요산 낮추는 약|
Lactulose|락툴로스|암모니아 배출. 하루 2~3회 묽은 변 목표.
Terlipressin,Octreotide|정맥류 출혈 약|
Thiamine|티아민(B1)|포도당보다 먼저(Wernicke 예방).
Pralidoxime|프랄리독심|유기인계 해독.
Antivenom,항독소|항독소|뱀독 해독. 과민반응 주의.
Tdap|파상풍 백신|
Colchicine|콜히친|통풍. 신기능 주의.
loperamide|지사제|감염성 설사에는 피함.
## 기록·병원 용어
C/C|주호소|환자가 온 가장 큰 이유.
P/H|과거력|
F/H|가족력|
P/E|신체검진|
N/E|신경학적 검사|
S>|주관적 자료|SOAP의 S: 환자가 말한 것.
A>|평가|SOAP의 A: 판단.
P>|계획|SOAP의 P.
SOAP|의사 경과기록 형식|주관·객관·평가·계획.
DAR|초점 간호기록|자료·중재·반응.
SBAR|보고 형식|상황·배경·사정·권고.
HD|입원일차|
POD|수술 후 일차|
Dx|진단|
Tx|치료|
Hx|병력|
R/O|의증(배제 필요)|확진 전, 의심하는 진단.
s/p|~시술/수술 후|
d/t|~때문에|
adm|입원|
f/u|추적 관찰|
NPO|금식|
PRN|필요 시|
STAT|즉시|
ac|식전|
hs|취침 전|
qd|하루 1번|
bid|하루 2번|
tid|하루 3번|
qid|하루 4번|
IV|정맥주사|
IM|근육주사|
SC|피하주사|
PO|경구|
SL|설하|
CIV|지속정맥주입|
bolus|일시 주입|짧은 시간에 한 번에.
loading|부하 용량|
titrate,titration|용량 조절|목표에 맞춰 올리고 내림.
Hold,보류|보류|주지 않고 의사 확인.
NKDA|약물 알레르기 없음|
DNR|심폐소생술 거부|다른 치료·간호는 계속합니다.
Code|응급 코드(심정지 호출)|
Lt|왼쪽|
Rt|오른쪽|
RLQ|우하복부|
RUQ|우상복부|
CP|흉통|
GI|위장관|
GU|비뇨생식기|
GA|재태연령/전신마취|문맥에 따라.
GBS|B군 연쇄구균|분만 중 항생제.
GDM|임신성 당뇨|
SCI|척수손상|
EN|경장영양|
MAR|투약기록지|
PACU|회복실|
OR|수술실|
ER|응급실|
ICU,MICU,SICU,NICU,PICU,CCU,NSICU,CSICU|중환자실|M 내과 S 외과 N 신생아/신경 P 소아 C 심장.
SCD|간헐적 공기압박장치|혈전 예방.
ROM|관절가동범위|
WBAT|견딜 수 있는 만큼 체중부하|
off-loading|압력 제거|상처에 체중이 실리지 않게.
`.split('\n').forEach(l=>{if(!l||l[0]==='#')return;const [k,ko,ex]=l.split('|');const names=k.split(',');names.forEach(n=>GLOSS[n]={main:names[0],ko,ex:ex||''});});

const reE=s=>s.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&');
let gRe,gLow;
function glookup(k){
  if(GLOSS[k])return GLOSS[k];
  if(!gLow){gLow={};Object.keys(GLOSS).forEach(x=>gLow[x.toLowerCase()]=GLOSS[x]);}
  const d=gLow[k.toLowerCase()];if(d)return d;
  const a=ABBR[k]||TERMS[k.toLowerCase()];return a?{main:k,ko:a,ex:''}:null;
}
/* 본문 속 용어에 밑줄 */
tx=function(s){
  const h=esc(s);if(!view.abbr)return h;
  if(!gRe){
    const all=[...new Set([...Object.keys(GLOSS),...Object.keys(ABBR),...Object.keys(TERMS)])].sort((a,b)=>b.length-a.length);
    const en=all.filter(k=>!/[가-힣]/.test(k)).map(k=>reE(esc(k))),ko=all.filter(k=>/[가-힣]/.test(k)).map(reE);
    gRe=new RegExp('(&[a-z#0-9]+;)|(^|[^A-Za-z])('+en.join('|')+')(?![A-Za-z])|('+ko.join('|')+')','gi');
  }
  return h.replace(gRe,(m,ent,p,k,kor)=>{
    if(ent)return m;const w=k||kor;
    /* 한두 글자 약어(K, P, Na 등)는 대소문자가 같을 때만 */
    if(k&&w.length<=2&&!(GLOSS[w]||ABBR[w]))return m;
    return glookup(w)?`${p||''}<span class="abbr" data-ab="${w}">${w}</span>`:m;});
};

/* ── 설명 팝업 + 단어장 저장 ── */
const words=()=>store.get('emrsim-words',{});
const saveWords=w=>store.set('emrsim-words',w);
function closeTerm(){const p=$('pop');if(p)p.remove();}
function showTerm(k){
  const d=glookup(k);if(!d)return toast(k+': 설명이 없습니다. 내 단어장에서 직접 추가할 수 있어요.');
  closeTerm();const w=words(),id=d.main,has=!!w[id];
  const p=document.createElement('div');p.id='pop';
  p.innerHTML=`<div class="sheet" role="dialog" aria-label="용어 설명"><div class="row" style="margin:0;justify-content:space-between"><h3 style="margin:0">${esc(k)}</h3><button type="button" id="pclose">닫기</button></div><p class="q" style="margin:8px 0 4px">${esc(d.ko)}</p>${d.ex?`<p style="margin:0">${esc(d.ex)}</p>`:''}<div class="row"><button type="button" class="pri" id="pstar">${has?'★ 단어장에서 빼기':'☆ 외울 단어로 담기'}</button></div>${has?`<input id="pmemo" placeholder="나만의 메모 (자동 저장)" value="${esc(w[id].memo||'')}">`:''}</div>`;
  document.body.appendChild(p);
  p.onclick=e=>{if(e.target===p)closeTerm();};
  $('pclose').onclick=closeTerm;
  $('pstar').onclick=()=>{const x=words();if(x[id]){delete x[id];toast('단어장에서 뺐습니다.');}else{x[id]={ko:d.ko,ex:d.ex,memo:'',known:false,at:Date.now()};toast('단어장에 담았습니다.');}saveWords(x);showTerm(k);if(S_.mode==='words')wordsView();};
  if($('pmemo'))$('pmemo').oninput=e=>{const x=words();x[id].memo=e.target.value;saveWords(x);};
}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-ab]');if(a&&['real','words','case'].includes(S_.mode)){e.stopPropagation();e.preventDefault();showTerm(a.dataset.ab);}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeTerm();});
