/* Site content and the screenshot gallery.
   Content comes from bo-oetjen.com as of December 2026. */
{
const ph = (label, bg, fg) => {
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900"><rect width="1440" height="900" fill="${bg}"/><rect x="60" y="60" width="1320" height="780" rx="18" fill="none" stroke="${fg}" stroke-opacity=".35" stroke-width="4"/><rect x="60" y="60" width="1320" height="64" rx="18" fill="${fg}" fill-opacity=".12"/><circle cx="104" cy="92" r="10" fill="${fg}" fill-opacity=".4"/><circle cx="136" cy="92" r="10" fill="${fg}" fill-opacity=".4"/><circle cx="168" cy="92" r="10" fill="${fg}" fill-opacity=".4"/><rect x="110" y="180" width="300" height="600" rx="12" fill="${fg}" fill-opacity=".08"/><rect x="460" y="180" width="870" height="250" rx="12" fill="${fg}" fill-opacity=".08"/><rect x="460" y="470" width="420" height="310" rx="12" fill="${fg}" fill-opacity=".08"/><rect x="910" y="470" width="420" height="310" rx="12" fill="${fg}" fill-opacity=".08"/><text x="720" y="335" font-family="Arial,Helvetica,sans-serif" font-size="56" font-weight="700" fill="${fg}" text-anchor="middle">${label}</text><text x="720" y="395" font-family="Arial,Helvetica,sans-serif" font-size="30" fill="${fg}" fill-opacity=".7" text-anchor="middle">Screenshot placeholder</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
};

const S = (name, text) => ({ name, text });

window.SITE = {
  projects: [
    { id: 'tammy-dashboard', group: 'work', kind: 'Work · Paycor', name: 'TAMmy Dashboard & SOW Builder',
      big: '22.5 → 3–4', unit: 'minutes per Statement of Work',
      cardSum: "An app I built in Claude that gives Paycor’s Technical Account Managers one connected place to build Statements of Work, follow up after customer calls, plan capacity and track the team’s results.",
      sum: "An app I built in Claude that gives Paycor's Technical Account Managers one connected place to build Statements of Work, follow up after customer calls, plan capacity, manage time off and track the team's results. A TAM builds a SOW once, the app checks it against the Legal-approved master, and that same entry feeds every statistics and capacity view. Rules handle anything that touches money, legal language or employee data, and AI only drafts where a person reviews the result.",
      gallery: [{"src": "img/tammy/4-sow-builder.webp?v=sample2", "name": "SOW Builder", "text": "The guided form with a live preview of the scope table.", "key": "builder"}, {"src": "img/tammy/6-cta-workbench.webp?v=sample2", "name": "Workbench", "text": "Customer success tasks, the SLA clock and the recap timeline, in progress.", "key": "followup"}, {"src": "img/tammy/5-tax-audits.webp?v=sample2", "name": "Tax Audits", "text": "Findings flagged for a TAM and the customer to review.", "key": "tax"}, {"src": "img/tammy/2-capacity.webp?v=sample2", "name": "Capacity Planning", "text": "Team workload over time: committed hours against available hours, by TAM and by week.", "key": "capacity"}, {"src": "img/tammy/3-product-knowledge.webp?v=sample2", "name": "Product Knowledge & Assignment", "text": "Pick a product and see which TAM knows it and has room to take it.", "key": "capacity"}, {"src": "img/tammy/1-flow-diagram.webp?v=sample2", "name": "How a SOW moves", "text": "One entry travels from the builder to every statistics view.", "key": "flow"}, {"src": "img/tammy/8-usage-statistics.webp?v=sample2", "name": "Usage Statistics", "text": "SOWs created and time saved across the team.", "key": "flow"}, {"src": "img/tammy/7-backlog.webp?v=sample2", "name": "Backlog", "text": "Ideas and planned work tracked from idea to release.", "key": "product"}],
      split: {"note": "Every screen shows made-up sample data. No real customers, rates or team details appear.", "nums": [["22.5 → 3–4 minutes per SOW", "As TAMs report it. Two timed builds in the app came in under 2 minutes."], ["25–35 minutes → a few", "Per meeting follow-up, by my estimate."], ["258 test engagements", "Matched the old calculator to the cent before the app replaced it as the only pricing source."], ["Released November 2026", "To the full TAM team, with 16 releases in under two months."]], "intro": "AI is used only where it's needed. Pricing, legal checks, tax audits and every statistic run on fixed rules, so customer and pricing data never goes to an AI model and every result can be repeated. Generative AI does two jobs, and a person always reviews the result: drafting recap emails from meeting transcripts, which TAMs edit and send themselves, and the optional explain button in Tax Audits.", "sections": [{"key": "builder", "title": "A SOW Builder with a built-in Legal check", "tag": null, "html": "<p>A four-step guided form ends in a live preview of the scope table exactly as it will print, with pricing calculated by rules. Before the Download button unlocks, the app compares the document word for word against the Legal-approved master. Only approved fields may differ. Anything else blocks the download and shows the expected text beside what's there. No AI ever writes or edits legal language.</p> <p>When Legal approves a new master, the app finds the fields to fill in, previews what changed and builds test SOWs in every layout before an admin turns it on. Every check is logged, with evidence reports ready to export.</p>"}, {"key": "flow", "title": "One entry feeds everything", "tag": null, "html": "<p class=\"lead-p\"><b>Why SOWs come back by email.</b> I delivered the app as a one-file Local Copy, with the same builder and Legal check, so every TAM could use it from day one without a Claude license or any new software. A single file like that runs on its own and can't save to the live app, so I built a bridge that brings every TAM's SOW into the shared numbers. That let the app prove its value and save the team time before I asked for any added cost. Once every TAM has a Claude license and works in the live app, this email route won't be needed.</p> <p>A TAM sends the finished SOW back to me with a pre-addressed email, never to the customer. An automated flow saves it to a folder, and the live app imports it on its own, runs the Legal check again, runs a duplicate check and credits it to the right TAM from the footer stamp. From there the same SOW shows up in usage statistics, business analytics, the forecast and capacity planning. Later, the CRM close date is matched to the SOW's final target date to measure on-time delivery.</p>"}, {"key": "tax", "title": "Tax Audits", "tag": "In beta", "html": "<p class=\"lead-p\"><b>No names or other personal details go into an audit.</b> Employees appear only as employee numbers, so the app never sees who anyone is.</p> <ul class=\"pts\"> <li><b>What it checks:</b> rules review a client's payroll reports employee by employee for withholding in work and home states, unemployment, multi-state allocation, reciprocity between states and missing tax codes.</li> <li><b>Learns from the data:</b> it works out each unemployment wage base from the amount most employees reach, and won't save a base unless at least three employees agree on it.</li> <li><b>Flags, never decides:</b> a TAM checks each finding, and the customer reviews and approves any change. The audit isn't legal or tax advice, and the customer stays responsible for how their employees' taxes are withheld.</li> <li><b>Optional AI explanation:</b> one button asks Claude to explain a finding in plain language and shows exactly what will be sent first, never a name, employee number, address or dollar amount.</li> <li><b>Clean close:</b> name columns in uploads are never stored, and employee-level data is cleared once the audit's close file is saved. Each audit ends with an internal review workbook and a clean copy of the findings for the customer to review.</li> </ul>"}, {"key": "capacity", "title": "Capacity Planning and \"Who can take it?\"", "tag": null, "html": "<p>Committed hours come from the service dates on each SOW and are set against each TAM's available hours, less holidays and approved time off, in a weekly heatmap. A product knowledge matrix scores every TAM on 100 products and features. \"Who can take it?\" ranks TAMs by what they know about a product, then by their open hours over the next four weeks, so assigning new work takes one step instead of two separate lookups.</p>"}, {"key": "followup", "title": "Faster follow-up after every customer call", "tag": null, "html": "<p>By hand, a meeting follow-up takes 20 to 30 minutes to draft, then about 5 more to log the sent email as activity on the customer's record. In the app it takes a few minutes. These times are my own estimate.</p> <p>Drafting is live today in My Meetings. It lists each TAM's recent customer meetings, and for any one of them Claude reads the transcript and drafts the follow-up email in three versions (Standard, Shorter and Executive-ready) under a strict rule never to invent facts, names, dates or commitments. The TAM adds notes, edits, and drops a finished draft straight into their email drafts, ready to send. Color-coded status pills show which recaps are still owed, counting working days only, and managers get a follow-up view for their team.</p> <p>Logging moves into the same place with the Workbench, which I'm iterating on now ahead of a connection to our customer success platform that's expected to go live in January 2027. A sent recap and its meeting post to the matching customer success task's timeline in one step, alongside an SLA clock that pauses only with a reason and due-date changes that wait for approval.</p>"}, {"key": "product", "title": "Built and run like a product", "tag": null, "html": "<p>I designed my own release workflow so the app could grow quickly without one piece of work undoing another. Each area of the app gets its own Claude chat, which keeps its updates focused on that area. Every change is the smallest one possible, tested on its own copy and approved by me in plain language. Approved updates from every chat gather in one publishing queue, and a single Publisher chat checks them for conflicts and releases them together, so no chat can publish over another.</p> <p>Admin Controls add a Testing / Live switch, rates that take effect on a set date with a reason and history for every change, a team roster that drives approvals across the app, and page-by-page control over what each group can see.</p>"}, {"key": "also", "title": "Also in the app", "tag": null, "html": "<p>A time-off calendar with manager approvals, an engagement intake board, and a Links &amp; Resources page that replaced scattered bookmarks.</p>"}]} },
    { id: 'uc-command-center', group: 'school', kind: 'Personal · School', name: 'UC Command Center',
      big: '10', unit: 'tools in one app, from Canvas sync to practice exams',
      sum: "An app I built in Claude that runs my whole degree. It pulls my grades from Canvas in one click and brings in each week’s assignments and lecture documents, then handles weekly planning, a GPA simulator, formatted notes that export to PDF and Markdown, academic advising and degree planning, and certification coursework with a plan for each. Its study stats show how my time translates into grades, and it even writes practice exams from my notes and grades them right in the app.",
      features: [
        ['Canvas sync', 'Grades pulled from Canvas in one click and imported automatically, plus each week’s assignments and lecture documents brought in with their course.'],
        ['Weekly planning', 'Tasks grouped by course and urgency, a time-left-today estimate, and unfinished study steps that roll forward on their own.'],
        ['Calendar', 'Assignments, UC academic dates, holidays, class meetings and my work time off in one month view.'],
        ['Grades and GPA', 'A grade book per course and a GPA simulator that follows each syllabus’s drop rules, with what-if scores kept apart from real ones.'],
        ['Formatted notes', 'A rich editor that keeps formatting and colors when I paste from Obsidian, builds lists as I type, and exports to PDF and Markdown.'],
        ['Course documents', 'Syllabi, assignments and screenshots uploaded, named and kept with their course.'],
        ['Practice quizzes and exams', 'Quiz blocks inside my notes, plus a tab where Claude writes practice quizzes and exams from my notes and grades them right in the app.'],
        ['Academic advising and planning', 'Requirements left, courses I can register for next, alternative degree plans and a log of advisor replies.'],
        ['Certification courses and planning', 'Each AI certification run like a course, from planning through notes, scores and an exam guide.'],
        ['Study insights', 'Study time by course and week set against grades, showing how the hours I put in translate into results.'],
        ['Built like a product', 'Installed as a Mac app, synced across my devices, with its own feature backlog from idea to done.']
      ],
      gallery: [{"src": "img/uc/01-this-week.webp?v=1", "name": "This Week", "text": "The week planned around study hours, with tasks by day and some already done."}, {"src": "img/uc/02-task-detail.webp?v=1", "name": "Task details", "text": "One task’s time estimate, sub-tasks, comments and timer."}, {"src": "img/uc/03-calendar.webp?v=1", "name": "Calendar", "text": "Due dates, class days, UC dates and holidays, filtered by course."}, {"src": "img/uc/04-calendar-settings.webp?v=1", "name": "Calendar Settings", "text": "Study hours by day, semester dates and class times that drive weekly planning."}, {"src": "img/uc/05-advising-overview.webp?v=1", "name": "Academic Advising", "text": "Credit progress toward the degree, action items and the advisor card."}, {"src": "img/uc/06-course-plan.webp?v=1", "name": "Course Plan", "text": "The recommended path to graduation, term by term."}, {"src": "img/uc/07-requirements.webp?v=1", "name": "Requirements", "text": "Every program course with its prerequisite rule and status."}, {"src": "img/uc/08-advisor-questions.webp?v=1", "name": "Advisor Questions", "text": "Questions for the advisor, with the answers logged."}, {"src": "img/uc/09-notes-quiz-blocks.webp?v=1", "name": "Notes", "text": "Formatted notes for each course and certification, with the quiz block menu open."}, {"src": "img/uc/10-quiz-exam-prep.webp?v=1", "name": "Quiz/Exam Prep", "text": "Pick what a practice set covers and which past quizzes and exams set the style, plus saved sets."}, {"src": "img/uc/11-course-overview.webp?v=1", "name": "Course Overview", "text": "How a course’s grade is weighted, plus instructor details."}, {"src": "img/uc/12-grades-rules.webp?v=1", "name": "Grades", "text": "Scores with the syllabus rules applied, such as dropping the lowest quiz."}, {"src": "img/uc/13-statistics.webp?v=1", "name": "Statistics", "text": "Study hours by week across every course."}, {"src": "img/uc/14-statistics-week.webp?v=1", "name": "A Week in Detail", "text": "What made up one week’s study hours, task by task."}, {"src": "img/uc/15-statistics-courses.webp?v=1", "name": "Time and Grades", "text": "Hours spent and grades by course, side by side."}] },
    { id: 'family-cruise-planner', group: 'life', kind: 'Personal · Family', name: 'Family Cruise Planner',
      big: '12', unit: 'travelers planning without a group text',
      sum: "A shared planner that lets several families plan a milestone Alaska cruise and own their own decisions.",
      gallery: [{"src": "img/trip/01-compare-sailings.webp?v=1", "name": "Compare Sailings", "text": "Every sailing from three cruise lines side by side, with prices."}, {"src": "img/trip/02-cruise-lines.webp?v=1", "name": "Cruise Lines", "text": "The three cruise lines compared on what matters to the group."}, {"src": "img/trip/03-ports-of-call.webp?v=1", "name": "Ports of Call", "text": "The route north, stop by stop, with what there is to do at each port."}, {"src": "img/trip/04-excursions.webp?v=1", "name": "Excursions", "text": "Shore excursions at each port, with who has signed up and what it costs."}, {"src": "img/trip/05-travelers.webp?v=2", "name": "Travelers", "text": "Every family and traveler, with passport, flight and Denali checks."}, {"src": "img/trip/05b-family-totals.webp?v=1", "name": "Family excursion totals", "text": "Each family’s excursions and what each person pays, kept apart from the trip budget."}, {"src": "img/trip/06-traveler-edit.webp?v=1", "name": "Traveler details", "text": "One traveler’s cabin, flights, Denali plans and passport date."}, {"src": "img/trip/07-all-tasks.webp?v=1", "name": "All Tasks", "text": "Tasks assigned to people or whole families, with overdue reminders by email."}, {"src": "img/trip/08-calendar.webp?v=1", "name": "Calendar", "text": "Tasks, payment dates and the sail date on one calendar, colored by family."}, {"src": "img/trip/09-budget.webp?v=1", "name": "Budget & Prices", "text": "The whole trip against the budget: what is paid, booked and still an estimate."}] },
    { id: 'weekly-planner', group: 'school', kind: 'AI workflow · Claude Skill', name: 'Self-Syncing Weekly Planner', retired: true,
      big: '11', unit: 'iterations, each adding features for real scheduling and prioritizing needs',
      sum: "A Claude Skill that reconciled my planner with my task list on one command and never changed a real due date. Since retired: the UC Command Center now does its job.",
      gallery: [] },
    { id: 'fraud-classifier', group: 'school', kind: 'Coursework · CS 1010', name: 'Insurance Fraud Classifier',
      big: '0.812', unit: 'AUC for the SVM (decision tree: 0.685)',
      sum: "Decision Tree vs. SVM on 1,000 claims, recommended by the cost of a missed fraud, not accuracy alone.",
      gallery: [] }
  ],
  also: [
    { name: 'Etch AI Consulting', kind: 'Planned venture · after graduation', sum: 'A flat-fee AI consulting practice for Cincinnati small businesses: business plan, 10-year expansion model, brand system and a nine-page hand-coded concept site.' },
    { name: 'Coursework', kind: 'University of Cincinnati · Fall 2026 · Spring 2027', sum: 'Machine learning in Orange, Power BI on Netflix and Cincinnati crash data, SQL Server and T-SQL, and web design. Next, starting January 11: Machine Learning and Applied Mathematics for AI.' },
    { name: 'Fantasy Football Draft Board', kind: 'Built and used · decision tool', sum: 'A live draft assistant built the morning of a draft and used to run it: about 130 players ranked by tier, scarcity alerts and an “on the clock” pick recommendation. A version for next season is on the list.' }
  ],
  roles: [
    { when: 'Mar 2020 – now', title: 'Principal Technical Account Manager', note: 'Senior TAM before that. Paycor’s first TAM: shaped the new role and helped build the team as it grew to 27 people earning about $3M a year. Built the TAMmy Dashboard and SOW Builder.' },
    { when: 'Mar 2017 – Mar 2020', title: 'Senior Premier Customer Consultant', note: 'One of the first members of the Premier team. Owned a book of four of Paycor’s largest enterprise clients.' },
    { when: 'Sep 2014 – Mar 2017', title: 'Senior Customer Payroll Advocate', note: 'Supported about 500 customers on payroll, tax compliance, NACHA and product questions.' }
  ],
  skills: ['Claude (Skills, Projects, MCP)', 'Copilot Studio', 'Workflow automation', 'Prompt design', 'SQL Server / T-SQL', 'Power BI', 'HTML · CSS · JavaScript', 'R', 'Git / GitHub', 'Salesforce', 'Gainsight', 'Technical discovery', 'Enterprise HCM (payroll, tax)', 'Training & enablement'],
  placeholder: ph,
  esc: t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
};

/* Gallery: one picture at a time in a fixed frame, round arrows on its sides,
   bold-name caption, dots and "3 of 6". Click to enlarge on a dark full screen;
   arrow keys move, Escape or a click on the dark background closes. Nothing scrolls sideways. */
const css = `
.gal{--g-acc:#111;--g-ink:#111;--g-btn:#fff;--g-r:10px}
.gal-frame{position:relative;aspect-ratio:16/10;border-radius:var(--g-r);overflow:hidden;background:#0002}
.gal-frame img{display:block;width:100%;height:100%;object-fit:cover;object-position:top;cursor:zoom-in;transition:opacity .25s}
.gal-btn{position:absolute;top:50%;translate:0 -50%;width:48px;height:48px;border-radius:50%;border:0;background:var(--g-btn);color:var(--g-acc);box-shadow:0 2px 10px #0004;display:grid;place-items:center;cursor:pointer;z-index:2}
.gal-btn svg{width:22px;height:22px}
.gal-btn.prev{left:12px}.gal-btn.next{right:12px}
.gal-btn:focus-visible,.gal-frame img:focus-visible{outline:3px solid var(--g-acc);outline-offset:3px}
.gal-cap{margin:14px 0 0;color:var(--g-ink);font-size:16px;line-height:1.45}
.gal-cap b{font-weight:800}
.gal-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px;flex-wrap:wrap}
.gal-dots{display:flex;gap:4px;flex-wrap:wrap}
.gal-dots button{width:28px;height:28px;border:0;background:none;padding:0;cursor:pointer;display:grid;place-items:center}
.gal-dots button::after{content:"";width:10px;height:10px;border-radius:50%;background:var(--g-ink);opacity:.25}
.gal-dots button[aria-current=true]::after{opacity:1;background:var(--g-acc)}
.gal-count{font-size:14px;color:var(--g-ink);font-variant-numeric:tabular-nums}
.lb{position:fixed;inset:0;background:rgba(8,8,10,.94);z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:56px 16px 24px;gap:14px}
.lb[hidden],.gal-btn[hidden],.gal-foot[hidden]{display:none}
.lb img{max-width:min(100%,1400px);max-height:calc(100% - 90px);object-fit:contain;border-radius:6px}
.lb.tall{justify-content:flex-start;overflow-y:auto;overflow-x:hidden}
.lb.tall img{max-height:none;width:min(100%,1000px);max-width:100%;height:auto;flex:none}
.lb.tall .gal-btn,.lb.tall .lb-x{position:fixed}
.lb.tall .lb-cap{flex:none;padding-bottom:8px}
.lb .gal-btn{background:#fff;color:#111}
.lb .gal-btn.prev{left:max(12px,2vw)}.lb .gal-btn.next{right:max(12px,2vw)}
.lb-cap{color:#eee;text-align:center;max-width:70ch;font-size:16px}
.lb-cap b{color:#fff}
.lb-x{position:absolute;top:10px;right:12px;width:44px;height:44px;border-radius:50%;border:0;background:#fff2;color:#fff;font-size:26px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.gal-frame img{transition:none}}`;
const st = document.createElement('style'); st.textContent = css; document.head.prepend(st);

const arrow = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'}"/></svg>`;

let lb;
function lightbox() {
  if (lb) return lb;
  lb = document.createElement('div');
  lb.className = 'lb'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Enlarged screenshot');
  lb.innerHTML = `<button class="lb-x" aria-label="Close">×</button><button class="gal-btn prev" aria-label="Previous screenshot">${arrow(0)}</button><img alt=""><button class="gal-btn next" aria-label="Next screenshot">${arrow(1)}</button><p class="lb-cap"></p>`;
  document.body.appendChild(lb);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  lb.querySelector('.lb-x').onclick = close;
  lb.querySelector('.prev').onclick = () => lb.g.go(-1, true);
  lb.querySelector('.next').onclick = () => lb.g.go(1, true);
  lb.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') lb.g.go(-1, true);
    if (e.key === 'ArrowRight') lb.g.go(1, true);
  });
  return lb;
  function close() { lb.hidden = true; document.body.style.overflow = ''; lb.g?.focus(); }
}

