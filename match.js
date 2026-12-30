/* ScholarBridge fit check: compares a student's answers with the rules of each open scholarship.
   The rules sit with each scholarship in opportunities.json, under "match" (see README.md).
   Everything runs in the browser. Nothing is sent or stored, unless the student chooses to send the
   free-check form afterwards: then a short summary goes with that form. */
(() => {
  const box = document.getElementById('match'); if (!box) return;

  const T = {
    en: {
      h: 'Check your fit', s: 'Answer a few questions and tick the documents you have. We compare your answers with the rules of each open scholarship. It takes two minutes.',
      priv: 'Your answers stay on this device. Nothing is sent unless you choose to send a free check at the end.',
      s1: 'About you', s2: 'Your studies and work', s3: 'Your documents', s3s: 'Tick what you already have, ready to send.', s4: 'A few questions for specific scholarships',
      country: 'Which passport do you hold?', countryPh: 'e.g. Ethiopian', dob: 'Date of birth', opt: 'optional', dobHint: 'Some scholarships have an age limit.',
      level: 'Level', ms: 'Master’s', phd: 'PhD', postdoc: 'Postdoc',
      grade: 'Grade of your last degree', gradePh: 'e.g. 3.4', outOf: 'out of', gradeHint: 'Your final grade (CGPA), and the highest possible grade.',
      work: 'Years of full-time paid work', workPh: 'e.g. 2', workHint: 'Count part-time work as half.',
      job: 'Do you have a paid full-time job now?', yes: 'Yes', no: 'No', unsure: 'Not sure',
      docs: { passport: 'Valid passport', degree: 'Degree certificate', transcript: 'Transcripts, all years', cv: 'CV', motivation: 'Motivation letter or study plan', english: 'English test result, or proof your degree was taught in English', work: 'Letters from employers that prove your work', reco: 'Recommendation letters', admit: 'Admission letter from the university' },
      go: 'Check my fit', res: 'Your results', for: (n) => 'For ' + n,
      v: { ok: 'Good fit', check: 'Possible fit', no: 'Not a fit now' },
      vs: { ok: 'You meet every rule we can check.', check: 'Nothing rules you out, but some points need checking.', no: 'One or more rules rule you out this year.' },
      mark: { ok: 'Meets', no: 'Does not meet', check: 'Check', todo: 'To do' },
      lev: (l) => 'Level: ' + l, levNo: (ls) => 'Open to ' + ls + ' only',
      cOk: (c) => 'Passport: ' + c + ' is on the list', cAsk: 'Passport: add your passport to check', cList: (c) => 'Passport: check that ' + c + ' is on the official list',
      under: (m) => 'under ' + m, orYounger: (m) => m + ' or younger',
      age: (a, m) => `Age: ${a} on the closing date (limit: ${m})`, ageNear: (a, m) => `Age: ${a} on the closing date, close to the limit (${m}). Check which date the rule uses`, ageAsk: (m) => `Age: must be ${m}. Add your date of birth to check`,
      gr: (p, m) => `Grade: about ${p}% (needs ${m}%)`, grNear: (p, m) => `Grade: about ${p}%, close to the ${m}% minimum. They use their own conversion, so check it`, grAsk: (m) => `Grade: needs at least ${m}%. Add your grade to check`,
      wk: (y, m) => `Work: ${y} years (needs ${m})`, wkNear: (y, m) => `Work: ${y} years, close to the ${m} needed`, wkAsk: (m) => `Work: needs ${m} years. Add your years of work to check`,
      jb: { yes: 'Paid full-time job now', no: 'Needs a paid full-time job now', ask: 'Needs a paid full-time job now. Answer the question to check' },
      who: (w) => 'Check on the official page: ' + w,
      askNo: (s) => s + ': you answered no', askAsk: (s) => s + ': answer the question to check',
      ready: 'Documents you have', miss: 'Documents to prepare', allDocs: 'You have all the usual documents.', docNote: 'These are the usual documents. The official page has the full list.',
      off: 'Official page', closes: 'Closes',
      none: 'No scholarship is open right now. Send a free check and we will tell you what is coming.',
      cYes: (n) => `Yes, contact us. You fit ${n === 1 ? '1 open scholarship' : n + ' open scholarships'}.`, cYesP: 'In a free check, we look at your documents and tell you honestly where you stand, and what to fix first.',
      cNo: 'You don’t need to contact us for these scholarships right now.', cNoP: 'None of the open scholarships fits your answers. You can still send a free check, and we will tell you which scholarships open later and what to prepare.',
      cPost: 'None of these scholarships is for postdocs. Send a free check, and we will look for postdoc positions with you.',
      cMay: (n) => `Contact us to check the details. You may fit ${n === 1 ? '1 open scholarship' : n + ' open scholarships'}.`, cMayP: 'Nothing rules you out, but some points need checking. In a free check, we go through them with you and tell you honestly where you stand.',
      needPass: 'Please tell us which passport you hold.',
      send: 'Send my results for a free check', again: 'Change my answers',
      warn: 'This is a first check, not a decision. Only the scholarship decides who is eligible. Always read the rules on the official page.'
    },
    am: {
      h: 'ተስማሚነትዎን ይፈትሹ', s: 'ጥቂት ጥያቄዎችን ይመልሱ፤ ያሉዎትን ሰነዶችም ምልክት ያድርጉ። መልሶችዎን ከእያንዳንዱ ክፍት ስኮላርሺፕ መስፈርቶች ጋር እናነጻጽራለን። ሁለት ደቂቃ ብቻ ይወስዳል።',
      priv: 'መልሶችዎ በዚሁ መሣሪያ ላይ ይቆያሉ። በመጨረሻ ነጻ ግምገማ ለመላክ ካልመረጡ በስተቀር ምንም አይላክም።',
      s1: 'ስለ እርስዎ', s2: 'ትምህርትዎ እና ሥራዎ', s3: 'ሰነዶችዎ', s3s: 'ለመላክ ዝግጁ የሆኑትን ምልክት ያድርጉ።', s4: 'ለተወሰኑ ስኮላርሺፖች ጥቂት ጥያቄዎች',
      country: 'የየትኛው አገር ፓስፖርት አለዎት?', countryPh: 'ለምሳሌ ኢትዮጵያ', dob: 'የትውልድ ቀን', opt: 'አማራጭ', dobHint: 'አንዳንድ ስኮላርሺፖች የዕድሜ ገደብ አላቸው።',
      level: 'ደረጃ', ms: 'ማስተርስ', phd: 'ፒኤችዲ', postdoc: 'ፖስትዶክ',
      grade: 'የመጨረሻ ዲግሪዎ ውጤት', gradePh: 'ለምሳሌ 3.4', outOf: 'ከ', gradeHint: 'የመጨረሻ ውጤትዎ (CGPA) እና ከፍተኛው ውጤት።',
      work: 'የሙሉ ጊዜ የሥራ ልምድ (በዓመት)', workPh: 'ለምሳሌ 2', workHint: 'የትርፍ ጊዜ ሥራን እንደ ግማሽ ይቁጠሩ።',
      job: 'አሁን የሙሉ ጊዜ ሥራ አለዎት?', yes: 'አዎ', no: 'የለም', unsure: 'እርግጠኛ አይደለሁም',
      docs: { passport: 'የሚሠራ ፓስፖርት', degree: 'የዲግሪ ሰርተፊኬት', transcript: 'የሁሉም ዓመታት ትራንስክሪፕት', cv: 'ሲቪ (CV)', motivation: 'የፍላጎት ደብዳቤ ወይም የጥናት ዕቅድ', english: 'የእንግሊዝኛ ፈተና ውጤት፣ ወይም ዲግሪዎ በእንግሊዝኛ መሰጠቱን የሚያሳይ ማስረጃ', work: 'የሥራ ልምድ ደብዳቤዎች ከቀጣሪዎች', reco: 'የድጋፍ ደብዳቤዎች', admit: 'ከዩኒቨርሲቲው የመቀበያ ደብዳቤ' },
      go: 'ተስማሚነቴን ፈትሽ', res: 'ውጤትዎ', for: (n) => 'ለ' + n,
      v: { ok: 'ተስማሚ', check: 'ሊሆን ይችላል', no: 'አሁን አይሆንም' },
      vs: { ok: 'ልንፈትሻቸው የምንችላቸውን መስፈርቶች በሙሉ ያሟላሉ።', check: 'የሚያስወጣዎ ነገር የለም፤ ግን አንዳንድ ነጥቦች መረጋገጥ አለባቸው።', no: 'በዚህ ዓመት አንድ ወይም ከዚያ በላይ መስፈርት አያሟሉም።' },
      mark: { ok: 'ያሟላል', no: 'አያሟላም', check: 'ያረጋግጡ', todo: 'የሚቀር' },
      lev: (l) => 'ደረጃ፦ ' + l, levNo: (ls) => 'ለ' + ls + ' ብቻ',
      cOk: (c) => 'ፓስፖርት፦ ' + c + ' በዝርዝሩ ውስጥ አለ', cAsk: 'ፓስፖርት፦ ለማረጋገጥ ፓስፖርትዎን ያስገቡ', cList: (c) => 'ፓስፖርት፦ ' + c + ' በይፋዊው ዝርዝር ውስጥ መኖሩን ያረጋግጡ',
      under: (m) => 'ከ' + m + ' በታች', orYounger: (m) => m + ' ወይም ከዚያ በታች',
      age: (a, m) => `ዕድሜ፦ በመጨረሻው ቀን ${a} (ገደቡ፦ ${m})`, ageNear: (a, m) => `ዕድሜ፦ በመጨረሻው ቀን ${a}፣ ለገደቡ (${m}) ቅርብ ነው። ደንቡ የትኛውን ቀን እንደሚጠቀም ያረጋግጡ`, ageAsk: (m) => `ዕድሜ፦ ${m} መሆን አለበት። ለማረጋገጥ የትውልድ ቀንዎን ያስገቡ`,
      gr: (p, m) => `ውጤት፦ በግምት ${p}% (የሚያስፈልገው ${m}%)`, grNear: (p, m) => `ውጤት፦ በግምት ${p}%፣ ለዝቅተኛው ${m}% ቅርብ ነው። የራሳቸውን የመለወጫ ሠንጠረዥ ስለሚጠቀሙ ያረጋግጡ`, grAsk: (m) => `ውጤት፦ ቢያንስ ${m}% ያስፈልጋል። ለማረጋገጥ ውጤትዎን ያስገቡ`,
      wk: (y, m) => `ሥራ፦ ${y} ዓመት (የሚያስፈልገው ${m})`, wkNear: (y, m) => `ሥራ፦ ${y} ዓመት፣ ለሚያስፈልገው ${m} ቅርብ ነው`, wkAsk: (m) => `ሥራ፦ ${m} ዓመት ያስፈልጋል። ለማረጋገጥ የሥራ ዓመታትዎን ያስገቡ`,
      jb: { yes: 'አሁን የሙሉ ጊዜ ሥራ አለ', no: 'አሁን የሙሉ ጊዜ ሥራ ያስፈልጋል', ask: 'አሁን የሙሉ ጊዜ ሥራ ያስፈልጋል። ለማረጋገጥ ጥያቄውን ይመልሱ' },
      who: (w) => 'በይፋዊው ገጽ ላይ ያረጋግጡ፦ ' + w,
      askNo: (s) => s + '፦ “የለም” ብለው መልሰዋል', askAsk: (s) => s + '፦ ለማረጋገጥ ጥያቄውን ይመልሱ',
      ready: 'ያሉዎት ሰነዶች', miss: 'የሚዘጋጁ ሰነዶች', allDocs: 'የተለመዱት ሰነዶች በሙሉ አሉዎት።', docNote: 'እነዚህ የተለመዱት ሰነዶች ናቸው። ሙሉ ዝርዝሩ በይፋዊው ገጽ ላይ አለ።',
      off: 'ይፋዊ ገጽ', closes: 'የመጨረሻ ቀን',
      none: 'አሁን ክፍት ስኮላርሺፕ የለም። ነጻ ግምገማ ይላኩ፤ የሚመጣውን እንነግርዎታለን።',
      cYes: (n) => `አዎ፣ ያግኙን። ለ${n} ክፍት ስኮላርሺፕ ተስማሚ ነዎት።`, cYesP: 'በነጻ ግምገማ ሰነዶችዎን አይተን ያሉበትን ደረጃ እና መጀመሪያ ምን ማስተካከል እንዳለብዎት በታማኝነት እንነግርዎታለን።',
      cNo: 'ለእነዚህ ስኮላርሺፖች አሁን እኛን ማግኘት አያስፈልግዎትም።', cNoP: 'ከክፍት ስኮላርሺፖቹ አንዳቸውም ከመልሶችዎ ጋር አይስማሙም። አሁንም ነጻ ግምገማ መላክ ይችላሉ፤ በኋላ የሚከፈቱትን ስኮላርሺፖች እና ምን ማዘጋጀት እንዳለብዎት እንነግርዎታለን።',
      cPost: 'ከእነዚህ ስኮላርሺፖች አንዳቸውም ለፖስትዶክ አይደሉም። ነጻ ግምገማ ይላኩ፤ የፖስትዶክ ዕድሎችን አብረን እንፈልጋለን።',
      cMay: (n) => `ዝርዝሩን ለማረጋገጥ ያግኙን። ለ${n} ክፍት ስኮላርሺፕ ተስማሚ ሊሆኑ ይችላሉ።`, cMayP: 'የሚያስወጣዎ ነገር የለም፤ ግን አንዳንድ ነጥቦች መረጋገጥ አለባቸው። በነጻ ግምገማ አብረን እናያቸዋለን፤ ያሉበትን ደረጃም በታማኝነት እንነግርዎታለን።',
      needPass: 'እባክዎ የየትኛው አገር ፓስፖርት እንዳለዎት ይንገሩን።',
      send: 'ውጤቴን ለነጻ ግምገማ ላክ', again: 'መልሶቼን ልቀይር',
      warn: 'ይህ የመጀመሪያ ፍተሻ እንጂ ውሳኔ አይደለም። ብቁ ማን እንደሆነ የሚወስነው ስኮላርሺፑ ብቻ ነው። ሁልጊዜ በይፋዊው ገጽ ላይ ያሉትን ደንቦች ያንብቡ።'
    }
  };
  const DOCS = ['passport', 'degree', 'transcript', 'cv', 'motivation', 'english', 'work', 'reco', 'admit'];
  const S = { country: '', dob: '', level: 'ms', grade: '', scale: '4', work: '', job: '', docs: {}, ans: {} };
  let data = null, shown = false;
  const focus = new URLSearchParams(location.search).get('s');

  const css = document.createElement('style');
  css.textContent = `#match .m-h{max-width:720px;margin:0 auto;text-align:center}#match .m-h p{color:var(--soft);margin-top:12px}
#match .m-priv{display:inline-flex;gap:8px;align-items:center;margin-top:16px!important;font-size:14px;background:var(--sea);border-radius:999px;padding:8px 16px;color:var(--ink)!important}
#match form{max-width:760px}#match fieldset{border:0;margin:0;padding:0;display:grid;gap:16px}#match legend{font:700 21px Outfit,'Noto Sans Ethiopic',sans-serif;margin-bottom:4px;padding:0}
#match fieldset+fieldset{border-top:1.5px solid var(--line);padding-top:22px}#match .hint{font-size:13px;color:var(--soft);margin-top:6px}
#match input[type=date],#match input[type=number]{width:100%;font:16px Inter,'Noto Sans Ethiopic',Arial,sans-serif;min-height:50px;padding:10px 14px;border-radius:14px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink)}
#match .gr{display:grid;grid-template-columns:1fr auto 110px;gap:10px;align-items:center}#match .opt{font-weight:400;color:var(--soft)}
#match .docs{display:grid;grid-template-columns:1fr 1fr;gap:10px}#match .docs label{display:flex;gap:10px;align-items:flex-start;font-weight:500;margin:0;padding:12px 14px;border:1.5px solid var(--line);border-radius:14px;cursor:pointer}
#match .docs input{width:20px;height:20px;margin-top:2px;flex:none;accent-color:#0f4c4f}#match .docs label:has(input:checked){border-color:var(--okc);background:light-dark(#effaf3,#123326)}
#match .q{display:grid;gap:8px}#match .q .tag{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--coralink)}#match .q p{font-weight:600;font-size:15px}
#match .seg button{min-height:44px;font-size:15px}
#match .m-r{max-width:1000px;margin:48px auto 0}#match .m-r>h2{margin-bottom:24px}
#match .card{background:var(--card);border:1.5px solid var(--line);border-radius:24px;padding:clamp(20px,3vw,30px);margin-top:18px}
#match .card.focus{box-shadow:0 0 0 3px var(--sun)}
#match .top{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;flex-wrap:wrap}#match .top h3{margin-bottom:4px}#match .top p{color:var(--soft);font-size:15px}
#match .badge{display:inline-flex;align-items:center;gap:8px;border-radius:999px;padding:8px 14px;font-weight:700;font-size:15px;white-space:nowrap}
#match .b-ok{background:light-dark(#e2f5e9,#123326);color:var(--okc)}#match .b-check{background:light-dark(#fff1d6,#3a2c10);color:light-dark(#8a5200,#ffc56b)}#match .b-no{background:light-dark(#fde6e1,#3a1a14);color:var(--coralink)}
#match .vs{margin:12px 0 4px;font-weight:600}
#match ul.ck{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:8px}#match ul.ck li{display:flex;gap:10px;align-items:flex-start;font-size:15px}
#match ul.ck .i{flex:none;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font:700 13px/1 Inter,sans-serif;color:#fff;margin-top:1px}
#match .i-ok{background:var(--okc)}#match .i-no{background:#c2361a}#match .i-check{background:#b06d00}#match .i-todo{background:#2c5d7a}
#match .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
#match .dd{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:16px;padding-top:14px;border-top:1px solid var(--line)}#match .dd b{font-size:14px}#match .dd ul{margin:6px 0 0;padding-left:20px;font-size:15px;color:var(--soft)}
#match .note{font-size:13px;color:var(--soft);margin-top:10px}
#match .acts{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}#match .acts a,#match .ghost{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;border:1.5px solid var(--line);color:inherit;font-weight:600;font-size:15px;text-decoration:none;background:none;cursor:pointer;font-family:inherit}
#match .contact{margin-top:28px;border-radius:28px;padding:clamp(24px,4vw,40px);background:linear-gradient(160deg,#0f4c4f,#0a3436 60%,#3b2a3a);color:#fff;text-align:center}
#match .contact h3{font-size:clamp(24px,3vw,32px)}#match .contact p{color:#d9efec;margin:12px auto 0;max-width:60ch}#match .contact .row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:22px}
#match .contact .ghost{color:#fff;border-color:#ffffff66;min-height:54px}
#match .warn{text-align:center;color:var(--soft);font-size:14px;margin-top:20px}
@media(max-width:620px){#match .docs,#match .dd{grid-template-columns:1fr}#match .gr{grid-template-columns:1fr auto 90px}}`;
  document.head.append(css);

  const L = () => (document.documentElement.lang || 'en').startsWith('am') ? 'am' : 'en';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const at = s => new Date(s + 'T00:00:00');
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const open = () => data ? data.items.filter(x => x.closes && at(x.closes) >= today()).sort((a, b) => a.closes.localeCompare(b.closes)) : [];
  const num = s => { const n = parseFloat(String(s).replace(',', '.')); return isFinite(n) ? n : null; };
  const r1 = n => Math.round(n * 10) / 10;
  const seg = (name, opts, cur) => `<div class="seg" role="group" data-g="${name}">${opts.map(([k, l]) => `<button type="button" data-k="${k}" aria-pressed="${cur === k}">${esc(l)}</button>`).join('')}</div>`;

  function form() {
    const t = T[L()], items = open();
    const asks = items.flatMap(x => (rules(x).ask || []).map(q => ({ q, x })));
    const used = new Set(items.flatMap(x => rules(x).docs || []));
    return `<form id="mf" novalidate>
<fieldset><legend>${t.s1}</legend>
<div><label for="m-country">${t.country}</label><input type="text" id="m-country" autocomplete="country-name" placeholder="${esc(t.countryPh)}" value="${esc(S.country)}"></div>
<div><label for="m-dob">${t.dob} <span class="opt">· ${t.opt}</span></label><input type="date" id="m-dob" value="${esc(S.dob)}" max="${new Date().toISOString().slice(0, 10)}"><p class="hint">${t.dobHint}</p></div>
<div><span class="lab" id="m-ll">${t.level}</span>${seg('level', [['ms', t.ms], ['phd', t.phd], ['postdoc', t.postdoc]], S.level)}</div>
</fieldset>
<fieldset><legend>${t.s2}</legend>
<div><label for="m-grade">${t.grade}</label><div class="gr"><input type="number" id="m-grade" inputmode="decimal" step="any" min="0" placeholder="${esc(t.gradePh)}" value="${esc(S.grade)}"><span>${t.outOf}</span>
<select id="m-scale" aria-label="${esc(t.outOf)}">${['4', '5', '10', '20', '100'].map(v => `<option${S.scale === v ? ' selected' : ''}>${v}</option>`).join('')}</select></div><p class="hint">${t.gradeHint}</p></div>
<div><label for="m-work">${t.work}</label><input type="number" id="m-work" inputmode="decimal" step="0.5" min="0" placeholder="${esc(t.workPh)}" value="${esc(S.work)}"><p class="hint">${t.workHint}</p></div>
<div><span class="lab">${t.job}</span>${seg('job', [['yes', t.yes], ['no', t.no]], S.job)}</div>
</fieldset>
<fieldset><legend>${t.s3}</legend><p class="hint" style="margin-top:-8px">${t.s3s}</p>
<div class="docs">${DOCS.filter(k => used.has(k)).map(k => `<label><input type="checkbox" data-doc="${k}"${S.docs[k] ? ' checked' : ''}> <span>${esc(t.docs[k])}</span></label>`).join('')}</div>
</fieldset>
${asks.length ? `<fieldset><legend>${t.s4}</legend>${asks.map(({ q, x }) => { const v = x[L()] || x.en; return `<div class="q"><span class="tag">${esc(t.for(v.name))}</span><p>${esc(q[L()] || q.en)}</p>${seg('ans:' + x.id + ':' + q.id, [['yes', t.yes], ['no', t.no], ['unsure', t.unsure]], S.ans[x.id + ':' + q.id] || '')}</div>`; }).join('')}</fieldset>` : ''}
<button type="submit" class="btn">${t.go}</button>
<p id="m-err" role="alert" style="text-align:center;color:var(--coralink);font-size:15px;min-height:22px"></p>
</form>`;
  }

  // ---- the rules ----
  // a scholarship without a "match" block still shows: its level comes from its level text, and each line of
  // "Who can apply" becomes a point to check, so a new scholarship works before its rules are written
  function rules(x) {
    if (x.match) return x.match;
    const lv = (x.en && x.en.level || '').toLowerCase(), levels = [];
    if (/master/.test(lv)) levels.push('ms'); if (/phd|doctor/.test(lv)) levels.push('phd'); if (/postdoc/.test(lv)) levels.push('postdoc');
    return { auto: true, levels: levels.length ? levels : null, docs: ['passport', 'degree', 'transcript', 'cv', 'motivation'] };
  }

  function judge(x, lg = L()) {
    const t = T[lg], m = rules(x), v = x[lg] || x.en, out = [];
    const add = (s, txt) => out.push({ s, txt });
    const lv = { ms: t.ms, phd: t.phd, postdoc: t.postdoc };
    if (m.levels) m.levels.includes(S.level) ? add('ok', t.lev(lv[S.level])) : add('no', t.levNo(m.levels.map(k => lv[k]).join(lg === 'am' ? ' እና ' : ' and ')));
    if (m.country) {
      const c = S.country.trim(), lc = c.toLowerCase();
      const known = (m.country.known || []).some(k => lc.includes(k)) && !(m.country.not || []).some(k => lc.includes(k)) || (/ኢትዮጵያ/.test(c) && (m.country.known || []).includes('ethiopia'));
      !c ? add('check', t.cAsk) : known ? add('ok', t.cOk(c)) : add('check', t.cList(c));
    }
    if (m.maxAge && m.maxAge[S.level]) {
      const max = m.maxAge[S.level] + (m.ageInclusive ? 1 : 0), ls = m.ageInclusive ? t.orYounger(max - 1) : t.under(max);   // ageInclusive: "35 or younger"
      if (!S.dob) add('check', t.ageAsk(ls));
      else { const a = (at(x.closes) - new Date(S.dob + 'T00:00:00')) / (365.25 * 864e5), whole = Math.floor(a);
        a >= max ? add('no', t.age(whole, ls)) : max - a < 1 ? add('check', t.ageNear(whole, ls)) : add('ok', t.age(whole, ls)); }
    }
    if (m.minGradePct) {
      const g = num(S.grade), sc = num(S.scale), min = m.minGradePct;
      if (g === null || !sc || g > sc) add('check', t.grAsk(min));
      else { const p = Math.round(g / sc * 100); p >= min ? add('ok', t.gr(p, min)) : p >= min - 5 ? add('check', t.grNear(p, min)) : add('no', t.gr(p, min)); }
    }
    if (m.minWorkYears) {
      const w = num(S.work), min = m.minWorkYears, note = m.workNote ? ' (' + (m.workNote[lg] || m.workNote.en) + ')' : '';
      if (w === null) add('check', t.wkAsk(min) + note);
      else w >= min ? add('ok', t.wk(r1(w), min) + note) : w >= min - 0.5 ? add('check', t.wkNear(r1(w), min) + note) : add('no', t.wk(r1(w), min) + note);
    }
    if (m.jobNow) S.job === 'yes' ? add('ok', t.jb.yes) : S.job === 'no' ? add('no', t.jb.no) : add('check', t.jb.ask);
    for (const q of m.ask || []) {
      const a = S.ans[x.id + ':' + q.id], s = q.short ? (q.short[lg] || q.short.en) : (q[lg] || q.en);
      a === 'yes' ? add('ok', s) : a === 'no' ? add(q.fail || 'no', t.askNo(s)) : add('check', t.askAsk(s));
    }
    for (const d of m.todo || []) add('todo', d[lg] || d.en);
    if (m.auto) for (const w of v.who || []) add('check', t.who(w));
    const verdict = out.some(o => o.s === 'no') ? 'no' : out.some(o => o.s === 'check') ? 'check' : 'ok';
    const docs = m.docs || [], have = docs.filter(k => S.docs[k]), miss = docs.filter(k => !S.docs[k]);
    return { x, v, out, verdict, have, miss };
  }

  function results() {
    const t = T[L()], items = open();
    if (!items.length) return `<div class="m-r"><p class="warn">${t.none}</p></div>`;
    const rank = { ok: 0, check: 1, no: 2 };
    const R = items.map(x => judge(x)).sort((a, b) => rank[a.verdict] - rank[b.verdict] || a.x.closes.localeCompare(b.x.closes));
    const fits = R.filter(r => r.verdict !== 'no').length, good = R.filter(r => r.verdict === 'ok').length;
    const ico = { ok: '✓', no: '✕', check: '?', todo: '→' };
    const day = s => at(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    const cards = R.map(r => `<article class="card${focus === r.x.id ? ' focus' : ''}" id="fit-${esc(r.x.id)}">
<div class="top"><div><h3>${esc(r.v.name)}</h3><p>${esc(r.v.place)} · ${esc(r.v.level)} · ${t.closes}: ${day(r.x.closes)}</p></div>
<span class="badge b-${r.verdict}"><span aria-hidden="true">${ico[r.verdict === 'ok' ? 'ok' : r.verdict]}</span>${t.v[r.verdict]}</span></div>
<p class="vs">${t.vs[r.verdict]}</p>
<ul class="ck">${r.out.map(o => `<li><span class="i i-${o.s}" aria-hidden="true">${ico[o.s]}</span><span><span class="sr">${t.mark[o.s]}: </span>${esc(o.txt)}</span></li>`).join('')}</ul>
${r.have.length + r.miss.length ? `<div class="dd"><div><b>${t.miss}</b>${r.miss.length ? `<ul>${r.miss.map(k => `<li>${esc(t.docs[k])}</li>`).join('')}</ul>` : `<p class="note">${t.allDocs}</p>`}</div>
<div><b>${t.ready}</b><ul>${r.have.map(k => `<li>${esc(t.docs[k])}</li>`).join('') || '<li>–</li>'}</ul></div></div><p class="note">${t.docNote}</p>` : ''}
${/^https:\/\//.test(r.x.url) ? `<div class="acts"><a href="${esc(r.x.url)}" target="_blank" rel="noopener">${t.off}</a></div>` : ''}
</article>`).join('');
    const head = S.level === 'postdoc' ? [t.v.no, t.cPost] : good ? [t.cYes(fits), t.cYesP] : fits ? [t.cMay(fits), t.cMayP] : [t.cNo, t.cNoP];
    return `<div class="m-r" id="m-res" tabindex="-1"><h2>${t.res}</h2>
<div class="contact"><h3>${head[0]}</h3><p>${head[1]}</p><div class="row"><button type="button" class="btn" id="m-send">${t.send}</button><button type="button" class="ghost" id="m-again">${t.again}</button></div></div>
${cards}<p class="warn">${t.warn}</p></div>`;
  }

  // English summary for the inbox, sent only if the student sends the free-check form
  function summary() {
    const lines = open().map(x => judge(x, 'en')).map(r => {
      const bad = r.out.filter(o => o.s === 'no' || o.s === 'check').map(o => o.txt);
      return `${r.v.name}: ${T.en.v[r.verdict]}` + (bad.length ? ` (${bad.join('; ')})` : '') + (r.miss.length ? `. Missing: ${r.miss.map(k => T.en.docs[k]).join(', ')}` : '');
    });
    const have = DOCS.filter(k => S.docs[k]).map(k => T.en.docs[k]);
    return lines.join('\n') + '\nDocuments ready: ' + (have.join(', ') || 'none') + (S.dob ? '\nDate of birth: ' + S.dob : '');
  }

  function read() {
    const f = document.getElementById('mf'); if (!f) return;
    S.country = f.querySelector('#m-country').value; S.dob = f.querySelector('#m-dob').value;
    S.grade = f.querySelector('#m-grade').value; S.scale = f.querySelector('#m-scale').value; S.work = f.querySelector('#m-work').value;
    for (const c of f.querySelectorAll('[data-doc]')) S.docs[c.dataset.doc] = c.checked;
  }

  function draw() {
    if (!data) return;
    read();
    const t = T[L()];
    box.innerHTML = `<div class="wrap"><div class="m-h"><h2>${t.h}</h2><p>${t.s}</p><p class="m-priv"><span aria-hidden="true">🔒</span>${t.priv}</p></div>${form()}<div id="m-out">${shown ? results() : ''}</div></div>`;
  }
  // after a change, redraw only the results, so the form keeps its focus
  const update = () => { read(); if (shown) document.getElementById('m-out').innerHTML = results(); };

  box.addEventListener('click', e => {
    const b = e.target.closest('.seg button');
    if (b) { const g = b.parentElement.dataset.g, k = b.dataset.k;
      if (g.startsWith('ans:')) S.ans[g.slice(4)] = k; else S[g] = k;
      for (const x of b.parentElement.children) x.setAttribute('aria-pressed', x === b);
      update(); return; }
    if (e.target.closest('#m-again')) { document.getElementById('mf').scrollIntoView({ behavior: 'smooth' }); return; }
    if (e.target.closest('#m-send')) {
      read();
      const g = num(S.grade);
      try { sessionStorage.setItem('sb-fit', JSON.stringify({ summary: summary(), level: S.level, citizenship: S.country.trim(), grade: g !== null ? `${S.grade} out of ${S.scale}` : '', work: S.work })); } catch (_) {}
      location.href = '/free-check/?from=fit';
    }
  });
  box.addEventListener('submit', e => {
    e.preventDefault(); read();
    const er = document.getElementById('m-err');
    if (!S.country.trim()) { er.textContent = T[L()].needPass; document.getElementById('m-country').focus(); return; }
    er.textContent = ''; shown = true; update();
    const r = document.getElementById('m-res'); if (r) { r.scrollIntoView({ behavior: 'smooth' }); r.focus({ preventScroll: true }); }
  });
  box.addEventListener('input', e => { if (e.target.closest('#mf')) update(); });
  box.addEventListener('change', e => { if (e.target.closest('#mf')) update(); });

  fetch(box.dataset.src || '/opportunities.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json(); })
    .then(d => { data = d; draw(); }).catch(() => { box.innerHTML = '<div class="wrap"><p class="warn">Sorry, the fit check could not load. Please reload the page.</p></div>'; });
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
