/* Page views, stacking project cards, experience and education blocks.
   Loads after site-data.js. */
{
const E = SITE.esc;

SITE.xp = [
  { w: 'Mar 2020 – now', t: 'Principal Technical Account Manager', a: 'Principal since Oct 2021 · Senior Technical Account Manager before that · Paycor', p: [
    '<b>Paycor\u2019s first Technical Account Manager.</b> Shaped the new role and built the team\u2019s processes as it grew to 27 people generating about $3M in annual revenue.',
    '<b>Built the TAMmy Dashboard & SOW Builder</b> in Claude, one app replacing about 15 tools. Its SOW Builder, used by every TAM, cuts SOW creation from 22.5 minutes to 3–4 and blocks any SOW whose legal language changed.',
    'Added capacity planning, on-time delivery analytics and a <b>rules-based tax audit engine that caught 34 of 35</b> manually found issues.',
    'Own Paycor\u2019s most complex enterprise HCM engagements end to end, from pre-sale discovery to go-live, and serve as senior escalation point.',
    'Led Network for Hope through a two-organization merger onto Paycor, featured in a Paycor case study.',
    'Redesigned intake, assignment and capacity planning for the 27-person team: <b>assignment accuracy up about 65%</b> year over year, resolution time down about two weeks.',
    'Translate ambiguous requirements into technical roadmaps and bring field-tested customer insight to Product and Engineering.',
    'Built training programs and playbooks, <b>mentored 15+ team members</b>, and lead AI enablement for the team.' ] },
  { w: 'Mar 2017 – Mar 2020', t: 'Senior Premier Customer Consultant', a: 'Paycor', p: [
    'One of the first members of the Premier team, hand-picked to build its processes as it grew from four consultants.',
    'Owned a book of four of Paycor\u2019s largest enterprise clients.',
    'Redesigned onboarding, cutting implementation timelines by about four days and speeding customer time-to-value.' ] },
  { w: 'Sep 2014 – Mar 2017', t: 'Senior Customer Payroll Advocate', a: 'Customer Payroll Advocate until Sep 2015 · Paycor', p: [
    'Supported about 500 customers in specialized industries on payroll, tax compliance, NACHA and product issues.' ] },
  { w: 'Jan 2013 – Sep 2014', t: 'CSR / Underwriter', a: 'Specialty Underwriters Group', p: [
    'Quoted premiums and assessed eligibility and risk for a specialty property and casualty insurer, and trained new producers on guidelines.' ] }
];

/* Stacking cards: each card sticks a little lower than the last, so the next slides over it. */
SITE.stack = (ph) => SITE.projects.map((p, i) => {
  const g = p.gallery && p.gallery.length ? p.gallery[0] : null;
  const pic = g ? `<div class="sc-pic"><img src="${g.src || SITE.placeholder(g.name, ph[0], ph[1])}" alt="${E(g.name)} screen of ${E(p.name)}"></div>`
    : `<div class="sc-pic sc-lock"><span>${E(p.kind)}</span></div>`;
  return `<a class="sc" href="#${p.id}" style="--i:${i}" data-ev="card_${p.id.replace(/-/g, '_')}">
   <div class="sc-body"><p class="sc-k">${E(p.kind)}${p.retired ? ' · Retired' : ''}</p><h3>${E(p.name)}</h3>
   <p class="sc-big"><b>${E(p.big)}</b> <span>${E(p.unit)}</span></p><p class="sc-s">${E(p.cardSum || p.sum)}</p><span class="sc-go">Open the project</span></div>${pic}</a>`;
}).join('');

SITE.alsoHTML = () => SITE.also.map(a => `<div class="al"><p class="al-k">${E(a.kind)}</p><h3>${E(a.name)}</h3><p class="al-s">${E(a.sum)}</p></div>`).join('');

SITE.xpHTML = () => SITE.xp.map(r => `<li><span class="tl-w">${E(r.w)}</span><h3>${E(r.t)}</h3><p class="tl-a">${E(r.a)}</p><ul class="tl-p">${r.p.map(x => `<li>${x}</li>`).join('')}</ul></li>`).join('');

SITE.skillsHTML = () => SITE.skills.map(s => `<span>${E(s)}</span>`).join('');

SITE.stamp = `<svg class="stamp" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"/></defs><circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="100" cy="100" r="58" fill="none" stroke="currentColor" stroke-width="2.5"/><text font-family="Archivo,Arial" font-weight="800" font-size="18.5" fill="currentColor" letter-spacing="1.5"><textPath href="#ring">DEAN'S LIST · FALL 2026 · UC BLUE ASH ·</textPath></text><text x="100" y="98" text-anchor="middle" font-family="Archivo,Arial" font-weight="800" font-size="30" fill="currentColor">4.0</text><text x="100" y="122" text-anchor="middle" font-family="Archivo,Arial" font-weight="700" font-size="14" fill="currentColor">GPA</text></svg>`;

SITE.eduHTML = () => `<ol class="tl edu">
 <li><span class="tl-w">Fall 2026 · completed</span><h3>University of Cincinnati Blue Ash</h3><p class="tl-a">Associate of Applied Science, Artificial Intelligence · expected May 2028</p>
  <div class="edu-row">
   <div class="rc" aria-label="Student record: GPA 4.0, Dean's List Fall 2026">
    <div class="rc-head"><b>Student record</b><span>Fall 2026</span></div>
    <div class="rc-f"><div><span>Program</span><b>AAS, Artificial Intelligence</b></div><div><span>Expected</span><b>May 2028</b></div><div><span>Term completed</span><b>Fall 2026</b></div><div><span>Standing</span><b>Dean's List</b></div></div>
    <div class="rc-gpa"><b>4.0</b><span>Grade point average</span></div>${SITE.stamp}
   </div>
   <div class="edu-side">
    <div class="badge"><img class="badge-img" src="img/deans-list.png" alt="Dean's List badge, University of Cincinnati Blue Ash, Fall 2026" width="504" height="511"><div><b>Dean's List, Fall 2026</b><p>Verified badge from UC Blue Ash. <a href="https://www.credly.com/badges/34fb7c1e-a67b-4318-84f1-aa0d3507cea3/public_url" data-ev="clicked_deans_list">View on Credly</a></p></div></div>
    <p class="tl-a">Completed coursework</p>
    <div class="chips"><span>Introduction to Artificial Intelligence</span><span>Database Management I</span><span>Data Technology Essentials</span><span>Web Design I</span></div>
   </div>
  </div></li>
 <li><span class="tl-w">Spring 2027 · starts January 11</span><h3>Next semester</h3><div class="chips"><span>Machine Learning</span><span>Applied Mathematics for AI</span><span>Computer Programming I</span><span>Business Analytics I</span></div></li>
 <li><span class="tl-w">2026</span><h3>Certifications</h3><p class="tl-a">Google AI Fundamentals (Coursera) · Data Ethics: Making Data-Driven Decisions (LinkedIn Learning)</p></li>
 <li><span class="tl-w">2012</span><h3>Northern Kentucky University</h3><p class="tl-a">Bachelor of Arts, Public Relations · Minor in Marketing</p></li>
</ol>`;

/* Structural CSS shared by every mockup: stacking cards and the report card stamp. */
const css = `
.stackwrap{display:grid;grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr);gap:32px 56px;align-items:start}
.stack-intro{position:sticky;top:var(--stick,96px)}
.stack{display:grid;gap:28px;padding-bottom:40px}
.sc{position:sticky;top:calc(var(--stick,96px) + var(--i) * 18px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.9fr);gap:24px;text-decoration:none;color:inherit;min-height:300px;overflow:hidden}
.sc-pic{min-height:220px}
.sc-pic img{display:block;width:100%;height:100%;object-fit:cover;object-position:top left}
.sc-lock{display:grid;place-items:center;text-align:center}
.sc-big b{font-variant-numeric:tabular-nums}
.rc{position:relative}
.rc .stamp{position:absolute;right:-8px;bottom:-22px;width:128px;rotate:14deg}
.rc-f{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 18px}
.rc-f > div{padding:10px 0}
.rc-f span{display:block;font-size:13px}
.edu-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px;margin-top:18px;align-items:start}
.badge{display:flex;gap:16px;align-items:center}
.badge-img{width:112px;height:auto;flex:none;display:block}
.badge>div{min-width:0}
.badge-slot{width:92px;height:92px;flex:none;border-radius:50%;border:2px dashed currentColor;display:grid;place-items:center;text-align:center;font-size:12px;font-weight:700;padding:6px;opacity:.8}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.qlink{color:inherit;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
.pf{list-style:none;padding:0;margin:28px 0 34px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:20px 30px;max-width:1000px}
.pf li{border-top:1px solid color-mix(in srgb,currentColor 28%,transparent);padding-top:12px;font-size:16px;line-height:1.5;min-width:0;overflow-wrap:anywhere}
.pf li b{display:block;font-size:17px;margin-bottom:4px}
.tl{list-style:none;margin:0;padding:0}
.tl-p{margin:10px 0 0;padding:0;list-style:none;display:grid;gap:8px;max-width:72ch}
[data-view][hidden]{display:none!important}
#pg{container-type:inline-size}
.tm-split{margin-top:32px}
.tm-split .gal,.pv .tm-split .gal{margin-top:0;max-width:none}
.tm-side{margin-top:18px}
.tm-note{margin:10px 0 0;font-size:14px;line-height:1.45;opacity:.75}
.tm-side:empty{display:none}
.tm-sec{margin-top:52px;max-width:1040px}
.tm-h{font-size:clamp(24px,3vw,30px);line-height:1.15;margin:0 0 14px;font-weight:800}
.tm-nums{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px}
.tm-nums li{border:1px solid color-mix(in srgb,currentColor 16%,transparent);border-radius:12px;padding:16px 18px;min-width:0;font-size:16px;line-height:1.5}
.tm-nums b{display:block;font-size:20px;margin-bottom:2px}
.tm-intro{margin:0 0 20px;max-width:46em;font-size:17px;line-height:1.6;opacity:.85}
.tm-cards{display:grid;gap:18px}
.tm-card{border:1px solid color-mix(in srgb,currentColor 16%,transparent);background:color-mix(in srgb,currentColor 4%,transparent);border-radius:14px;padding:clamp(20px,3vw,30px);min-width:0;font-size:17px;line-height:1.6;overflow-wrap:anywhere}
.tm-card h3{margin:0 0 12px;font-size:24px;line-height:1.2;font-weight:800}
.tm-card p{margin:0 0 12px;opacity:.88}
.tm-card p:last-child{margin-bottom:0}
.tm-card .lead-p{border-left:3px solid color-mix(in srgb,currentColor 55%,transparent);padding-left:14px}
.tm-card .lead-p b{font-weight:700}
.tm-card .pts{margin:0;padding-left:20px;opacity:.88}
.tm-card .pts li{margin:0 0 10px}
.tm-card .pts li:last-child{margin-bottom:0}
.tm-tag{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;border:1px solid color-mix(in srgb,currentColor 35%,transparent);border-radius:999px;padding:2px 10px;margin-left:8px;vertical-align:middle}
.tm-side .tm-card{animation:tmrise .35s ease}
@keyframes tmrise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.tm-side .tm-card{animation:none}}
@container (min-width:760px){
 .tm-split{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:34px;align-items:stretch}
 .tm-side,.tm-side:empty{display:block;position:relative;margin-top:0;min-width:0;border-left:1px solid color-mix(in srgb,currentColor 20%,transparent)}
 .tm-side .tm-card{position:absolute;inset:0 0 0 34px;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:2px 8px 0 0;background:none;border:0;border-radius:0;font-size:16px;display:flex;flex-direction:column}
 .tm-side .tm-card>*{flex-shrink:0}
 .tm-side .tm-card::before{content:"";flex:1 1 0}
 .tm-side .tm-card::after{content:"";flex:1 1 var(--below,0px)}
 .tm-side .tm-card h3{font-size:1.25em}
}
@media(max-width:860px){
 .stackwrap,.edu-row{grid-template-columns:minmax(0,1fr)}
 .stack-intro{position:static}
 header{position:static!important}
 .sc{grid-template-columns:minmax(0,1fr);top:calc(12px + var(--i) * 10px);min-height:0}
 .sc-pic{min-height:0;aspect-ratio:16/9}
}
@media(max-width:520px){.rc-f{grid-template-columns:minmax(0,1fr)}.rc .stamp{width:100px;right:-2px}}
.backbtn{position:fixed;z-index:60;top:14px;left:16px;display:inline-flex;align-items:center;gap:8px;padding:10px 18px 10px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:#1C3157;color:#fff;font:600 15px/1 inherit;font-family:inherit;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.28)}
.backbtn:hover{background:#26406f}
.backbtn:focus-visible{outline:3px solid #A8BDE0;outline-offset:2px}
.backbtn[hidden]{display:none}
body.sub [data-view]:not([data-view="home"]):not([hidden]){padding-top:46px}`;
const st = document.createElement('style'); st.textContent = css; document.head.prepend(st);

/* Project page with screens beside their text: the section that goes with the current screen
   moves up beside the carousel, and goes back to its place once the carousel is scrolled away. */
let splitIO = null, splitRO = null;
SITE.splitView = function (g, p, phColors) {
  if (splitIO) splitIO.disconnect(); if (splitRO) splitRO.disconnect();
  const d = p.split;
  g.classList.remove('gal');
  g.innerHTML = `<div class="tm-split"><div class="tm-gal"></div><div class="tm-side" aria-live="polite"></div></div>
   <section class="tm-sec"><h2 class="tm-h">By the numbers</h2><ul class="tm-nums">${d.nums.map(n => `<li><b>${E(n[0])}</b>${E(n[1])}</li>`).join('')}</ul></section>
   <section class="tm-sec"><h2 class="tm-h">How it works</h2><p class="tm-intro">${E(d.intro)}</p><div class="tm-cards">${d.sections.map(c => `<div class="tm-card" data-key="${c.key}"><h3>${E(c.title)}${c.tag ? `<span class="tm-tag">${E(c.tag)}</span>` : ''}</h3>${c.html}</div>`).join('')}</div></section>`;
  const split = g.querySelector('.tm-split'), host = g.querySelector('.tm-gal'), slot = g.querySelector('.tm-side'), homes = {};
  g.querySelectorAll('.tm-card').forEach(c => { const h = document.createElement('div'); h.hidden = true; c.before(h); homes[c.dataset.key] = { card: c, home: h }; });
  let active = null, near = true, cur = 0;
  const steady = fn => {
    const moving = el => Object.values(homes).some(h => h.card.contains(el));
    const pick = [host.querySelector('.gal-frame'), ...document.querySelectorAll('[data-view="project"] .tm-sec > :not(.tm-cards), .tm-cards > *, footer')].find(el => el && !moving(el) && el.getBoundingClientRect().bottom > 0);
    const before = pick ? pick.getBoundingClientRect().top : 0;
    fn();
    if (pick) { const dd = pick.getBoundingClientRect().top - before; if (dd) scrollBy(0, dd); }
  };
  const putBack = () => { if (!active) return; const h = homes[active]; h.card.style.fontSize = ''; h.home.after(h.card); active = null; };
  const fit = () => {
    if (!active) return;
    const c = homes[active].card; c.style.fontSize = '';
    if (getComputedStyle(c).position !== 'absolute') return;
    for (let f = 16; f > 13.5 && c.scrollHeight > c.clientHeight + 1; f -= 0.5) c.style.fontSize = (f - 0.5) + 'px';
  };
  const pull = key => {
    if (!near || key === active || !homes[key]) return;
    steady(() => { putBack(); slot.appendChild(homes[key].card); homes[key].card.scrollTop = 0; active = key; fit(); });
  };
  makeGallery(host, p.gallery, phColors, n => { cur = n; pull(p.gallery[n].key); });
  if (d.note) host.insertAdjacentHTML('beforeend', `<p class="tm-note">${E(d.note)}</p>`);
  const sync = () => {
    const fr = host.querySelector('.gal-frame');
    split.style.setProperty('--below', Math.max(0, host.offsetHeight - (fr ? fr.offsetHeight : 0)) + 'px'); fit();
  };
  if ('ResizeObserver' in window) { splitRO = new ResizeObserver(sync); splitRO.observe(host); }
  sync();
  if ('IntersectionObserver' in window) {
    splitIO = new IntersectionObserver(es => {
      near = es[es.length - 1].isIntersecting;
      if (near) pull(p.gallery[cur].key); else if (active) steady(putBack);
    });
    splitIO.observe(split);
  }
};

/* Router: each nav item is its own page; a project id opens that project's page.
   Changing page jumps to the top, so nobody has to scroll back up. */
SITE.views = function (fill, phColors) {
  fill();
  /* Floating Back button: shows on every page but home, stays in view while scrolling,
     returns to the page you came from (or home if you landed here directly). */
  const back = document.createElement('button');
  back.type = 'button'; back.className = 'backbtn'; back.hidden = true;
  back.innerHTML = '<span aria-hidden="true">\u2190</span> Back';
  document.body.appendChild(back);
  const trail = [];
  back.addEventListener('click', () => { if (trail.length > 1) history.back(); else location.hash = '#home'; });
  const place = () => {
    const h = document.querySelector('header');
    const hs = h && getComputedStyle(h).position === 'sticky' ? h.getBoundingClientRect().bottom : 0;
    const c = document.querySelector('main.content');
    back.style.top = Math.max(14, hs + 14) + 'px';
    back.style.left = (c && innerWidth > 760 ? Math.max(16, c.getBoundingClientRect().left) : 16) + 'px';
  };
  addEventListener('resize', place);
  addEventListener('scroll', () => { if (!back.hidden) place(); }, { passive: true });
  const go = () => {
    const id = location.hash.slice(1) || 'home';
    if (id === 'contact') { document.getElementById('contact')?.scrollIntoView(); return; }
    if (trail.length > 1 && trail[trail.length - 2] === id) trail.pop(); else if (trail[trail.length - 1] !== id) trail.push(id);
    const p = SITE.projects.find(x => x.id === id);
    const view = p ? 'project' : (document.querySelector(`[data-view="${id}"]`) ? id : 'home');
    document.querySelectorAll('[data-view]').forEach(v => v.hidden = v.dataset.view !== view);
    document.querySelectorAll('[data-nav]').forEach(a => a.setAttribute('aria-current', a.dataset.nav === view || (p && a.dataset.nav === 'home') ? 'page' : 'false'));
    if (p) {
      const set = (k, v) => { const el = document.getElementById(k); if (el) el.textContent = v; };
      set('pk', p.kind + (p.retired ? ' · Retired' : '')); set('pn', p.name); set('pb', p.big); set('pu', p.unit); set('ps', p.sum);
      let pf = document.getElementById('pf');
      if (!pf) { pf = document.createElement('ul'); pf.id = 'pf'; pf.className = 'pf'; document.getElementById('ps').after(pf); }
      pf.innerHTML = (p.features || []).map(f => `<li><b>${f[0]}</b>${f[1]}</li>`).join('');
      pf.hidden = !(p.features && p.features.length);
      const g = document.getElementById('pg');
      if (p.split) SITE.splitView(g, p, phColors);
      else if (p.gallery && p.gallery.length) makeGallery(g, p.gallery, phColors);
      else { g.classList.remove('gal'); g.innerHTML = ''; }
    }
    scrollTo(0, 0);
    const sub = view !== 'home';
    document.body.classList.toggle('sub', sub);
    back.hidden = !sub;
    back.setAttribute('aria-label', 'Back to the previous page');
    if (sub) place();
  };
  addEventListener('hashchange', go);
  go();
};
}