window.makeGallery = function (host, slides, colors, onShow) {
  const [bg, fg] = colors || ['#e8e8e8', '#333'];
  const items = slides.map(s => ({ ...s, url: s.src || ph(s.name, bg, fg) }));
  let i = 0;
  host.classList.add('gal');
  host.innerHTML = `<div class="gal-frame"><img tabindex="0" alt=""><button class="gal-btn prev" aria-label="Previous screenshot">${arrow(0)}</button><button class="gal-btn next" aria-label="Next screenshot">${arrow(1)}</button></div><p class="gal-cap" aria-live="polite"></p><div class="gal-foot"><div class="gal-dots">${items.map((s, n) => `<button aria-label="Show ${SITE.esc(s.name)}"></button>`).join('')}</div><span class="gal-count"></span></div>`;
  const img = host.querySelector('img'), cap = host.querySelector('.gal-cap'), cnt = host.querySelector('.gal-count'), dots = [...host.querySelectorAll('.gal-dots button')];
  if (items.length < 2) { host.querySelectorAll('.gal-btn, .gal-foot').forEach(el => el.hidden = true); }
  /* Auto-advance: next photo every 10 seconds. Any use of the arrows, dots, keys, swipe or the
     enlarged view stops it, and so does a touch on the photos or their text on a phone; it starts
     again after a minute with no use. It also waits while the pointer is over the photos or their text, while the page or carousel is out of view, and never
     runs for people who ask their device to reduce motion. */
  let timer = null;
  const times = () => Object.assign({ auto: 10000, idle: 60000 }, SITE.galTimes || {});
  const still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let hovering = false;
  const zone = () => host.closest('.tm-split') || host;
  setTimeout(() => {
    const z = zone();
    z.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hovering = true; });
    z.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hovering = false; });
    z.addEventListener('touchstart', () => used(), { passive: true });
  });
  const canRun = () => {
    if (document.hidden || host.closest('[hidden]')) return false;
    if (lb && !lb.hidden) return false;
    if (hovering) return false;
    const r = host.getBoundingClientRect();
    return r.bottom >= 0 && r.top <= (innerHeight || document.documentElement.clientHeight);
  };
  const schedule = ms => {
    clearTimeout(timer);
    if (still || items.length < 2) return;
    timer = setTimeout(() => {
      if (!host.isConnected) return;
      if (canRun()) { show((i + 1) % items.length); preload(); }
      schedule(times().auto);
    }, ms);
  };
  const preload = () => { const n = items[(i + 1) % items.length]; if (n.src) new Image().src = n.url; };
  const used = () => schedule(times().idle);
  const g = {
    go(d, inLb) { used(); show((i + d + items.length) % items.length, inLb); },
    focus() { img.focus(); }
  };
  function show(n, inLb) {
    i = n; const s = items[i];
    img.src = s.url; img.alt = s.name + ': ' + s.text;
    cap.innerHTML = `<b>${SITE.esc(s.name)}.</b> ${SITE.esc(s.text)}`;
    cnt.textContent = `${i + 1} of ${items.length}`;
    dots.forEach((b, k) => b.setAttribute('aria-current', k === i));
    if (onShow) onShow(i);
    if (inLb && lb && !lb.hidden) fillLb();
  }
  function fillLb() {
    const s = items[i];
    const li = lb.querySelector('img');
    li.onload = () => { lb.classList.toggle('tall', li.naturalHeight > li.naturalWidth * 1.2); };
    lb.classList.remove('tall'); lb.scrollTop = 0;
    li.src = s.url; li.alt = img.alt;
    if (li.complete && li.naturalWidth) li.onload();
    lb.querySelector('.lb-cap').innerHTML = `<b>${SITE.esc(s.name)}.</b> ${SITE.esc(s.text)} <span style="opacity:.7">· ${i + 1} of ${items.length}</span>`;
  }
  function open() { lightbox(); lb.g = g; lb.querySelectorAll('.gal-btn').forEach(b => b.hidden = items.length < 2); fillLb(); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lb-x').focus(); }
  host.querySelector('.prev').onclick = () => g.go(-1);
  host.querySelector('.next').onclick = () => g.go(1);
  dots.forEach((b, k) => b.onclick = () => { used(); show(k); });
  img.onclick = () => { used(); open(); };
  img.onkeydown = e => { if (e.key === 'Enter') { used(); open(); } if (e.key === 'ArrowLeft') g.go(-1); if (e.key === 'ArrowRight') g.go(1); };
  let x0 = null;
  img.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  img.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) g.go(dx < 0 ? 1 : -1); x0 = null; });
  show(0);
  preload();
  schedule(times().auto);
};

/* Hash routing between the home page and a project page. */
window.route = function (renderHome, renderProject) {
  const go = () => {
    const id = location.hash.slice(1);
    const p = SITE.projects.find(x => x.id === id);
    document.getElementById('home').hidden = !!p;
    document.getElementById('project').hidden = !p;
    if (p) { renderProject(p); scrollTo(0, 0); }
    else if (id && document.getElementById(id)) document.getElementById(id).scrollIntoView();
  };
  renderHome();
  addEventListener('hashchange', go);
  go();
};
}
