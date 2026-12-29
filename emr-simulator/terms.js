/* 교재 13개 단원 순서. t: 'term=뜻|…'  e: 어근·접두·접미사  chart: 차트 본문 */
const CHAPTERS=[
{n:1,name:'의학용어 소개',
t:'diagnosis=진단|prognosis=예후|symptom=증상|sign=징후|acute=급성의|chronic=만성의|etiology=원인(병인)|gastritis=위염|gastrectomy=위절제술|arthralgia=관절통|hepatomegaly=간비대|cardiologist=심장전문의|biopsy=생검|endoscopy=내시경검사|syndrome=증후군|benign=양성의|malignant=악성의|idiopathic=원인불명의',
e:'-itis=염증|-ectomy=절제|-algia=통증|-megaly=비대|-logy=학문|-scopy=내부를 보는 검사|-oma=종양|-osis=비정상 상태|hyper-=과다·위|hypo-=저하·아래|tachy-=빠른|brady-=느린|dys-=곤란·이상|a-/an-=없음',
who:['M',45,'가정의학과'],dx:'Chronic gastritis, R/O gastric ulcer',
note:`C/C: epigastric pain, arthralgia
PI: 3개월 전부터 symptom 지속. 최근 acute하게 악화. 기존 chronic gastritis 있음.
P/E: hepatomegaly (-). 복부에 특이 sign 없음.
Plan: endoscopy 및 biopsy 시행하여 benign / malignant 감별. etiology 확인 후 diagnosis 확정. prognosis 설명 예정.`,
q:['내시경 검사에서 조직을 떼어 확인하려는 가장 큰 목적은?','병변이 양성인지 악성인지 감별','위를 절제하기 위해','관절통의 원인을 보기 위해','간 크기를 재기 위해']},
{n:2,name:'몸의 구조',
t:'anterior=앞쪽의|posterior=뒤쪽의|superior=위쪽의|inferior=아래쪽의|medial=안쪽의(정중선 가까이)|lateral=가쪽의|proximal=몸쪽의|distal=먼쪽의|supine=바로 누운 자세|prone=엎드린 자세|RUQ=우상복부|LUQ=좌상복부|RLQ=우하복부|LLQ=좌하복부|epigastric=상복부(명치)의|bilateral=양쪽의|unilateral=한쪽의|abdominal=배의|thoracic=가슴의|cervical=목의|lumbar=허리의',
e:'cyt/o=세포|hist/o=조직|anter/o=앞|poster/o=뒤|dist/o=먼쪽|proxim/o=몸쪽|later/o=가쪽|medi/o=가운데|abdomin/o=배|thorac/o=가슴|cervic/o=목|lumb/o=허리|infra-=아래|trans-=가로질러',
who:['F',52,'응급의학과'],dx:'Multiple contusion after fall',
note:`C/C: 낙상 후 lumbar pain, RUQ tenderness
P/E: supine position에서 진찰. Lt forearm distal 1/3에 swelling, proximal 부위는 정상.
RUQ tenderness (+), LUQ / RLQ / LLQ (-). bilateral breath sound clear.
thoracic cage anterior 압통 (-), posterior 압통 (+). cervical 통증 없음.
Lt knee lateral 찰과상, medial 정상.`,
q:['압통이 있는 복부 사분면은?','우상복부','좌상복부','우하복부','좌하복부']},
{n:3,name:'피부계통',
t:'erythema=홍반|pruritus=가려움|urticaria=두드러기|ecchymosis=반상출혈|petechia=점상출혈|cellulitis=연조직염|dermatitis=피부염|alopecia=탈모|cyanosis=청색증|jaundice=황달|pallor=창백|diaphoresis=발한|vesicle=소수포|pustule=농포|macule=반점|papule=구진|ulcer=궤양|debridement=변연절제술|laceration=열상|abrasion=찰과상|eschar=가피(괴사딱지)',
e:'dermat/o=피부|derm/o=피부|cutane/o=피부|adip/o=지방|lip/o=지방|hidr/o=땀|trich/o=털|onych/o=손발톱|melan/o=검은색|xer/o=건조|myc/o=곰팡이|-derma=피부|sub-=아래|epi-=위',
who:['M',68,'피부과'],dx:'Cellulitis, Rt lower leg',
note:`C/C: Rt lower leg erythema, heating, pruritus
P/E: 경계 불분명한 erythema, 중앙부 vesicle 및 pustule. 발뒤꿈치에 ulcer와 eschar.
전신 urticaria (-), jaundice (-), cyanosis (-). 팔에 오래된 ecchymosis.
Plan: eschar에 대해 debridement 고려. dermatitis 감별.`,
q:['괴사딱지(eschar)에 대해 계획한 처치는?','변연절제술','피부이식술','봉합술','냉동치료']},
{n:4,name:'호흡계통',
t:'dyspnea=호흡곤란|orthopnea=기좌호흡|tachypnea=빠른호흡|apnea=무호흡|hemoptysis=객혈|sputum=객담|rhinorrhea=콧물|epistaxis=코피|wheezing=천명음|crackle=수포음|stridor=협착음|hypoxemia=저산소혈증|hypercapnia=고탄산혈증|pneumonia=폐렴|atelectasis=무기폐|pneumothorax=기흉|pleural effusion=흉막삼출|bronchitis=기관지염|emphysema=폐기종|asthma=천식|thoracentesis=흉강천자|tracheostomy=기관절개술|intubation=삽관',
e:'rhin/o=코|nas/o=코|laryng/o=후두|trache/o=기관|bronch/o=기관지|pneum/o=폐·공기|pulmon/o=폐|pleur/o=가슴막|-pnea=호흡|-ptysis=뱉기|-centesis=천자|-stomy=개구술|-capnia=이산화탄소|-ectasis=확장',
who:['M',73,'호흡기내과'],dx:'COPD (emphysema) with pneumonia, R/O pleural effusion',
note:`C/C: dyspnea, orthopnea, sputum
PI: 2일 전 rhinorrhea 시작, 금일 blood-tinged sputum(hemoptysis) 1회.
P/E: tachypnea (RR 28). both lung wheezing, RLL crackle. stridor (-).
ABGA: hypoxemia, hypercapnia.
CXR: RLL pneumonia, Rt pleural effusion, atelectasis. pneumothorax (-).
Plan: effusion 증가 시 thoracentesis. 악화 시 intubation 고려.`,
q:['흉막삼출이 늘어나면 계획한 시술은?','흉강천자','기관절개술','기관지내시경','흉관 제거']},
{n:5,name:'심장혈관계통',
t:'angina=협심증|myocardial infarction=심근경색|ischemia=허혈|arrhythmia=부정맥|tachycardia=빠른맥|bradycardia=느린맥|palpitation=두근거림|hypertension=고혈압|hypotension=저혈압|syncope=실신|edema=부종|cardiomegaly=심장비대|atherosclerosis=죽상경화증|thrombus=혈전|embolism=색전증|aneurysm=동맥류|fibrillation=세동|murmur=심잡음|catheterization=도관삽입술|angioplasty=혈관성형술|echocardiography=심장초음파|defibrillation=제세동',
e:'cardi/o=심장|angi/o=혈관|vas/o=혈관|arteri/o=동맥|ven/o=정맥|phleb/o=정맥|ather/o=죽종|thromb/o=혈전|-emia=혈액 상태|-sclerosis=경화|-plasty=성형|-stenosis=협착|peri-=주위|endo-=안쪽',
who:['M',61,'순환기내과'],dx:'Unstable angina, R/O myocardial infarction, HTN',
note:`C/C: chest pain, palpitation, syncope 1회
PMH: hypertension, atherosclerosis
V/S: BP 92/60 (hypotension), HR 122 (tachycardia)
P/E: murmur (-), 양하지 edema (+), JVD (+)
EKG: ST depression, 간헐적 arrhythmia. CXR: cardiomegaly.
Plan: echocardiography, cardiac catheterization. thrombus 확인 시 angioplasty. VF 발생 시 defibrillation.`,
q:['혈전으로 좁아진 관상동맥이 확인되면 계획한 시술은?','혈관성형술','제세동','심장이식','판막치환술']},
{n:6,name:'혈액, 림프 및 면역계통',
t:'anemia=빈혈|leukocytosis=백혈구증가증|leukopenia=백혈구감소증|thrombocytopenia=혈소판감소증|pancytopenia=범혈구감소증|neutropenia=호중구감소증|hemorrhage=출혈|hematoma=혈종|coagulation=응고|hemolysis=용혈|transfusion=수혈|sepsis=패혈증|lymphadenopathy=림프절병증|splenomegaly=비장비대|allergy=알레르기|anaphylaxis=아나필락시스|immunodeficiency=면역결핍|leukemia=백혈병|lymphoma=림프종',
e:'hem/o=혈액|hemat/o=혈액|erythr/o=적|leuk/o=백|thromb/o=혈전·응고|lymph/o=림프|lymphaden/o=림프절|splen/o=비장|immun/o=면역|-penia=부족|-cytosis=세포 증가|-poiesis=생성|-lysis=파괴|-phylaxis=방어',
who:['F',39,'혈액종양내과'],dx:'R/O Leukemia, pancytopenia',
note:`C/C: 피로, 잇몸 hemorrhage, fever
Lab: anemia (Hb 7.2), leukopenia (WBC 1,200), neutropenia, thrombocytopenia (PLT 18,000) → pancytopenia
P/E: cervical lymphadenopathy, splenomegaly, 팔에 hematoma. allergy 없음.
Plan: bone marrow biopsy로 leukemia / lymphoma 감별. PRBC transfusion. sepsis 주의하며 역격리. coagulation test f/u.`,
q:['이 환자에게 역격리(보호격리)를 하는 가장 큰 이유는?','호중구감소증으로 감염에 취약해서','빈혈이 전염되어서','비장비대가 전파되어서','혈종 때문에']},
{n:7,name:'소화계통',
t:'anorexia=식욕부진|nausea=오심|emesis=구토|hematemesis=토혈|melena=흑색변|hematochezia=혈변|diarrhea=설사|constipation=변비|dysphagia=연하곤란|dyspepsia=소화불량|ascites=복수|jaundice=황달|cirrhosis=간경변|hepatitis=간염|cholecystitis=담낭염|cholelithiasis=담석증|pancreatitis=췌장염|appendicitis=충수염|peritonitis=복막염|ileus=장폐색|colonoscopy=대장내시경|cholecystectomy=담낭절제술|colostomy=결장루술',
e:'or/o=입|gloss/o=혀|esophag/o=식도|gastr/o=위|enter/o=소장|col/o=결장|proct/o=직장·항문|hepat/o=간|chol/e=담즙|cholecyst/o=담낭|pancreat/o=췌장|-phagia=먹기·삼킴|-pepsia=소화|-lith=결석|-emesis=구토',
who:['F',48,'소화기내과'],dx:'Acute cholecystitis with cholelithiasis',
note:`C/C: RUQ pain, nausea, emesis 3회
PI: 기름진 식사 후 발생. anorexia, dyspepsia. hematemesis (-), melena (-), hematochezia (-), diarrhea (-).
P/E: jaundice (+), ascites (-), Murphy sign (+). peritonitis sign (-).
US: GB wall thickening, cholelithiasis.
Plan: NPO, antibiotics 후 laparoscopic cholecystectomy. hepatitis, pancreatitis 감별.`,
q:['예정된 수술은?','담낭절제술','충수절제술','결장루술','위절제술']},
{n:8,name:'비뇨계통',
t:'dysuria=배뇨통|hematuria=혈뇨|pyuria=농뇨|proteinuria=단백뇨|oliguria=핍뇨|anuria=무뇨|polyuria=다뇨|nocturia=야간뇨|frequency=빈뇨|urgency=요절박|incontinence=요실금|retention=요정체|cystitis=방광염|pyelonephritis=신우신염|nephrolithiasis=신장결석|hydronephrosis=수신증|hemodialysis=혈액투석|catheterization=도뇨|cystoscopy=방광경검사|lithotripsy=쇄석술',
e:'nephr/o=신장|ren/o=신장|pyel/o=신우|ureter/o=요관|cyst/o=방광|vesic/o=방광|urethr/o=요도|ur/o=소변|lith/o=결석|py/o=고름|-uria=소변 상태|-tripsy=분쇄|olig/o=적은|noct/o=밤',
who:['F',57,'비뇨의학과'],dx:'Acute pyelonephritis, Lt ureter stone',
note:`C/C: Lt flank pain, dysuria, fever
PI: frequency, urgency, nocturia 있음. 금일 hematuria, oliguria.
U/A: pyuria, proteinuria.
CT: Lt nephrolithiasis / ureter stone with hydronephrosis.
Plan: antibiotics, hydration. retention 시 catheterization. 결석은 lithotripsy 예정. cystitis 동반 확인.`,
q:['결석에 대해 계획한 치료는?','쇄석술','혈액투석','방광절제술','신장이식']},
{n:9,name:'생식계통',
t:'menorrhagia=월경과다|dysmenorrhea=월경통|amenorrhea=무월경|leiomyoma=평활근종|endometriosis=자궁내막증|hysterectomy=자궁절제술|oophorectomy=난소절제술|salpingectomy=난관절제술|mastectomy=유방절제술|mammography=유방촬영술|ectopic pregnancy=자궁외임신|preeclampsia=자간전증|gravida=임신 횟수|para=분만 횟수|lochia=오로|episiotomy=회음절개술|benign prostatic hyperplasia=양성전립선비대증|prostatectomy=전립선절제술|orchitis=고환염|vasectomy=정관절제술',
e:'gynec/o=여성|hyster/o=자궁|metr/o=자궁|salping/o=난관|oophor/o=난소|colp/o=질|mamm/o=유방|mast/o=유방|orchi/o=고환|prostat/o=전립선|men/o=월경|-rrhea=흐름|-rrhagia=과다출혈|-para=분만',
who:['F',43,'산부인과'],dx:'Uterine leiomyoma, R/O endometriosis',
note:`C/C: menorrhagia, dysmenorrhea
OB Hx: gravida 3, para 2. ectopic pregnancy로 Lt salpingectomy 과거력.
PI: amenorrhea 없음. 어지럼 동반.
US: multiple leiomyoma, Rt ovary endometriosis 의심.
Plan: abdominal hysterectomy 예정, oophorectomy는 수술 소견에 따라. mammography 정기검진 권고.`,
q:['과거에 시행한 수술은?','왼쪽 난관절제술','자궁절제술','오른쪽 난소절제술','유방절제술']},
{n:10,name:'내분비계통',
t:'hyperglycemia=고혈당|hypoglycemia=저혈당|polydipsia=다음|polyphagia=다식|polyuria=다뇨|ketoacidosis=케톤산증|hyperthyroidism=갑상샘기능항진증|hypothyroidism=갑상샘기능저하증|goiter=갑상샘종|exophthalmos=안구돌출|thyroidectomy=갑상샘절제술|hypocalcemia=저칼슘혈증|tetany=테타니|hyperkalemia=고칼륨혈증|hyponatremia=저나트륨혈증|acromegaly=말단비대증|diabetes insipidus=요붕증|insulin=인슐린|adrenalectomy=부신절제술',
e:'aden/o=샘|thyr/o=갑상샘|thyroid/o=갑상샘|parathyroid/o=부갑상샘|adren/o=부신|pancreat/o=췌장|gluc/o=당|glyc/o=당|calc/o=칼슘|kal/i=칼륨|natr/o=나트륨|-crine=분비하다|-dipsia=갈증|-phagia=먹기',
who:['F',34,'내분비내과'],dx:'Graves disease (hyperthyroidism), R/O DM',
note:`C/C: 체중감소, palpitation
PI: polyphagia인데 체중 감소. polydipsia, polyuria 동반.
P/E: goiter, exophthalmos, tremor.
Lab: TSH 저하, FT4 상승. FBS 186 (hyperglycemia). hypocalcemia (-), hyperkalemia (-).
Plan: antithyroid drug, 반응 없으면 thyroidectomy. 수술 시 tetany 관찰. ketoacidosis sign 교육.`,
q:['갑상샘 수술 후 tetany를 관찰하는 이유는?','부갑상샘 손상에 의한 저칼슘혈증 확인','고혈당 확인','안구돌출 확인','갑상샘종 재발 확인']},
{n:11,name:'신경계통',
t:'cephalalgia=두통|vertigo=현훈|syncope=실신|seizure=발작|paresthesia=감각이상|hemiplegia=편마비|paraplegia=하반신마비|quadriplegia=사지마비|hemiparesis=편측 부전마비|aphasia=실어증|dysarthria=구음장애|ataxia=운동실조|stupor=혼미|coma=혼수|delirium=섬망|dementia=치매|meningitis=수막염|encephalitis=뇌염|neuropathy=신경병증|cerebral infarction=뇌경색|hydrocephalus=수두증|craniotomy=개두술|lumbar puncture=요추천자',
e:'neur/o=신경|encephal/o=뇌|cerebr/o=대뇌|crani/o=머리뼈|mening/o=수막|myel/o=척수·골수|-plegia=마비|-paresis=부전마비|-phasia=말|-esthesia=감각|-taxia=협동운동|hemi-=반|para-=양옆·하반신|quadri-=넷',
who:['M',75,'신경과'],dx:'Acute cerebral infarction (Rt MCA)',
note:`C/C: Lt hemiparesis, dysarthria
PI: 금일 아침 cephalalgia, vertigo 후 발생. seizure (-), syncope (-).
N/E: mental drowsy (stupor, coma 아님). aphasia (-). Lt side paresthesia, ataxia.
MRI: Rt MCA infarction, hydrocephalus (-).
Plan: neuro check. fever 시 meningitis 감별 위해 lumbar puncture. 뇌부종 악화 시 craniotomy.`,
q:['이 환자의 마비 양상은?','왼쪽 편측 부전마비','오른쪽 편마비','하반신마비','사지마비']},
{n:12,name:'근육뼈대계통',
t:'fracture=골절|dislocation=탈구|sprain=염좌|strain=근육 긴장손상|arthritis=관절염|osteoarthritis=골관절염|osteoporosis=골다공증|arthralgia=관절통|myalgia=근육통|atrophy=위축|contracture=구축|scoliosis=척추측만증|kyphosis=척추후만증|lordosis=척추전만증|herniated disc=추간판탈출증|arthroplasty=관절성형술|arthroscopy=관절경검사|laminectomy=후궁절제술|amputation=절단술|crepitus=마찰음|reduction=정복',
e:'oste/o=뼈|arthr/o=관절|chondr/o=연골|my/o=근육|muscul/o=근육|ten/o=힘줄|tendin/o=힘줄|spondyl/o=척추|vertebr/o=척추뼈|cost/o=갈비뼈|-porosis=구멍이 많음|-desis=고정|-malacia=연화|-trophy=영양·발육',
who:['F',78,'정형외과'],dx:'Rt femur neck fracture, osteoporosis',
note:`C/C: 낙상 후 Rt hip pain, 보행 불가
PMH: osteoporosis, osteoarthritis, scoliosis, herniated disc(L4-5)로 laminectomy.
P/E: Rt leg 단축 및 외회전, crepitus (+). dislocation (-). thigh atrophy (+). 손 관절 arthralgia, myalgia.
X-ray: Rt femur neck fracture.
Plan: hip arthroplasty. 수술 후 contracture 예방 위해 ROM exercise.`,
q:['골절 치료를 위해 계획한 수술은?','고관절 성형(치환)술','후궁절제술','절단술','관절경 검사만 시행']},
{n:13,name:'감각계통: 눈과 귀',
t:'glaucoma=녹내장|cataract=백내장|conjunctivitis=결막염|diplopia=복시|photophobia=눈부심|myopia=근시|hyperopia=원시|presbyopia=노안|astigmatism=난시|retinal detachment=망막박리|otalgia=귀통증|otorrhea=이루|tinnitus=이명|vertigo=현훈|otitis media=중이염|presbycusis=노인성 난청|tympanoplasty=고막성형술|myringotomy=고막절개술|audiometry=청력검사|tonometry=안압측정|phacoemulsification=수정체유화술',
e:'ophthalm/o=눈|ocul/o=눈|blephar/o=눈꺼풀|corne/o=각막|kerat/o=각막|retin/o=망막|phac/o=수정체|ot/o=귀|aur/o=귀|tympan/o=고막|myring/o=고막|-opia=시각 상태|-cusis=청력|presby/o=노화',
who:['M',70,'안과·이비인후과'],dx:'Cataract (OS), Glaucoma (OU), Chronic otitis media',
note:`C/C: 시야 흐림, otorrhea, tinnitus
Eye: diplopia (-), photophobia (+). myopia, astigmatism, presbyopia 있음. conjunctivitis (-).
tonometry: IOP OD 24 / OS 27. retinal detachment (-).
Ear: otalgia, vertigo. audiometry에서 presbycusis 동반.
Plan: cataract는 phacoemulsification. otitis media는 호전 없으면 tympanoplasty.`,
q:['백내장에 대해 계획한 수술은?','수정체유화술','고막성형술','녹내장 여과수술','망막 유착술']}
].map(c=>({...c,t:c.t.split('|').map(x=>x.split('=')),e:c.e.split('|').map(x=>x.split('='))}));
/* 기본 30케이스의 단원 분류 */
const CASE_CH={'ami-01':5,'copd-02':4,'hep-03':6,'kcl-04':7,'dka-05':10,'gib-06':7,'cva-07':11,'ckd-08':8,'ob-09':9,'apx-10':7,'sah-11':11,'chf-12':5,'sepsis-13':8,'fx-14':12,'eye-15':13,'endo-16':10,'tb-17':4,'dnr-18':11,'anaph-19':6,'tkr-20':12,'derm-21':3,'ob-22':9,'thy-23':10,'gb-24':7,'ent-25':13,'ped-26':4,'psy-27':11,'pacu-28':4,'err-29':10,'uro-30':8};
const WARD_CH={w1:4,w2:5,w3:7,w4:10,w5:11,w6:6,w7:12,w8:9};
