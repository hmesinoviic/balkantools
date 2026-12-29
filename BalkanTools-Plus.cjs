// BalkanTools • node BalkanTools-Plus.cjs --hr
const fresh={
  "src/lib/extraMath.ts": "export function vat(amount:number,rate:number,included:boolean){\n if(!Number.isFinite(amount+rate)||amount<0||amount>1e9||rate<0||rate>100)return null;\n const cents=Math.round(amount*100);\n const base=included?Math.round(cents*100/(100+rate)):cents;\n const total=included?cents:cents+Math.round(cents*rate/100);\n return [base/100,(total-base)/100,total/100];\n}\nexport function shift(start:string,end:string,pause:number){\n const minutes=(s:string)=>/^([01]\\d|2[0-3]):[0-5]\\d$/.test(s)?+s.slice(0,2)*60+(+s.slice(3)):NaN;\n const span=(minutes(end)-minutes(start)+1440)%1440;\n return span>0&&Number.isInteger(pause)&&pause>=0&&pause<span?span-pause:null;\n}\nexport function leave(start:string,end:string,skip:string,saturday:boolean){\n const day=(s:string)=>{\n  if(!/^[1-9]\\d{3}-\\d\\d-\\d\\d$/.test(s))return NaN;\n  const n=Date.parse(s+'T00:00:00Z');\n  return Number.isFinite(n)&&new Date(n).toISOString().startsWith(s)?n/86400000:NaN;\n };\n const a=day(start),b=day(end),omit=new Set(skip.split(/[,;\\s]+/).filter(Boolean).map(day));\n if(!Number.isFinite(a+b)||b<a||b-a>=3660||omit.has(NaN))return null;\n let work=0;\n for(let i=a;i<=b;i++){\n  const d=new Date(i*86400000).getUTCDay();\n  if(d!==0&&(saturday||d!==6)&&!omit.has(i))work++;\n }\n return [work,b-a+1,b-a+1-work];\n}\nexport function bmi(kg:number,cm:number){\n return kg>=1&&kg<=1000&&cm>=30&&cm<=300?kg/((cm/100)**2):null;\n}\n",
  "src/components/ExtraTools.tsx": "\"use client\";\nimport {useState} from \"react\";\nimport {usePrefs} from \"./Providers\";\nimport {vat,shift,leave,bmi} from \"@/lib/extraMath\";\nconst defaults:Record<string,string[]>={\n \"kalkulator-pdv\":[\"100\",\"17\",\"KM\",\"0\"],\n \"kalkulator-radnih-sati\":[\"08:00\",\"16:30\",\"30\",\"10\",\"KM\"],\n \"kalkulator-godisnjeg-odmora\":[\"2027-01-04\",\"2027-01-10\",\"\",\"0\"],\n \"bmi-kalkulator\":[\"75\",\"180\"]\n};\nexport function ExtraTools({slug}:{slug:string}){\n const {tr:t,lang}=usePrefs();\n const [x,set]=useState(defaults[slug]);\n const update=(i:number,v:string)=>set(old=>old.map((s,j)=>i===j?v:s));\n const num=(i:number)=>/^\\d+(?:[.,]\\d{1,2})?$/.test(x[i].trim())?Number(x[i].replace(\",\",\".\")):NaN;\n const fmt=(n:number,d=2)=>n.toLocaleString(lang===\"en\"?\"en-GB\":\"hr-HR\",{minimumFractionDigits:d,maximumFractionDigits:d});\n const input=(i:number,label:string,type=\"decimal\")=><label className=\"field\"><span>{label}</span><input type={type===\"decimal\"?\"text\":type} inputMode={type===\"decimal\"?\"decimal\":undefined} value={x[i]} onChange={e=>update(i,e.target.value)}/></label>;\n const currency=(i:number)=><label className=\"field\"><span>{t(\"Valuta\",\"Currency\")}</span><select value={x[i]} onChange={e=>update(i,e.target.value)}>{[\"KM\",\"EUR\",\"RSD\",\"USD\",\"CHF\"].map(c=><option key={c}>{c}</option>)}</select></label>;\n const check=(i:number,label:string)=><label className=\"check\"><input type=\"checkbox\" checked={x[i]===\"1\"} onChange={e=>update(i,e.target.checked?\"1\":\"0\")}/>{label}</label>;\n let fields,rows:string[][]=[],hint=\"\";\n if(slug===\"kalkulator-pdv\"){\n const inc=x[3]===\"1\", r=vat(num(0),num(1),inc);\n fields=<><div className=\"form-grid\">{input(0,inc?t(\"Cijena s PDV-om\",\"Gross price\"):t(\"Cijena bez PDV-a\",\"Net price\"))}{input(1,t(\"Stopa PDV-a (%)\",\"VAT rate (%)\"))}{currency(2)}</div>{check(3,t(\"PDV je već uključen u cijenu\",\"Price includes VAT\"))}</>;\n if(r){const values=r.map(n=>fmt(n)+\" \"+x[2]);rows=[[inc?t(\"Bez PDV-a\",\"Net\"):t(\"S PDV-om\",\"Gross\"),values[inc?0:2]],[\"PDV / VAT\",values[1]],[inc?t(\"S PDV-om\",\"Gross\"):t(\"Bez PDV-a\",\"Net\"),values[inc?2:0]]];}\n hint=t(\"Unesi iznos od 0 do milijarde i stopu od 0 do 100, do dvije decimale.\",\"Enter 0–1 billion and a rate of 0–100 with up to two decimal places.\");\n }else if(slug===\"kalkulator-radnih-sati\"){\n const m=shift(x[0],x[1],num(2)),pay=num(3);\n fields=<div className=\"form-grid\">{input(0,t(\"Početak\",\"Start\"),\"time\")}{input(1,t(\"Kraj\",\"End\"),\"time\")}{input(2,t(\"Neplaćena pauza (min)\",\"Unpaid break (min)\"))}{input(3,t(\"Satnica\",\"Hourly rate\"))}{currency(4)}</div>;\n if(m!==null&&pay>=0&&pay<=1e6)rows=[[t(\"Radno vrijeme\",\"Time worked\"),Math.floor(m/60)+\" h \"+m%60+\" min\"],[t(\"Sati decimalno\",\"Decimal hours\"),fmt(m/60)],[t(\"Iznos po satnici\",\"Base earnings\"),fmt(m*pay/60)+\" \"+x[4]]];\n hint=t(\"Provjeri vrijeme i satnicu. Pauza mora biti kraća od smjene i u cijelim minutama.\",\"Check times and rate. Use whole minutes for a break shorter than your shift.\");\n }else if(slug===\"kalkulator-godisnjeg-odmora\"){\n const r=leave(x[0],x[1],x[2],x[3]===\"1\");\n fields=<><div className=\"form-grid\">{input(0,t(\"Prvi dan\",\"First day\"),\"date\")}{input(1,t(\"Zadnji dan\",\"Last day\"),\"date\")}</div><div style={{marginTop:16}}>{input(2,t(\"Dodatni neradni dani, npr. 2027-01-06, 2027-01-07\",\"Extra days off, e.g. 2027-01-06, 2027-01-07\"),\"text\")}</div>{check(3,t(\"Radim subotom\",\"I work Saturdays\"))}</>;\n if(r)rows=[[t(\"Dani odmora za korištenje\",\"Leave days needed\"),String(r[0])],[t(\"Kalendarski dani\",\"Calendar days\"),String(r[1])],[t(\"Neradni dani\",\"Days off\"),String(r[2])]];\n hint=t(\"Provjeri redoslijed datuma i format YYYY-MM-DD. Najviše 3660 dana.\",\"Check dates and YYYY-MM-DD format. Maximum 3660 days.\");\n }else{\n const n=bmi(num(0),num(1));\n fields=<div className=\"form-grid\">{input(0,t(\"Masa (kg)\",\"Weight (kg)\"))}{input(1,t(\"Visina (cm)\",\"Height (cm)\"))}</div>;\n if(n!==null)rows=[[\"BMI\",fmt(n,1)+\" kg/m²\"]];\n hint=t(\"Provjeri masu (1–1000 kg) i visinu (30–300 cm).\",\"Check weight (1–1000 kg) and height (30–300 cm).\");\n }\n return <>{fields}<div aria-live=\"polite\">{rows.length?<div className=\"results\"><div className=\"result-main\"><span>{rows[0][0]}</span><strong>{rows[0][1]}</strong></div>{rows.length>1&&<div className=\"result-grid\">{rows.slice(1).map(([k,v])=><div key={k}><span>{k}</span><strong style={{overflowWrap:\"anywhere\"}}>{v}</strong></div>)}</div>}</div>:<p className=\"error\">{hint}</p>}</div><button style={{marginTop:18}} className=\"secondary\" onClick={()=>set(defaults[slug])}>{t(\"Vrati početne vrijednosti\",\"Reset\")}</button></>;\n}\n\nimport {guides} from \"@/lib/guides\";\nexport function Guide({slug}:{slug:string}){\n const {lang,tr}=usePrefs();\n const i=lang===\"en\"?1:0;\n if(!guides[slug])return null;\n return <article className=\"help\" style={{marginTop:24}}>{guides[slug].map((p,j)=><section key={p[0]} style={{marginTop:j?22:0}}><h2>{p[i]}</h2><p>{p[2+i]}</p></section>)}\n {slug===\"bmi-kalkulator\"&&<a style={{textDecoration:\"underline\"}} href=\"https://www.cdc.gov/bmi/adult-calculator/\">{tr(\"Izvor i dodatne informacije\",\"Source and further reading\")} · CDC</a>}</article>\n}\n",
  "src/components/AnalyticsChoice.tsx": "\"use client\";\nimport {useEffect,useState,type ReactNode} from \"react\";\nimport {usePrefs} from \"./Providers\";\nexport default function AnalyticsChoice({children}:{children:ReactNode}){\n const {tr:t}=usePrefs();\n const [choice,setChoice]=useState(\"loading\");\n const [edit,setEdit]=useState(false);\n useEffect(()=>{try{setChoice(localStorage.getItem(\"bt-stats-v1\")||\"\")}catch{setChoice(\"\")}},[]);\n function save(v:string){\n  try{localStorage.setItem(\"bt-stats-v1\",v)}catch{}\n  if(choice===\"yes\"&&v===\"no\"){location.reload();return}\n  setChoice(v);setEdit(false);\n }\n return <div className=\"wrap\" style={{paddingBlock:16}}>\n {choice===\"yes\"&&children}\n {choice!==\"loading\"&&(edit||!choice?<section className=\"help\" aria-label={t(\"Analitika\",\"Analytics\")}>\n <h2>{t(\"Dopusti mjerenje posjeta?\",\"Allow visit measurement?\")}</h2>\n <p>{t(\"Google Analytics i MetricFlow pomažu nam razumjeti koje alate ljudi koriste. Izbor možeš promijeniti u podnožju. Postavke oglasa su odvojene.\",\"Google Analytics and MetricFlow help us understand which tools people use. Change your choice in the footer. Ad settings are separate.\")} <a href=\"/privatnost/\" style={{textDecoration:\"underline\"}}>{t(\"Privatnost\",\"Privacy\")}</a></p>\n <div style={{display:\"flex\",gap:12,flexWrap:\"wrap\",marginTop:12}}><button className=\"secondary\" onClick={()=>save(\"no\")}>{t(\"Odbij\",\"Decline\")}</button><button className=\"secondary\" onClick={()=>save(\"yes\")}>{t(\"Dopusti\",\"Allow\")}</button></div>\n </section>:<button className=\"secondary\" onClick={()=>setEdit(true)}>{t(\"Postavke analitike\",\"Analytics settings\")}</button>)}\n </div>\n}\n",
  "tests/extra.test.ts": "import {test} from \"node:test\";\nimport assert from \"node:assert/strict\";\nimport {vat,shift,leave,bmi} from \"../src/lib/extraMath.ts\";\ntest(\"VAT round trip\",()=>{for(const [v,b] of [[100,false],[117,true]] as const)assert.deepEqual(vat(v,17,b),[100,17,117])});\ntest(\"VAT cents\",()=>assert.deepEqual(vat(0.05,10,false),[0.05,0.01,0.06]));\ntest(\"invalid VAT\",()=>assert.equal(vat(-1,17,true),null));\ntest(\"midnight\",()=>assert.equal(shift(\"22:00\",\"06:00\",30),450));\ntest(\"invalid shift\",()=>{assert.equal(shift(\"08:00\",\"08:00\",0),null);assert.equal(shift(\"08:00\",\"09:00\",60),null)});\ntest(\"holiday on weekend and duplicates\",()=>assert.deepEqual(leave(\"2027-01-04\",\"2027-01-10\",\"2027-01-06,2027-01-06,2027-01-10\",false),[4,7,3]));\ntest(\"working Saturday\",()=>assert.deepEqual(leave(\"2027-01-09\",\"2027-01-09\",\"\",true),[1,1,0]));\ntest(\"leap year\",()=>assert.deepEqual(leave(\"2024-02-29\",\"2024-02-29\",\"\",false),[1,1,0]));\ntest(\"invalid date\",()=>assert.equal(leave(\"2027-02-29\",\"2027-03-01\",\"\",false),null));\ntest(\"BMI\",()=>{assert.equal(bmi(75,180)?.toFixed(1),\"23.1\");assert.equal(bmi(75,0),null)});\n",
  "src/lib/guides.ts": "export const guides: Record<string,string[][]> = {\n  \"kalkulator-pdv\": [\n    [\n      \"Kako izdvojiti PDV iz cijene?\",\n      \"How do I extract VAT?\",\n      \"Ako na računu piše 117 KM s uključenih 17% PDV-a, upiši 117 i označi da je porez uključen. Osnovicu dobivaš dijeljenjem sa 1,17. Razlika između ukupnog iznosa i osnovice iznosi 17 KM. Izravnim oduzimanjem 17% od 117 dobio bi 97,11 KM jer bi računao postotak na veći iznos.\",\n      \"For a total of 117 including 17% VAT, enter 117 and tick the box. Divide by 1.17 to get the base of 100. Subtracting 17% of 117 instead gives 97.11 because it applies the percentage to the larger amount.\"\n    ],\n    [\n      \"Zašto se zbroj može razlikovati za nekoliko centi?\",\n      \"Why can totals differ by a few cents?\",\n      \"Kalkulator zaokružuje na dvije decimale za jedan uneseni iznos. Ako račun sadrži više stavki zaokruženih zasebno, usporedi svaku s odgovarajućim retkom računa. Za različite stope ponovi izračun po stopi.\",\n      \"This tool rounds a single amount to two decimals. If each invoice line is rounded separately, compare one line at a time. For mixed rates, calculate each rate separately.\"\n    ]\n  ],\n  \"kalkulator-radnih-sati\": [\n    [\n      \"Kako minute pretvoriti u dio sata?\",\n      \"How do I convert minutes to decimal hours?\",\n      \"Podijeli minute sa 60. Smjena od 7 sati i 15 minuta traje 7,25 sati. Uz satnicu od 12 EUR dobivaš 87 EUR. Pri prijepisu u evidenciju provjeri traži li obrazac zapis 7:15 ili decimalni broj 7,25.\",\n      \"Divide minutes by 60. Seven hours and 15 minutes is 7.25 hours. At 12 EUR per hour that comes to 87 EUR. Check whether the timesheet expects 7:15 or 7.25.\"\n    ],\n    [\n      \"Što ako se satnica promijeni usred smjene?\",\n      \"What if my rate changes mid-shift?\",\n      \"Podijeli smjenu na dva razdoblja i izračunaj svako zasebno. Pauzu oduzmi samo u razdoblju u kojem je bila. Alat računa prema vremenu na satu, bez promjene ljetnog vremena, poreza i automatskih dodataka za noćni rad.\",\n      \"Calculate each pay period separately. Deduct a break only in the period where it occurred. The calculation uses clock time and excludes daylight saving adjustments, taxes and automatic night premiums.\"\n    ]\n  ],\n  \"kalkulator-godisnjeg-odmora\": [\n    [\n      \"Koliko dana upisati u zahtjev?\",\n      \"How many days should I request?\",\n      \"Za odmor od petka do ponedjeljka kalendar pokazuje četiri dana. Uz slobodnu subotu i nedjelju trošiš dva dana godišnjeg. Radiš li subotom, označi tu opciju pa će rezultat biti tri dana.\",\n      \"Friday through Monday spans four calendar days. A Monday–Friday schedule uses two leave days. Include working Saturdays to get three.\"\n    ],\n    [\n      \"Kako izbjeći dvostruko brojanje?\",\n      \"How do I avoid double counting?\",\n      \"Ponovljeni datum računa se samo jednom. Blagdan u nedjelju ne smanjuje broj radnih dana drugi put. Za smjenski rad usporedi rezultat s rasporedom poslodavca. Alat ne određuje koliko ti dana godišnjeg pripada.\",\n      \"Duplicate dates count once. A holiday on Sunday cannot reduce the total again. Check shift schedules against your roster. The calculator does not determine your annual entitlement.\"\n    ]\n  ],\n  \"bmi-kalkulator\": [\n    [\n      \"Zašto unosim centimetre?\",\n      \"Why enter centimetres?\",\n      \"Za visinu od 1,75 m upiši 175. Kalkulator prvo dijeli centimetre sa 100, zatim masu dijeli kvadratom visine u metrima. Ako imaš podatke u drugim jedinicama, prije izračuna ih pretvori u kilograme i centimetre.\",\n      \"For 1.75 m, enter 175. The calculator divides centimetres by 100, then divides weight by squared height in metres. Convert other units to kilograms and centimetres first.\"\n    ],\n    [\n      \"Što rezultat može pokazati?\",\n      \"What does this number tell me?\",\n      \"Dvije osobe iste visine i mase imaju isti BMI iako mogu imati različite udjele mišića i masnog tkiva. Za djecu i tinejdžere potrebna je procjena prema dobi i spolu. Ovaj alat ne daje preporuke za promjenu težine.\",\n      \"Two people with the same height and weight have the same BMI even if their body composition differs. Children and teenagers need age- and sex-specific assessment. This tool does not recommend weight changes.\"\n    ]\n  ]\n};\n"
}, extra=" t(\"kalkulator-pdv\", \"finance\", \"percent\", \"Kalkulator PDV-a\", \"VAT calculator\", \"Dodaj PDV na osnovicu ili izdvoji PDV iz konačne cijene.\", \"Add VAT to a net amount or extract it from a gross price.\", \"Upiši cijenu i provjeri stopu za svoj račun. Početnih 17% služi kao primjer. Za cijenu s uključenim porezom označi kućicu.\", \"Enter a price and verify the rate for your invoice. The default 17% is an example. Tick the box for a tax-inclusive price.\"),\n t(\"kalkulator-radnih-sati\", \"finance\", \"calculator\", \"Kalkulator radnih sati\", \"Work hours calculator\", \"Izračunaj trajanje smjene, neplaćenu pauzu i iznos po satnici.\", \"Calculate a shift across midnight with unpaid breaks and hourly pay.\", \"Unesi početak i kraj smjene kraće od 24 sata. Raniji završetak računa se kao idući dan. Za plaćenu pauzu upiši nulu.\", \"Enter a shift shorter than 24 hours. An earlier end time means the next day. Enter zero for a paid break.\"),\n t(\"kalkulator-godisnjeg-odmora\", \"other\", \"calendar\", \"Kalkulator godišnjeg odmora\", \"Annual leave calculator\", \"Prebroji radne dane odmora uz vikende i blagdane koje uneseš.\", \"Count leave days with weekends and custom holidays.\", \"Uključena su oba datuma. Nedjelja se preskače, a subota je izborna. Blagdane i druge slobodne dane unesi ručno.\", \"Both dates count. Sundays are excluded and Saturdays are optional. Add local holidays and other days off manually.\"),\n t(\"bmi-kalkulator\", \"other\", \"ruler\", \"BMI kalkulator\", \"BMI calculator\", \"Izračunaj indeks tjelesne mase za odrasle od 20 godina.\", \"Calculate body mass index for adults aged 20 and over.\", \"Unesi masu u kilogramima i visinu u centimetrima. BMI je okvirni pokazatelj i sam po sebi ne utvrđuje zdravstveno stanje.\", \"Enter kilograms and centimetres. BMI is a screening measure and cannot diagnose a health condition.\"),\n", entries={
  "kalkulator-pdv": {
    "title": "Kalkulator PDV-a – iznos s porezom i bez njega",
    "summary": "Za osnovicu od 100 KM i stopu od 17% dobivaš 17 KM PDV-a i ukupno 117 KM.",
    "bs": "Za osnovicu od 100 KM i stopu od 17% dobivaš 17 KM PDV-a i ukupno 117 KM.",
    "en": "At a sample rate of 17%, a base of 100 KM gives 17 KM in VAT and 117 KM in total.",
    "related": [
      "kalkulator-popusta",
      "kalkulator-valuta",
      "kalkulator"
    ]
  },
  "kalkulator-radnih-sati": {
    "title": "Kalkulator radnih sati – noćna smjena i satnica",
    "summary": "Od 22:00 do 06:00 s 30 minuta neplaćene pauze ostaje 7 sati i 30 minuta. Uz 10 KM po satu to je 75 KM.",
    "bs": "Od 22:00 do 06:00 s 30 minuta neplaćene pauze ostaje 7 sati i 30 minuta. Uz 10 KM po satu to je 75 KM.",
    "en": "From 22:00 to 06:00 with a 30-minute unpaid break, 7.5 hours at 10 KM per hour give 75 KM.",
    "related": [
      "kalkulator-plate",
      "kalkulator-godisnjeg-odmora",
      "kalkulator-datuma"
    ]
  },
  "kalkulator-godisnjeg-odmora": {
    "title": "Kalkulator godišnjeg odmora – radni i neradni dani",
    "summary": "Od 4. do 10. siječnja 2027. ima pet dana od ponedjeljka do petka. Ako je 6. siječnja slobodan, unesi 2027-01-06 i ostaju četiri dana odmora.",
    "bs": "Od 4. do 10. siječnja 2027. ima pet dana od ponedjeljka do petka. Ako je 6. siječnja slobodan, unesi 2027-01-06 i ostaju četiri dana odmora.",
    "en": "January 4–10, 2027 contains five weekdays. If January 6 is a day off, enter 2027-01-06 to get four leave days.",
    "related": [
      "kalkulator-radnih-sati",
      "kalkulator-datuma",
      "kalkulator-putovanja"
    ]
  },
  "bmi-kalkulator": {
    "title": "BMI kalkulator za odrasle – indeks tjelesne mase",
    "summary": "Za 75 kg i 180 cm izračun je 75 ÷ (1,8 × 1,8). Zaokruženo na jednu decimalu BMI iznosi 23,1 kg/m².",
    "bs": "Za 75 kg i 180 cm izračun je 75 ÷ (1,8 × 1,8). Zaokruženo na jednu decimalu BMI iznosi 23,1 kg/m².",
    "en": "At 75 kg and 180 cm, divide 75 by (1.8 × 1.8). Rounded to one decimal, BMI is 23.1 kg/m².",
    "related": [
      "konverter-jedinica",
      "kalkulator",
      "kalkulator-datuma"
    ]
  }
}, privacy="<h2>{tr(\"Hosting i analitika\",\"Hosting and analytics\")}</h2>\n<p>{tr(\"Pružatelj hostinga može bilježiti IP adresu i tehničke podatke zahtjeva. Nakon dopuštenja za analitiku učitavamo Google Analytics i MetricFlow za mjerenje posjeta. Pritom se mogu obrađivati adresa stranice, podaci o uređaju i identifikatori preglednika. Izbor spremamo u pregledniku. Možeš ga promijeniti pri dnu stranice i obrisati postojeće kolačiće u pregledniku.\",\"The host may log IP addresses and technical request data. With analytics permission we load Google Analytics and MetricFlow for visit measurement. Page URLs, device details and browser identifiers may be processed. Your choice is stored in your browser. Change it at the bottom of the page and clear existing cookies in your browser.\")}</p>\n<h2>{tr(\"Google AdSense i kolačići\",\"Google AdSense and cookies\")}</h2>\n<p>{tr(\"Google i drugi dobavljači oglasa mogu koristiti kolačiće i slične tehnologije za prikaz i mjerenje oglasa. Oglašivački kolačići omogućuju Googleu i partnerima prikaz oglasa na temelju ranijih posjeta ovoj i drugim stranicama, ovisno o postavkama i privoli. Postavke analitike ne upravljaju oglasima.\",\"Google and other ad vendors may use cookies and similar technologies to serve and measure ads. Advertising cookies enable Google and its partners to serve ads based on past visits to this and other sites, subject to settings and consent. Analytics settings do not control ads.\")}</p>\n<p style={{textDecoration:\"underline\"}}><a href=\"https://policies.google.com/technologies/partner-sites\">{tr(\"Kako Google koristi podatke\",\"How Google uses data\")}</a> · <a href=\"https://myadcenter.google.com/\">{tr(\"Isključi prilagođene oglase\",\"Opt out of personalised ads\")}</a> · <a href=\"https://optout.aboutads.info/\">{tr(\"Izbor za druge dobavljače\",\"Other vendor choices\")}</a></p>\n", dictionary={
  "uporedi": "usporedi",
  "prelome": "prijelome",
  "Svako plaća": "Svatko plaća",
  "Finansije": "Financije",
  "finansijske": "financijske",
  "Finansijske": "Financijske",
  "Uslovi": "Uvjeti",
  "Kalkulator plate": "Kalkulator plaće",
  "Iznos plate": "Iznos plaće",
  "neto plata": "neto plaća",
  "bruto plata": "bruto plaća",
  "bruto platu": "bruto plaću",
  "Lični": "Osobni",
  "ličnog": "osobnog",
  "procenat": "postotak",
  "procentima": "postocima",
  "sedmica": "tjedana",
  "sedmice": "tjedni",
  "uticaja": "utjecaja",
  "kurs": "tečaj",
  "Kurs": "Tečaj",
  "Konvertovani": "Preračunati",
  "Ponderisani": "Ponderirani",
  "ponderisani": "ponderirani",
  "generiše": "izrađuje",
  "generiši": "izradi",
  "Generiši": "Izradi",
  "Generisanje": "Izrada",
  "Generisani": "Izrađeni",
  "Pomjeri": "Pomakni",
  "Enkriptovani": "Šifrirani",
  "redoslijed datoteka na listi": "redoslijed datoteka na popisu",
  "Kvalitet": "Kvaliteta",
  "niži kvalitet": "niža kvaliteta",
  "kvaliteta se": "kvalitete se",
  "i kvalitet.": "i kvalitetu.",
  "Štampaj": "Ispiši",
  "Sačuvaj": "Spremi",
  "sačuvaj": "spremi",
  "štampe": "ispisa",
  "štampanja": "ispisa",
  "štampu": "ispis",
  "Resetuj": "Vrati na početno",
  "Saberite": "Zbroji",
  "Sabiranje": "Zbrajanje",
  "sabira": "zbraja",
  "zbir": "zbroj",
  "prevoz": "prijevoz",
  "Prevoz": "Prijevoz",
  "dažbine": "davanja",
  "nadležnog organa": "nadležnog tijela",
  "obavezu": "obvezu",
  "definisano": "definirano",
  "aprila": "travnja",
  "sedam dana": "sedam dana",
  "prilikom": "pri",
  "izaberi": "odaberi",
  "Tvoj tekst": "Tvoj tekst",
  "Ne garantujemo": "Ne jamčimo",
  "na naš server": "na naš poslužitelj",
  "još nije objavljena": "još nije objavljena",
  "pohranjuju": "pohranjuju",
  "Kreiraj": "Izradi",
  "slični": "slični",
  "Fahrenheit i Celzijus": "Fahrenheit i Celzij",
  "Fahrenheit i Celzijus.": "Fahrenheit i Celzij.",
  "tačkama": "točkama",
  "tačke": "točke",
  "tačkom": "točkom",
  "tačaka": "točaka",
  "formular": "obrazac",
  "projekat": "projekt",
  "spriječi": "spriječi",
  "Dokumenti": "Dokumenti",
  "Redovi": "Redci",
  "čuva": "čuva",
  "podaci": "podaci",
  "obzirom": "obzirom"
};
const fs=require("node:fs"),path=require("node:path"),os=require("node:os");
const read=f=>fs.readFileSync(f,"utf8").replace(/\r\n/g,"\n");
const fail=m=>{throw Error(m)};
const args=process.argv.slice(2);
const layout="src/app/layout.tsx", screen="src/components/ToolScreen.tsx",legal="src/components/Legal.tsx";
const marker="src/lib/guides.ts";
if(args.includes("--check")){
 const map=read("out/sitemap.xml");
 const urls=[...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]));
 const warnings=new Set;
 if(urls.length<25)fail("Nepotpun sitemap.");
 for(const url of urls){
  if(url.origin!=="https://balkantools.me")fail("Provjeri NEXT_PUBLIC_SITE_URL: "+url);
  const html=read(path.join("out",url.pathname,"index.html"));
  if(!html.includes('rel="canonical" href="'+url.href+'"')||!html.includes("<h1")||html.includes('content="noindex'))fail("Provjeri "+url);
  if(!html.includes("ca-pub-7229557902062591"))warnings.add("Provjeri AdSense oznaku.");
  if(url.pathname==="/kontakt/"&&!html.includes("mailto:"))warnings.add("Postavi NEXT_PUBLIC_CONTACT_EMAIL u Cloudflareu i .env.local.");
 }
 if(!fs.existsSync("out/ads.txt")||!read("out/ads.txt").includes("pub-7229557902062591"))warnings.add("Provjeri public/ads.txt.");
 console.log("Provjereni URL-ovi:",urls.length);
 for(const w of warnings)console.warn(w);
 process.exit(0);
}
if(!fs.existsSync(layout))fail("Otvori terminal u folderu balkantools.");
if(fs.existsSync(marker)){
 if(read(marker)===fresh[marker]){console.log("Nadogradnja je već primijenjena.");process.exit(0)}
 fail("Postoji druga verzija vodiča.");
}
if(!args.includes("--hr"))fail("Za hrvatsku i englesku verziju pokreni node BalkanTools-Plus.cjs --hr");
const files={...fresh};
for(const k of Object.keys(fresh))if(fs.existsSync(k))fail("Već postoji "+k);
const get=k=>files[k]??read(k);
function replace(k,a,b){
 const s=get(k);
 if(s.split(a).length!==2)fail("Druga verzija "+k+" ("+a.slice(0,24)+"). Nema promjena.");
 files[k]=s.replace(a,()=>b);
}
const tool="src/lib/tools.ts",meta="src/lib/toolSeo.ts";
if(!fs.existsSync(meta))fail("Najprije primijeni prethodnu SEO nadogradnju.");
for(const slug in entries)if(get(tool).includes('"'+slug+'"'))fail("Postojeći alat: "+slug);
replace(tool,')\n];\nexport const toolHref',') ,\n'+extra+'];\nexport const toolHref');
files[meta]=get(meta)+'\nObject.assign(seo, '+JSON.stringify(entries,null,2)+');\n';
for(const [from,to] of Object.entries({"kalkulator-popusta":"kalkulator-pdv","kalkulator-plate":"kalkulator-radnih-sati","kalkulator-datuma":"kalkulator-godisnjeg-odmora","konverter-jedinica":"bmi-kalkulator"}))files[meta]+='if(seo["'+from+'"]) seo["'+from+'"].related.unshift("'+to+'");\n';
replace(screen,'import FileTools','import {ExtraTools,Guide} from "./ExtraTools";\nimport {guides} from "@/lib/guides";\nimport FileTools');
replace(screen,'<CalculatorTools slug={tool.slug}/>','guides[tool.slug]?<ExtraTools slug={tool.slug}/>:<CalculatorTools slug={tool.slug}/>');
replace(screen,'</aside></div></main>','</aside></div><Guide slug={tool.slug}/></main>');
const part=get(legal).match(/<h2>\{tr\("Hosting i analitika"[\s\S]*?(?=<p><Link href="\/kontakt\/")/);
if(!part||!part[0].includes("U osnovnoj verziji"))fail("Provjeri vlastiti tekst privatnosti. Nema promjena.");
replace(legal,part[0],privacy);
const m=get(layout).match(/<Analytics\s*\/>/);
if(!m)fail("Drugačiji Analytics u layout.tsx.");
replace(layout,m[0],'<AnalyticsChoice><Analytics/></AnalyticsChoice>');
files[layout]='import AnalyticsChoice from "@/components/AnalyticsChoice";\n'+get(layout);
replace(layout,'lang="bs"','lang="hr"');
files[layout]=get(layout).replace('bs_BA','hr_HR');
const providers='src/components/Providers.tsx';
files[providers]=get(providers).replaceAll('document.documentElement.lang=l','document.documentElement.lang=l==="bs"?"hr":"en"');
replace("src/components/Shell.tsx","{lang.toUpperCase()}",'{lang==="bs"?"HR":"EN"}');
const site="src/lib/site.ts";
files[site]=get(site).replace('https://tools.hmesinovic.dev','https://balkantools.me');
for(const f of [tool,meta,legal,screen,layout,"src/components/Shell.tsx","src/components/CalculatorTools.tsx","src/components/FileTools.tsx","src/components/Home.tsx","src/app/uslovi/page.tsx"]){
 let s=get(f);
 for(const [a,b] of Object.entries(dictionary)){
  if(a===b)continue;
  s=s.replaceAll(a,b);
 }
 files[f]=s;
}
const email=args.find(v=>v.startsWith("--email="))?.slice(8);
if(email){
 if(!/^[A-Za-z0-9._+%-]+@[A-Za-z0-9.-]+\.[a-zA-Z]{2,}$/.test(email))fail("Provjeri javni e-mail.");
 replace(site,'process.env.NEXT_PUBLIC_CONTACT_EMAIL || ""','process.env.NEXT_PUBLIC_CONTACT_EMAIL || '+JSON.stringify(email));
}
const backup=fs.mkdtempSync(path.join(os.tmpdir(),"BalkanTools-Plus-"));
const changed=Object.keys(files).filter(k=>!fs.existsSync(k)||get(k)!==read(k));
for(const k of changed)if(fs.existsSync(k)){
 const target=path.join(backup,k);fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(k,target);
}
console.log("Kopija prethodnih fajlova:",backup);
const written=[];
try{
 for(const k of changed){
  fs.mkdirSync(path.dirname(k),{recursive:true});written.push(k);
  fs.writeFileSync(k,files[k]);
 }
}catch(e){
 for(const k of written){const src=path.join(backup,k);if(fs.existsSync(src))fs.copyFileSync(src,k);else fs.rmSync(k,{force:true});}throw e;
}
console.log("Dodana četiri alata i vodiči. Provjeri npm.cmd test i npm.cmd run build.");
