{

{
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const REG={usa:'USA',eu:'Europe',asia:'Asia',any:'Not sure'},LEV={ms:'Master’s',phd:'PhD',postdoc:'Postdoc'};
const ICO={
 cv:'<path d="M7 3h10l5 5v17H7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M11 13h7M11 17h7M11 21h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'};
const OK='<path d="M6 14l5 5 11-11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
const SLOTS=[['cv','CV',0]];
const st={region:'any',level:'ms'},picked={};
// ---- Amharic: each pair is [English as it appears on the page, Amharic] ----
const AM=[
['by Dr. Fitsum Teshome','በዶ/ር ፍጹም ተሾመ'],
['ScholarBridge by Dr. Fitsum Teshome','ScholarBridge በዶ/ር ፍጹም ተሾመ'],
['Your story. Made stronger.','ታሪክዎን የበለጠ እናጠነክራለን።'],
['Honest coaching for master’s, PhD and postdoc scholarships in the USA, Europe and Asia. Start with a free check. We will tell you the truth, even if the answer is “not this year”.','በአሜሪካ፣ በአውሮፓ እና በእስያ ለማስተርስ፣ ለፒኤችዲ እና ለፖስትዶክ ስኮላርሺፖች ታማኝ ምክር። በነጻ ግምገማ ይጀምሩ። መልሱ “በዚህ ዓመት አይሆንም” ቢሆንም እንኳ እውነቱን እንነግርዎታለን።'],
['Get my free check','ነጻ ግምገማ ያግኙ'],
['See services and prices','አገልግሎቶችና ዋጋዎች'],
['Where will you study?','የት መማር ይፈልጋሉ?'],
['USA','አሜሪካ'],['Europe','አውሮፓ'],['Asia','እስያ'],['Not sure','አልወሰንኩም'],
['Master’s, PhD and postdoc positions','የማስተርስ፣ የፒኤችዲ እና የፖስትዶክ ዕድሎች'],
['UK, Germany, Netherlands and more','እንግሊዝ፣ ጀርመን፣ ኔዘርላንድስ እና ሌሎችም'],
['Japan, Korea, China, Singapore','ጃፓን፣ ኮሪያ፣ ቻይና፣ ሲንጋፖር'],
['How it works','እንዴት እንደሚሠራ'],
['Send the form','ቅጹን ይላኩ'],
['Two minutes. No passport copy, no password.','ሁለት ደቂቃ ብቻ። የፓስፖርት ቅጂም ሆነ የይለፍ ቃል አያስፈልግም።'],
['Free check in 3 days','በ3 ቀናት ውስጥ ነጻ ግምገማ'],
['Your strong points, one gap, and an honest answer.','ጠንካራ ጎኖችዎ፣ አንድ ክፍተት እና ታማኝ መልስ።'],
['Choose, only if it helps','የሚጠቅምዎ ከሆነ ብቻ ይምረጡ'],
['If paid help makes sense, we say which and why.','የሚከፈልበት እገዛ የሚጠቅምዎ ከሆነ፣ የትኛው እና ለምን እንደሆነ እንነግርዎታለን።'],
['We coach you as you apply','ሲያመለክቱ ከጎንዎ ሆነን እናማክራለን'],
['You write and submit. We comment until it’s strong.','እርስዎ ይጽፋሉ፣ እርስዎ ያስገባሉ። እስኪጠነክር ድረስ አስተያየት እንሰጣለን።'],
['Services and prices','አገልግሎቶች እና ዋጋዎች'],
['Prices in US dollars. You pay only after the free check, and only if you choose to.','ዋጋዎቹ በአሜሪካ ዶላር ናቸው። የሚከፍሉት ከነጻ ግምገማው በኋላ ብቻ ነው፣ እርስዎ ከመረጡ ብቻ።'],
['Start here','እዚህ ይጀምሩ'],
['Free fit check','ነጻ የብቃት ግምገማ'],
['A short email from me','ከእኔ አጭር ኢሜይል'],
['Your strong points and one gap','ጠንካራ ጎኖችዎ እና አንድ ክፍተት'],
['Whether paid help makes sense for you','የሚከፈልበት እገዛ ይጠቅምዎ እንደሆነ'],
['Answer within 3 days','መልስ በ3 ቀናት ውስጥ'],
['Scholarship Plan','የስኮላርሺፕ ዕቅድ'],
['5 to 8 scholarships that fit you','ለእርስዎ የሚስማሙ ከ5 እስከ 8 ስኮላርሺፖች'],
['A deadline calendar','የማብቂያ ቀናት ቀን መቁጠሪያ'],
['A document checklist','የሰነዶች ማረጋገጫ ዝርዝር'],
['A 30‑minute call','የ30 ደቂቃ ጥሪ'],
['Delivered in 5 days','በ5 ቀናት ውስጥ ይደርሳል'],
['Document Review','የሰነድ ግምገማ'],
['Comments on your CV and one essay','በሲቪዎ እና በአንድ ድርሰት ላይ አስተያየት'],
['A second check after your changes','ካስተካከሉ በኋላ ሁለተኛ ግምገማ'],
['A 20‑minute call','የ20 ደቂቃ ጥሪ'],
['Full Support','ሙሉ ድጋፍ'],
['The Scholarship Plan','የስኮላርሺፕ ዕቅዱ'],
['Help with 2 applications','ለ2 ማመልከቻዎች እገዛ'],
['2 rounds of comments','2 ዙር አስተያየት'],
['1 practice interview','1 የቃለ መጠይቅ ልምምድ'],
['Deadline reminders','የማብቂያ ቀን ማስታወሻዎች'],
['$90 to start, $90 before the second application','ሲጀመር $90፣ ከሁለተኛው ማመልከቻ በፊት $90'],
['<b>Paying</b>By card, through a secure link I send you. A family member abroad can pay for you.','<b>ክፍያ</b>በካርድ፣ በምልክልዎ ደህንነቱ የተጠበቀ ሊንክ። በውጭ አገር የሚኖር የቤተሰብ አባል ሊከፍልልዎ ይችላል።'],
['<b>Refunds</b>Full refund if you cancel before work starts, or if I miss the delivery date and you no longer want the work. No refund after delivery.','<b>ተመላሽ ገንዘብ</b>ሥራው ከመጀመሩ በፊት ከሰረዙ፣ ወይም የገባሁትን የማድረሻ ቀን ካሳለፍኩና ሥራውን ካልፈለጉ ሙሉ ገንዘብዎ ይመለሳል። ሥራው ከደረሰ በኋላ ገንዘብ አይመለስም።'],
['<b>Other costs</b>Application fees, English tests, official copies and visa fees are paid by you directly to them, never through us.','<b>ሌሎች ወጪዎች</b>የማመልከቻ፣ የእንግሊዝኛ ፈተና፣ የኦፊሴላዊ ቅጂ እና የቪዛ ክፍያዎችን በቀጥታ ለሚመለከታቸው ይከፍላሉ፤ በእኛ በኩል አያልፉም።'],
['About me','ስለ እኔ'],
['Dr. Fitsum Teshome','ዶ/ር ፍጹም ተሾመ'],
['Water researcher in the United States','በአሜሪካ የውሃ ተመራማሪ'],
['I started this service because good students lose chances to unclear rules and weak documents. I read every application myself.','ይህን አገልግሎት የጀመርኩት ጎበዝ ተማሪዎች ግልጽ ባልሆኑ መመሪያዎች እና ደካማ ሰነዶች ምክንያት ዕድል ሲያጡ በማየቴ ነው። እያንዳንዱን ማመልከቻ እኔ ራሴ አነባለሁ።'],
['Our promise','ቃል ኪዳናችን'],
['We never guarantee a scholarship. Nobody honest can.','ስኮላርሺፕ እንደሚያገኙ ዋስትና በፍጹም አንሰጥም። ታማኝ የሆነ ማንም ሰው ሊሰጥ አይችልም።'],
['We never write your essay. We help you write your best one.','ድርሰትዎን እኛ አንጽፍልዎትም። ምርጡን ድርሰትዎን እንዲጽፉ እናግዝዎታለን።'],
['We take no commission from universities.','ከዩኒቨርሲቲዎች ምንም ዓይነት ኮሚሽን አንቀበልም።'],
['You can apply to scholarships for free without us. You pay us for advice and time.','ያለ እኛ በነጻ ለስኮላርሺፕ ማመልከት ይችላሉ። የሚከፍሉን ለምክራችን እና ለጊዜያችን ነው።'],
['I am not a lawyer. For visa and immigration questions, please use the embassy or a licensed lawyer.','እኔ ጠበቃ አይደለሁም። ለቪዛ እና ለኢሚግሬሽን ጥያቄዎች ኤምባሲውን ወይም ፈቃድ ያለው ጠበቃ ያማክሩ።'],
['Two minutes. You will hear from me within 3 days. Please do not send a passport copy or any password.','ሁለት ደቂቃ ብቻ። በ3 ቀናት ውስጥ መልስ ይደርስዎታል። እባክዎ የፓስፖርት ቅጂም ሆነ የይለፍ ቃል አይላኩ።'],
['Full name','ሙሉ ስም'],
['Email','ኢሜይል'],
['WhatsApp or phone <span style="font-weight:400;color:var(--soft)">· optional</span>','ዋትስአፕ ወይም ስልክ <span style="font-weight:400;color:var(--soft)">· አማራጭ</span>'],
['Which passport do you hold?','የየትኛው አገር ፓስፖርት አለዎት?'],
['Level','ደረጃ'],
['Master’s','ማስተርስ'],['PhD','ፒኤችዲ'],['Postdoc','ፖስትዶክ'],
['Where would you like to study?','የት መማር ይፈልጋሉ?'],
['Last degree, field and year','የመጨረሻ ዲግሪ፣ የትምህርት መስክ እና ዓመት'],
['Grade, out of the highest possible','ውጤት (ከከፍተኛው ውጤት ስንት)'],
['Years of paid work','የሥራ ልምድ (በዓመት)'],
['When do you want to start?','መቼ መጀመር ይፈልጋሉ?'],
['English test, if any','የእንግሊዝኛ ፈተና (ካለ)'],
['What do you want to study, and why?','ምን መማር ይፈልጋሉ? ለምን?'],
['Your CV, if you have one <span style="font-weight:400;color:var(--soft)">· optional · PDF, JPG or PNG, up to 4 MB</span>','ሲቪዎ (ካለ) <span style="font-weight:400;color:var(--soft)">· አማራጭ · PDF፣ JPG ወይም PNG፣ እስከ 4 MB</span>'],
['I am 18 or older, and ScholarBridge may use my details to advise me, as described in the <a href="/privacy/">privacy note</a>.','ዕድሜዬ 18 ወይም ከዚያ በላይ ነው። ScholarBridge በ<a href="/privacy/">ግላዊነት መግለጫው</a> መሠረት እኔን ለማማከር መረጃዬን እንዲጠቀም እስማማለሁ።'],
['Privacy and contact','ግላዊነት እና አድራሻ'],
['We use your details and files only to advise you. We do not sell or share them. We delete them 90 days after our work ends, or sooner if you ask by email.','መረጃዎን እና ፋይሎችዎን የምንጠቀመው እርስዎን ለማማከር ብቻ ነው። አንሸጥም፣ ለማንም አናጋራም። ሥራችን ካለቀ ከ90 ቀናት በኋላ እንሰርዛቸዋለን፤ በኢሜይል ከጠየቁ ከዚያ ቀደም ብለን እንሰርዛለን።'],
['Questions? Email <a href="mailto:contact@f2yapps.com">contact@f2yapps.com</a>.','ጥያቄ አለዎት? በ<a href="mailto:contact@f2yapps.com">contact@f2yapps.com</a> ኢሜይል ይላኩ።'],
['Privacy','ግላዊነት'],
['Scholarships','ስኮላርሺፖች'],
['Services','አገልግሎቶች'],['About','ስለ እኛ'],['Menu','ምናሌ'],['Home','መነሻ'],
['Open scholarships','ክፍት ስኮላርሺፖች'],
['Deadlines checked on official pages, in English and Amharic.','በይፋዊ ገጾች የተረጋገጡ የማብቂያ ቀናት፣ በእንግሊዝኛ እና በአማርኛ።'],
['See the list','ዝርዝሩን ይመልከቱ'],
['Free check first. Paid help from $25, only if it makes sense.','መጀመሪያ ነጻ ግምገማ። የሚከፈልበት እገዛ ከ$25 ጀምሮ፣ የሚጠቅምዎ ከሆነ ብቻ።'],
['See services','አገልግሎቶችን ይመልከቱ'],
['About Dr. Fitsum','ስለ ዶ/ር ፍጹም'],
['Who reads your application, and what we promise.','ማመልከቻዎን ማን እንደሚያነብ እና ቃል ኪዳናችን።'],
['Read more','ተጨማሪ ያንብቡ'],
['Explore','ይመልከቱ'],
['Open scholarships · ScholarBridge','ክፍት ስኮላርሺፖች · ScholarBridge'],
['Services and prices · ScholarBridge','አገልግሎቶች እና ዋጋዎች · ScholarBridge'],
['About · ScholarBridge','ስለ እኛ · ScholarBridge'],
['Get my free check · ScholarBridge','ነጻ ግምገማ ያግኙ · ScholarBridge'],
['Privacy and contact · ScholarBridge','ግላዊነት እና አድራሻ · ScholarBridge'],
// placeholders
['e.g. Ethiopian; add a second one if you have it','ለምሳሌ፦ ኢትዮጵያ፤ ሁለተኛ ካለዎት ይጨምሩ'],
['e.g. BSc Civil Engineering, 2024','ለምሳሌ፦ BSc ሲቪል ምህንድስና፣ 2024'],
['e.g. 3.4 out of 4.0','ለምሳሌ፦ 3.4 ከ4.0'],
['e.g. 2','ለምሳሌ፦ 2'],
['e.g. September 2027','ለምሳሌ፦ ሴፕቴምበር 2027 (እ.ኤ.አ.)'],
['e.g. IELTS 7.0, or my degree was taught in English','ለምሳሌ፦ IELTS 7.0፣ ወይም ዲግሪዬን የተማርኩት በእንግሊዝኛ ነው'],
['e.g. Groundwater modelling, because wells in my town run dry every March','ለምሳሌ፦ የከርሰ ምድር ውሃ ሞዴሊንግ፣ ምክንያቱም በከተማዬ ጉድጓዶች በየመጋቢቱ ስለሚደርቁ'],
// messages made by the script
['CV','ሲቪ'],['Tap to add','ለመጨመር ይንኩ'],
['Please add your name.','እባክዎ ስምዎን ያስገቡ።'],
['Please add a valid email.','እባክዎ ትክክለኛ ኢሜይል ያስገቡ።'],
['Please tell us which passport you hold.','እባክዎ የየትኛው አገር ፓስፖርት እንዳለዎት ይንገሩን።'],
['Please tick the box to agree.','ለመስማማት እባክዎ ሳጥኑን ምልክት ያድርጉ።'],
['Sending…','በመላክ ላይ…'],
['We received it. You will hear from us within 3 days.','ደርሶናል። በ3 ቀናት ውስጥ መልስ ይደርስዎታል።'],
['Sorry, that didn’t go through. ','ይቅርታ፣ አልተላከም። '],
['Your files are too large. Please keep them under 4 MB in total, or email the rest to us.','ፋይሎችዎ በጣም ትልቅ ናቸው። እባክዎ በአጠቃላይ ከ4 MB በታች ያድርጉ፣ ወይም ቀሪውን በኢሜይል ይላኩልን።'],
['ScholarBridge by Dr. Fitsum Teshome · Honest scholarship coaching','ScholarBridge በዶ/ር ፍጹም ተሾመ · ታማኝ የስኮላርሺፕ ምክር'],
['Fit check','የተስማሚነት ፍተሻ'],
['The fit check runs in your browser. Your answers are not sent or saved, unless you choose to send them with a free check.','የተስማሚነት ፍተሻው በአሳሽዎ ውስጥ ይሠራል። ከነጻ ግምገማ ጋር ለመላክ ካልመረጡ በስተቀር መልሶችዎ አይላኩም፣ አይቀመጡምም።'],
['Check your fit','ተስማሚነትዎን ይፈትሹ'],
['Two minutes: which open scholarships fit you, and which documents to prepare.','በሁለት ደቂቃ፦ የትኞቹ ክፍት ስኮላርሺፖች እንደሚስማሙዎት እና የትኞቹን ሰነዶች ማዘጋጀት እንዳለብዎት።'],
['Start the fit check','ፍተሻውን ይጀምሩ'],
['Your fit check results will be sent with this form, so we can start from them.','የተስማሚነት ፍተሻ ውጤትዎ ከዚህ ቅጽ ጋር ይላካል፤ ከዚያ እንጀምራለን።'],
['Don’t send them','አትላኩት'],
];
const AMD=new Map(AM);
{const go={'#opportunities':'/scholarships/','#services':'/services/','#about':'/about/','#submit':'/free-check/','#privacy':'/privacy/'}[location.hash];
 if(go&&!document.getElementById(location.hash.slice(1)))location.replace(go+location.search)}
// a link to #submit on a page without the form goes to the form page
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#submit"]');if(a&&!$('submit')){e.preventDefault();location.href='/free-check/'}});
let LANG='en';
const TITLE=document.title;
const t=en=>LANG==='am'?(AMD.get(en)??en):en;
const norm=h=>h.replace(/\s+/g,' ').trim();
function setLang(l){
 LANG=l==='am'?'am':'en';
 document.documentElement.lang=LANG;
 for(const el of document.querySelectorAll('h1,h2,h3,p,li,label,span,button,a,b,text,summary')){
  if(el.children.length&&!el.dataset.en&&!AMD.has(norm(el.innerHTML)))continue;
  if(!el.dataset.en){const k=norm(el.innerHTML);if(!AMD.has(k))continue;el.dataset.en=k}
  el.innerHTML=LANG==='am'?AMD.get(el.dataset.en):el.dataset.en;
 }
 for(const el of document.querySelectorAll('[placeholder]')){
  if(!el.dataset.enPh)el.dataset.enPh=el.placeholder;
  el.placeholder=t(el.dataset.enPh);
 }
 document.title=t(TITLE);
 const b=$('langbtn');b.textContent=LANG==='am'?'English':'አማርኛ';b.lang=LANG==='am'?'en':'am';
 try{localStorage.setItem('sb-lang',LANG)}catch(_){}
 if($('slots'))slots();
}
$('langbtn').addEventListener('click',()=>setLang(LANG==='am'?'en':'am'));

function slots(){
 $('slots').innerHTML=SLOTS.map(([k,n,req])=>{const f=picked[k]||[];return `<div class="file${f.length?' ok':''}"><span class="ico"><svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">${f.length?OK:ICO[k]}</svg></span><b>${t(n)}</b><span>${f.length?f.map(x=>esc(x.name)).join(', '):t('Tap to add')}</span><input type="file" id="file-${k}" data-k="${k}" multiple accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" aria-label="${t(n)}"></div>`}).join('');
}
if($('slots'))$('slots').addEventListener('change',e=>{const k=e.target.dataset.k;if(k){picked[k]=[...e.target.files];slots()}});
{let l='en';try{l=new URLSearchParams(location.search).get('lang')||localStorage.getItem('sb-lang')||((navigator.language||'').startsWith('am')?'am':'en')}catch(_){}setLang(l)}
function choose(g,k){st[g]=k;for(const x of $(g).children)x.setAttribute('aria-pressed',x.dataset.k===k)}
if($('f')){
 for(const g of ['region','level'])$(g).addEventListener('click',e=>{const b=e.target.closest('button');if(b)choose(g,b.dataset.k)});
 const r=new URLSearchParams(location.search).get('region');if(REG[r])choose('region',r);
}
// results from the fit check (/match/), kept in this tab only until the form is sent
let FIT=null;try{FIT=JSON.parse(sessionStorage.getItem('sb-fit')||'null')}catch(_){}
if(FIT&&$('f')){
 if(LEV[FIT.level])choose('level',FIT.level);
 for(const k of ['citizenship','grade','work'])if(FIT[k]&&!$(k).value)$(k).value=FIT[k];
 const n=document.createElement('div');n.className='fitnote';n.id='fitnote';
 const a='Your fit check results will be sent with this form, so we can start from them.',b='Don’t send them';
 n.innerHTML=`<span data-en="${esc(a)}">${esc(t(a))}</span><button type="button" data-en="${esc(b)}">${esc(t(b))}</button>`;
 n.querySelector('button').addEventListener('click',()=>{FIT=null;try{sessionStorage.removeItem('sb-fit')}catch(_){}n.remove()});
 $('f').prepend(n);
}
const dest=document.querySelector('.dest');
if(dest)dest.addEventListener('click',e=>{const b=e.target.closest('button');if(b)location.href='/free-check/?region='+b.dataset.k});
const nav=$('nav'),sub=document.body.classList.contains('sub');const onScroll=()=>nav.classList.toggle('solid',sub||scrollY>40);addEventListener('scroll',onScroll,{passive:true});onScroll();
const menu=document.querySelector('details.menu');if(menu)document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});

