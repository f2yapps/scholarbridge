/* ScholarBridge: open scholarships list.
   1. Put <section id="opportunities" data-src="ADDRESS OF opportunities.json"></section> where the list should show.
   2. Add <script src="opportunities.js" defer></script> before </body>.
   It follows the page language: Amharic when <html lang="am">, English otherwise. Closed scholarships hide by themselves. */
(() => {
  const box = document.getElementById('opportunities'); if (!box) return;
  const T = {
    en: { h: 'Open scholarships', s: 'Dates checked on official pages. You can apply on your own, without us.', left: n => n === 0 ? 'Closes today' : n === 1 ? '1 day left' : n + ' days left', closes: 'Closes', usual: 'Usual date', opens: 'Opens', who: 'Who can apply', pays: 'What it pays', off: 'Official page', ask: 'Does this fit me?', upd: 'Last checked', warn: 'Dates can change. Always confirm on the official page before you apply.', none: 'No confirmed scholarship is open right now. Send the form and we will tell you what is coming.', loc: 'en-GB' },
    am: { h: 'ክፍት ስኮላርሺፖች', s: 'ቀኖቹ በይፋዊ ገጾች ላይ ታይተዋል። ያለ እኛም ራሳችሁ ማመልከት ትችላላችሁ።', left: n => n === 0 ? 'ዛሬ ይዘጋል' : n + ' ቀን ቀርቷል', closes: 'የመጨረሻ ቀን', usual: 'የተለመደው ቀን', opens: 'የሚከፈተው', who: 'ማን ማመልከት ይችላል', pays: 'ምን ይሸፍናል', off: 'ይፋዊ ገጽ', ask: 'ለእኔ ይሆናል?', upd: 'መጨረሻ የታየው', warn: 'ቀኖች ሊቀየሩ ይችላሉ። ከማመልከታችሁ በፊት በይፋዊው ገጽ አረጋግጡ።', none: 'አሁን የተረጋገጠ ክፍት ስኮላርሺፕ የለም። ቅጹን ላኩ፤ የሚመጣውን እንነግራችኋለን።', loc: 'en-GB' }
  };
  const css = document.createElement('style');
  css.textContent = `#opportunities{padding:clamp(56px,7vw,104px) max(5vw,16px);color:var(--ink,#0c2326)}
#opportunities .o-w{max-width:1140px;margin:0 auto}#opportunities h2{text-align:center;margin:0}#opportunities .o-s{text-align:center;color:var(--soft,#506569);margin:12px auto 36px;max-width:56ch}
#opportunities .o-i{display:grid;grid-template-columns:190px minmax(0,1fr) auto;gap:28px;padding:28px 0;border-top:1.5px solid var(--line,#d3e2df);align-items:start}
#opportunities .o-d b{display:block;font:700 26px/1.1 Outfit,"Noto Sans Ethiopic",sans-serif;color:var(--coralink,#c2361a)}#opportunities .o-d span{font-size:15px;color:var(--soft,#506569)}
#opportunities h3{font:700 24px/1.2 Outfit,"Noto Sans Ethiopic",sans-serif;margin:0 0 4px}#opportunities p{margin:6px 0}#opportunities ul{margin:4px 0 8px;padding-left:20px}#opportunities .o-l{font-weight:600}
#opportunities .o-a{display:grid;gap:10px}#opportunities a{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 20px;border-radius:999px;font-weight:600;font-size:15px;text-decoration:none;white-space:nowrap}
#opportunities .o-p{background:var(--teal,#0f4c4f);color:#fff}#opportunities .o-q{border:1.5px solid var(--line,#d3e2df);color:inherit}#opportunities .o-f{text-align:center;color:var(--soft,#506569);font-size:15px;margin-top:24px}
@media(max-width:820px){#opportunities .o-i{grid-template-columns:minmax(0,1fr);gap:12px}#opportunities .o-a{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}}`;
  document.head.append(css);
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const at = s => new Date(s + 'T00:00:00'); let data = null;
  const draw = () => {
    if (!data) return;
    const k = (document.documentElement.lang || 'en').startsWith('am') ? 'am' : 'en', t = T[k];
    const day = s => at(s).toLocaleDateString(t.loc, { day: 'numeric', month: 'long', year: 'numeric' });
    const now = new Date(); now.setHours(0, 0, 0, 0);
    const w = el('div', 'o-w'); w.append(el('h2', '', t.h), el('p', 'o-s', t.s));
    const L = data.items.filter(x => x.closes && at(x.closes) >= now).sort((a, b) => a.closes.localeCompare(b.closes));
    if (!L.length) w.append(el('p', 'o-f', t.none));
    for (const x of L) {
      const v = x[k] || x.en, r = el('article', 'o-i'), d = el('div', 'o-d'), m = el('div'), a = el('div', 'o-a');
      const soon = x.opens && at(x.opens) > now, n = Math.round((at(x.closes) - now) / 864e5);
      d.append(el('b', '', soon ? t.opens + ' ' + at(x.opens).toLocaleDateString(t.loc, { day: 'numeric', month: 'short' }) : t.left(n)), el('span', '', (x.expected ? t.usual : t.closes) + ': ' + day(x.closes)));
      m.append(el('h3', '', v.name), el('p', '', v.place + ' · ' + v.level), el('p', 'o-l', t.who));
      const u = el('ul'); v.who.forEach(i => u.append(el('li', '', i))); m.append(u, el('p', 'o-l', t.pays), el('p', '', v.pays), el('p', '', v.note));
      if (/^https:\/\//.test(x.url)) { const o = el('a', 'o-p', t.off); o.href = x.url; o.target = '_blank'; o.rel = 'noopener'; a.append(o); }
      const q = el('a', 'o-q', t.ask); q.href = '/match/?s=' + encodeURIComponent(x.id); a.append(q); r.append(d, m, a); w.append(r);
    }
    w.append(el('p', 'o-f', t.upd + ': ' + day(data.updated) + '. ' + t.warn)); box.replaceChildren(w);
  };
  fetch(box.dataset.src || 'opportunities.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => { data = d; draw(); }).catch(() => { box.hidden = true; });
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