function confetti(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const c=['#ff5a36','#ffb347','#0f4c4f','#7fd6a4','#2c5d7a'];
 $('conf').innerHTML=Array.from({length:60},(_,i)=>`<i style="left:${Math.random()*100}%;background:${c[i%5]};animation-delay:${Math.random()*.5}s;animation-duration:${1.4+Math.random()}s"></i>`).join('');
 setTimeout(()=>{$('conf').innerHTML=''},2600);
}

const say=(m,c)=>{$('status').textContent=m;$('status').className=c||''};
const CFG=window.SB_CONFIG||{};
const ENDPOINT=CFG.formEndpoint||'/api/submit';

if($('f'))$('f').addEventListener('submit',async e=>{
 e.preventDefault();
 if(!$('name').value.trim()){say(t('Please add your name.'),'err');$('name').focus();return}
 if(!/^\S+@\S+\.\S+$/.test($('email').value.trim())){say(t('Please add a valid email.'),'err');$('email').focus();return}
 if(!$('citizenship').value.trim()){say(t('Please tell us which passport you hold.'),'err');$('citizenship').focus();return}
 if(!$('consent').checked){say(t('Please tick the box to agree.'),'err');$('consent').focus();return}
 const files=SLOTS.flatMap(([k])=>(picked[k]||[]).map(f=>[k,f]));
 const MB=CFG.maxTotalMB||4, total=files.reduce((n,[,f])=>n+f.size,0);
 if(total>MB*1048576){say(LANG==='am'?t('Your files are too large. Please keep them under 4 MB in total, or email the rest to us.'):`Your files add up to ${(total/1048576).toFixed(1)} MB. Please keep them under ${MB} MB in total (PDFs or compressed photos), or email the rest to us.`,'err');return}
 const fd=new FormData();
 fd.append('name',$('name').value.trim());fd.append('email',$('email').value.trim());fd.append('phone',$('phone').value.trim());
 fd.append('destination',REG[st.region]);fd.append('level',LEV[st.level]);
 fd.append('message',$('msg').value.trim());
 for(const k of ['citizenship','degree','grade','work','english','start'])fd.append(k,$(k).value.trim());
 fd.append('website',$('website').value);
 fd.append('lang',LANG==='am'?'Amharic':'English');
 if(FIT&&FIT.summary)fd.append('fit',FIT.summary);
 for(const [k,f] of files)fd.append(k,f,f.name);
 $('send').disabled=true;say(t('Sending…'));
 try{
  const r=await fetch(ENDPOINT,{method:'POST',body:fd,headers:{Accept:'application/json'}});
  if(!r.ok){let m='';try{m=(await r.json()).error}catch(_){};throw new Error(m||'Please try again.')}
  if(FIT){FIT=null;try{sessionStorage.removeItem('sb-fit')}catch(_){};if($('fitnote'))$('fitnote').remove()}
  for(const k in picked)delete picked[k];$('f').reset();choose('region','any');choose('level','ms');slots();
  say(t('We received it. You will hear from us within 3 days.'),'ok');
  confetti();
 }catch(err){say(t('Sorry, that didn’t go through. ')+err.message,'err')}
 finally{$('send').disabled=false}
});
}
}
