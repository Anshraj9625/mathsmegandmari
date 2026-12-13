const ICONS = {
  play: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  shuffle: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`,
  check: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  rotate: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
  eye: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>`,
  book: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  fileText: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  target: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  arrowLeft: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  arrowRight: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  clock: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  sun: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
};

const app = document.querySelector("#app");
function readStore(k, fallback) {
  try {
    const v = localStorage.getItem(k);
    return v === null ? fallback : JSON.parse(v);
  } catch {
    return fallback;
  }
}
let progress = readStore("mq-progress", {});
let awarded = readStore("mq-awarded", {});
let srs = readStore("mq-srs", {});
let notes = readStore("mq-notes", {});
let xp = Number(readStore("mq-xp", 0));
let mode = "home", ti = 0, qi = 0, reveal = false, queue = [], qpos = 0, score = 0;
let quizTitle = "Quiz";
let lastQuizMode = { kind: "mixed", ti: 0 };
let quizStartMs = 0;
let quizDurationSec = 0;
let quizElapsedSec = 0;
let quizResults = [];
let timerId = null;

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function updateTimerEl() {
  const el = document.querySelector("#quiz-timer");
  if (!el) return;
  const elapsed = Math.floor((Date.now() - quizStartMs) / 1000);
  if (quizDurationSec > 0) {
    const rem = Math.max(0, quizDurationSec - elapsed);
    el.textContent = fmtTime(rem);
    el.style.color = rem <= 120 ? "var(--warn)" : "";
    if (rem === 0) {
      stopTimer();
      quizElapsedSec = quizDurationSec;
      qpos = queue.length;
      renderQuiz();
    }
  } else {
    el.textContent = fmtTime(elapsed);
  }
}

function save() {
  try {
    localStorage.setItem("mq-progress", JSON.stringify(progress));
    localStorage.setItem("mq-awarded", JSON.stringify(awarded));
    localStorage.setItem("mq-srs", JSON.stringify(srs));
    localStorage.setItem("mq-notes", JSON.stringify(notes));
    localStorage.setItem("mq-xp", JSON.stringify(xp));
  } catch {}
  document.querySelector("#xp").innerHTML = `<strong>${xp}</strong> XP`;
}

function scheduleSrs(key, rating) {
  const now = Date.now();
  const prev = srs[key];
  let mins = 10;
  if (rating === "hard") mins = 1440;
  else if (rating === "good") {
    mins = prev && prev.rating === "good" ? Math.min(43200, prev.interval * 2) : 4320;
  }
  srs[key] = { interval: mins, due: now + mins * 60000, rating };
}

function dueCount() {
  const now = Date.now();
  return Object.keys(srs).filter((k) => srs[k] && srs[k].due <= now).length;
}

function startDueQuiz() {
  const now = Date.now();
  const items = [];
  Object.keys(srs).forEach((k) => {
    if (!srs[k] || srs[k].due > now) return;
    const parts = k.split("-");
    const i = Number(parts[0]), j = Number(parts[1]);
    if (topics[i] && topics[i].questions[j]) {
      items.push({ q: topics[i].questions[j], ti: i, qi: j });
    }
  });
  if (!items.length) return;
  lastQuizMode = { kind: "due", ti: 0 };
  makeQuiz(items, `Due review · ${items.length} ${items.length === 1 ? "question" : "questions"}`);
}

function fmtInterval(mins) {
  if (mins < 60) return `${mins}m`;
  if (mins < 1440) return `${Math.round(mins / 60)}h`;
  return `${Math.round(mins / 1440)}d`;
}

function awardXpOnce(key) {
  if (!awarded[key]) {
    awarded[key] = true;
    xp += 10;
  }
}

function fmtMath(html) {
  return String(html)
    .split(/(<[^>]+>)/g)
    .map((part) => {
      if (part.startsWith("<")) return part;
      return part
        .replace(/\^\(([^)]+)\)/g, "<sup>$1</sup>")
        .replace(/\^([−\-]?(?:\d+|[a-z]))/g, "<sup>$1</sup>");
    })
    .join("");
}

function safe(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function doneCount(i) {
  const prefix = String(i);
  return Object.keys(progress).filter(
    (k) => k.split("-")[0] === prefix && progress[k] === "got"
  ).length;
}

function retryCount() {
  return Object.keys(progress).filter((k) => progress[k] === "retry").length;
}

function goHome() {
  stopTimer();
  mode = "home";
  renderHome();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHome() {
  mode = "home";
  save();
  const totalQ = topics.reduce((a, t) => a + t.questions.length, 0);
  const completed = topics.reduce((a, _, i) => a + doneCount(i), 0);
  const flagged = retryCount();
  const due = dueCount();
  const overallPct = totalQ ? Math.round((completed / totalQ) * 100) : 0;

  app.innerHTML = `<div class="view-enter">
    <section class="hero">
      <div>
        <div class="eyebrow">Semester 1 · Discrete Mathematics</div>
        <h1>GANDMARI MATHS</h1>
        <blockquote class="quote">“maths me meri mar gyi hai gaand mujhe bannna nahi engineer me hu ek raand”</blockquote>
        <p class="hero-desc">Eight mock-test concepts, short lessons, worked solutions and 160 practice questions. Try each problem on paper before revealing the working.</p>
        <div class="actions">
          <button class="btn btn-lg btn-accent" onclick="startMixed()">${ICONS.shuffle}<span>Start mixed quiz</span></button>
          <button class="btn btn-lg btn-secondary" onclick="startMockPaper()">${ICONS.fileText}<span>Mock paper (8Q)</span></button>
          <button class="btn btn-lg btn-secondary" onclick="startTimedMock()">${ICONS.clock}<span>Timed mock (15m)</span></button>
          <button class="btn btn-lg btn-ghost" onclick="openTopic(0)">${ICONS.play}<span>Start topic 1</span></button>
        </div>
      </div>
      <aside class="summary-panel" aria-label="Overall progress">
        <div>
          <div class="summary-label">Mastered across all topics</div>
          <div class="summary-big">${completed}<span> / ${totalQ}</span></div>
        </div>
        <div class="meter" role="progressbar" aria-valuenow="${overallPct}" aria-valuemin="0" aria-valuemax="100">
          <i style="width:100%;transform:scaleX(${overallPct / 100})"></i>
        </div>
        <div class="summary-rows">
          <div class="summary-row"><span>Topics</span><strong>${topics.length}</strong></div>
          <div class="summary-row"><span>Practice questions</span><strong>${totalQ}</strong></div>
          <div class="summary-row"><span>Flagged for review</span><strong>${flagged}</strong></div>
          <div class="summary-row"><span>Due today (SRS)</span><strong>${due}</strong></div>
        </div>
        <div class="row">
          ${due > 0 ? `<button class="btn btn-primary" style="flex:1" onclick="startDueQuiz()">${ICONS.clock}<span>Study ${due} due</span></button>` : ""}
          ${flagged > 0 ? `<button class="btn btn-warn" style="flex:1" onclick="startFlagged()">${ICONS.rotate}<span>Review ${flagged} flagged</span></button>` : ""}
        </div>
      </aside>
    </section>

    <div class="bar">
      <h2>Topics</h2>
      <span class="muted">Select a module to study</span>
    </div>
    <div class="grid">
      ${topics
        .map((t, i) => {
          const n = doneCount(i);
          const count = t.questions.length;
          const pct = Math.round((n / count) * 100);
          return `<article class="topic-card" role="button" tabindex="0" onclick="openTopic(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openTopic(${i})}">
            <div class="topic-head">
              <span class="tag">${String(i + 1).padStart(2, "0")}</span>
              <span class="topic-count">${n} / ${count}</span>
            </div>
            <div class="topic-title">${safe(t.title.slice(4))}</div>
            <div class="topic-sub">${safe(t.subtitle)}</div>
            <div class="meter"><i style="width:100%;transform:scaleX(${pct / 100})"></i></div>
            <div class="topic-foot">
              <span class="num">${pct}% mastered</span>
              <span>Mock solution + ${count} questions</span>
            </div>
          </article>`;
        })
        .join("")}
    </div>
  </div>`;
}

function openTopic(i, startQ = 0) {
  stopTimer();
  ti = i;
  qi = startQ;
  reveal = false;
  mode = "topic";
  renderTopic();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

let searchState = { q: "", topic: "all", status: "all" };

function stripHtml(s) {
  return String(s).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

const CHEAT_SHEET = [
  { ti: 0, title: "Mixture constraints and probability", formula: "aL + bR = C\ncL + dR = D\nP(two drones, no repl.) = (L/N) × ((L−1)/(N−1))", note: "Scale both equations to eliminate one variable. On draws without replacement, reduce both numerator and denominator by 1." },
  { ti: 1, title: "Differentiation and energy area", formula: "d/dx (axⁿ) = naxⁿ⁻¹\n∫ₐᵇ f(x) dx = F(b) − F(a)\nf_avg = (1 / (b − a)) ∫ₐᵇ f(x) dx", note: "Derivative gives instantaneous rate; definite integral gives accumulated area; divide by interval width for average value." },
  { ti: 2, title: "Logic circuits and Boolean minimization", formula: "¬(A ∧ B) = ¬A ∨ ¬B\n¬(A ∨ B) = ¬A ∧ ¬B\nGroup adjacent 1s in powers of 2 (K-map)", note: "Build the truth table first, circle the largest valid rectangles of 1s (wrapping edges allowed), and apply De Morgan laws." },
  { ti: 3, title: "Computability and Cantor diagonalization", formula: "Finite strings Σ*: countable (list by length)\nInfinite binary sequences {0,1}ᴺ: uncountable\nFlip diagonal bit: dₙ = 1 − bₙₙ", note: "The constructed sequence differs from row n at position n, so no list can contain every infinite sequence." },
  { ti: 4, title: "Formal proofs and edge cases", formula: "Direct: assume P, derive Q\nContrapositive: ¬Q ⇒ ¬P\nInduction: P(base) ∧ (P(k) ⇒ P(k+1))", note: "Check small/edge cases (0, 1, negatives) early. Contrapositive is often cleaner for parity and divisibility proofs." },
  { ti: 5, title: "Advanced counting and inclusion–exclusion", formula: "|A ∪ B| = |A| + |B| − |A ∩ B|\n|⋃ᵢ Aᵢ| = Σ|Aᵢ| − Σ|Aᵢ∩Aⱼ| + Σ|Aᵢ∩Aⱼ∩Aₖ| − …", note: "Count total strings, then subtract strings missing 1 required symbol, add back missing 2, and alternate signs." },
  { ti: 6, title: "Recurrences and Master theorem", formula: "T(n) = aT(n/b) + g(n),  c = log_b(a)\ng(n) = O(n^(c−ε)) ⇒ Θ(nᶜ)\ng(n) = Θ(nᶜ) ⇒ Θ(nᶜ log n)", note: "Compare g(n) against n^(log_b a). If g(n) dominates polynomially and satisfies regularity, T(n) = Θ(g(n))." },
  { ti: 7, title: "Generating functions and constraints", formula: "1 + x + x² + … = 1 / (1 − x)\n[xⁿ] (1 − x)⁻ᵏ = C(n + k − 1, k − 1)\nMultiply factors for independent choices", note: "Encode each depot's allowed counts as a polynomial/series, multiply them, and read the coefficient of xⁿ." }
];

function openCheatSheet() {
  stopTimer();
  mode = "cheatsheet";
  app.innerHTML = `<div class="view-enter">
    <div class="bar">
      <div>
        <div class="eyebrow" style="margin-bottom:4px">Last-minute revision</div>
        <h2>Formula cheat sheet</h2>
      </div>
      <div class="row">
        <span class="muted">8 core topics</span>
        <button class="btn btn-secondary" style="height:32px;padding:0 12px;font-size:13px" onclick="window.print()">${ICONS.fileText}<span>Print</span></button>
      </div>
    </div>
    <div class="grid">
      ${CHEAT_SHEET.map(
        (c) => `<article class="box" style="margin-bottom:0;display:flex;flex-direction:column;gap:8px">
          <div class="topic-head">
            <span class="tag">${String(c.ti + 1).padStart(2, "0")}</span>
            <button class="btn btn-ghost" style="height:28px;padding:0 10px;font-size:12px" onclick="openTopic(${c.ti})">Open topic</button>
          </div>
          <div class="topic-title">${safe(c.title)}</div>
          <pre class="cheat-formula">${safe(c.formula)}</pre>
          <div class="topic-sub">${safe(c.note)}</div>
        </article>`
      ).join("")}
    </div>
  </div>`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openSearch() {
  stopTimer();
  mode = "search";
  renderSearch();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderSearch() {
  mode = "search";
  const qVal = searchState.q;
  app.innerHTML = `<div class="view-enter">
    <div class="bar">
      <div>
        <div class="eyebrow" style="margin-bottom:4px">Browse all questions</div>
        <h2>Search and filter</h2>
      </div>
      <span class="muted num" id="search-count"></span>
    </div>
    <div class="filters">
      <input id="search-input" class="field" type="search" placeholder="Search questions" value="${safe(qVal)}" oninput="searchState.q=this.value;updateSearchResults()">
      <select id="search-topic" class="field" aria-label="Filter by topic" onchange="searchState.topic=this.value;updateSearchResults()">
        <option value="all">All topics</option>
        ${topics.map((t, i) => `<option value="${i}" ${searchState.topic === String(i) ? "selected" : ""}>${i + 1}. ${safe(t.title.slice(4))}</option>`).join("")}
      </select>
      <select id="search-status" class="field" aria-label="Filter by status" onchange="searchState.status=this.value;updateSearchResults()">
        <option value="all" ${searchState.status === "all" ? "selected" : ""}>All statuses</option>
        <option value="unseen" ${searchState.status === "unseen" ? "selected" : ""}>Unseen</option>
        <option value="retry" ${searchState.status === "retry" ? "selected" : ""}>Review again</option>
        <option value="got" ${searchState.status === "got" ? "selected" : ""}>Mastered</option>
      </select>
    </div>
    <div class="search-list" id="search-results"></div>
  </div>`;
  updateSearchResults();
}

function updateSearchResults() {
  const box = document.querySelector("#search-results");
  const countEl = document.querySelector("#search-count");
  if (!box || !countEl) return;
  const term = searchState.q.trim().toLowerCase();
  const matches = [];
  topics.forEach((t, i) => {
    if (searchState.topic !== "all" && searchState.topic !== String(i)) return;
    t.questions.forEach((q, j) => {
      const st = progress[i + "-" + j] || "unseen";
      if (searchState.status !== "all" && searchState.status !== st) return;
      const plain = stripHtml(q.q + " " + q.a + " " + q.e).toLowerCase();
      if (term && !plain.includes(term)) return;
      matches.push({ ti: i, qi: j, q, st });
    });
  });
  const totalQ = topics.reduce((a, t) => a + t.questions.length, 0);
  countEl.textContent = `${matches.length} / ${totalQ} matching`;
  if (!matches.length) {
    box.innerHTML = `<div class="box"><div class="box-body">No questions match those filters.</div></div>`;
    return;
  }
  box.innerHTML = matches
    .slice(0, 60)
    .map((m) => {
      const label = m.st === "got" ? "Mastered" : m.st === "retry" ? "Review again" : "Unseen";
      const cls = m.st === "got" ? "got" : m.st === "retry" ? "retry" : "";
      const preview = stripHtml(m.q.q);
      return `<button class="search-item" onclick="openTopic(${m.ti}, ${m.qi})">
        <div>
          <div class="search-item-meta">${m.ti + 1}. ${safe(topics[m.ti].title.slice(4))} · Q${m.qi + 1}</div>
          <div class="search-item-title">${safe(preview.length > 140 ? preview.slice(0, 140) + "…" : preview)}</div>
        </div>
        <span class="qstatus ${cls}">${label}</span>
      </button>`;
    })
    .join("");
}

function jumpQuestion(index) {
  qi = index;
  reveal = false;
  renderTopic();
}

function topicLinks() {
  return `<nav class="topic-links" aria-label="Topics">${topics
    .map(
      (t, i) =>
        `<button class="${mode === "topic" && ti === i ? "active" : ""}" onclick="openTopic(${i})">${i + 1}. ${safe(t.title.slice(4))}</button>`
    )
    .join("")}</nav>`;
}

let kmapVars = 3; // 2 (2x2), 3 (2x4), or 4 (4x4)
let kmapCells2 = [0, 1, 1, 1];
let kmapCells3 = [0, 1, 1, 0, 0, 1, 1, 1]; // indexed by minterm 0..7
let kmapCells4 = [1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1]; // indexed by minterm 0..15
const KMAP_COLORS = ["#7be0c3", "#f5b759", "#7aa7ff", "#f28b9a", "#b695f8", "#6ed4a0"];

function kmapCellsArr() {
  return kmapVars === 2 ? kmapCells2 : kmapVars === 3 ? kmapCells3 : kmapCells4;
}

function kmapSetVars(n) {
  kmapVars = n;
  const el = document.querySelector("#kmap-panel");
  if (el) el.innerHTML = buildKmapInner();
}

function kmapToggle(m) {
  const arr = kmapCellsArr();
  arr[m] = arr[m] ? 0 : 1;
  const el = document.querySelector("#kmap-panel");
  if (el) el.innerHTML = buildKmapInner();
}

function kmapAction(act) {
  const arr = kmapCellsArr();
  const ex = kmapVars === 2
    ? [0, 1, 1, 1]
    : kmapVars === 3
    ? [0, 1, 1, 0, 0, 1, 1, 1]
    : [1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1];
  for (let i = 0; i < arr.length; i++) {
    if (act === "clear") arr[i] = 0;
    else if (act === "invert") arr[i] = arr[i] ? 0 : 1;
    else if (act === "example") arr[i] = ex[i];
  }
  const el = document.querySelector("#kmap-panel");
  if (el) el.innerHTML = buildKmapInner();
}

function kmapPatternToTerm(pat, varNames) {
  let out = "";
  for (let i = 0; i < pat.length; i++) {
    if (pat[i] === "1") out += varNames[i];
    else if (pat[i] === "0") out += varNames[i] + "′";
  }
  return out || "1";
}

function kmapMinimize(minterms, vars) {
  const size = 1 << vars;
  const varNames = ["A", "B", "C", "D"].slice(0, vars);
  if (minterms.length === 0) return { minterms, sop: "0", groups: [] };
  if (minterms.length === size) return { minterms, sop: "1", groups: [{ term: "1", cells: minterms.slice() }] };

  const combine = (p1, p2) => {
    let diff = 0, out = "";
    for (let i = 0; i < p1.length; i++) {
      if (p1[i] === p2[i]) out += p1[i];
      else { diff++; out += "-"; }
    }
    return diff === 1 ? out : null;
  };

  let cur = new Map();
  minterms.forEach((m) => cur.set(m.toString(2).padStart(vars, "0"), new Set([m])));
  const primes = [];

  while (cur.size > 0) {
    const entries = [...cur.entries()];
    const used = new Set();
    const next = new Map();
    for (let i = 0; i < entries.length; i++) {
      for (let j = i + 1; j < entries.length; j++) {
        const merged = combine(entries[i][0], entries[j][0]);
        if (merged) {
          used.add(entries[i][0]);
          used.add(entries[j][0]);
          const cells = next.get(merged) || new Set();
          entries[i][1].forEach((c) => cells.add(c));
          entries[j][1].forEach((c) => cells.add(c));
          next.set(merged, cells);
        }
      }
    }
    entries.forEach(([pat, cells]) => {
      if (!used.has(pat)) primes.push({ pat, cells: [...cells].sort((a, b) => a - b) });
    });
    cur = next;
  }

  // Pick essential prime implicants first, then greedy largest cover
  const uncovered = new Set(minterms);
  const chosen = [];
  const remaining = primes.slice();

  let changed = true;
  while (changed && uncovered.size > 0) {
    changed = false;
    for (const m of [...uncovered]) {
      const covering = remaining.filter((p) => p.cells.includes(m));
      if (covering.length === 1) {
        const p = covering[0];
        chosen.push(p);
        p.cells.forEach((c) => uncovered.delete(c));
        const idx = remaining.indexOf(p);
        if (idx !== -1) remaining.splice(idx, 1);
        changed = true;
      }
    }
  }

  while (uncovered.size > 0 && remaining.length > 0) {
    remaining.sort((a, b) => {
      const ac = a.cells.filter((c) => uncovered.has(c)).length;
      const bc = b.cells.filter((c) => uncovered.has(c)).length;
      return bc - ac || b.cells.length - a.cells.length;
    });
    const best = remaining.shift();
    if (!best.cells.some((c) => uncovered.has(c))) break;
    chosen.push(best);
    best.cells.forEach((c) => uncovered.delete(c));
  }

  const groups = chosen.map((p) => ({ term: kmapPatternToTerm(p.pat, varNames), cells: p.cells }));
  return { minterms, sop: groups.map((g) => g.term).join(" + "), groups };
}

function kmapExpression() {
  const c = kmapCellsArr();
  const minterms = [];
  for (let i = 0; i < c.length; i++) if (c[i]) minterms.push(i);
  return kmapMinimize(minterms, kmapVars);
}

function buildKmapInner() {
  const is2 = kmapVars === 2;
  const is4 = kmapVars === 4;
  const rows = is4 ? ["AB=00", "AB=01", "AB=11", "AB=10"] : ["A=0", "A=1"];
  const rowBits = is4 ? [0, 1, 3, 2] : [0, 1];
  const cols = is2 ? ["B=0", "B=1"] : is4 ? ["CD=00", "CD=01", "CD=11", "CD=10"] : ["BC=00", "BC=01", "BC=11", "BC=10"];
  const colBits = is2 ? [0, 1] : [0, 1, 3, 2];
  const cells = kmapCellsArr();
  const expr = kmapExpression();
  const gridCols = `minmax(42px, 56px) repeat(${cols.length}, minmax(42px, 68px))`;

  const cellGroups = new Map();
  expr.groups.forEach((g, gi) => {
    g.cells.forEach((m) => {
      const list = cellGroups.get(m) || [];
      list.push(gi);
      cellGroups.set(m, list);
    });
  });

  let grid = `<div class="kmap-grid" style="grid-template-columns:${gridCols}">`;
  grid += `<div class="kmap-hdr">${is2 ? "A \\ B" : is4 ? "AB \\ CD" : "A \\ BC"}</div>`;
  cols.forEach((lbl) => { grid += `<div class="kmap-hdr">${lbl}</div>`; });
  rowBits.forEach((rb, ri) => {
    grid += `<div class="kmap-hdr">${rows[ri]}</div>`;
    colBits.forEach((cb) => {
      const m = is2 ? rb * 2 + cb : rb * 4 + cb;
      const v = cells[m];
      const gs = cellGroups.get(m) || [];
      const dots = gs.length
        ? `<span class="kmap-dots">${gs.slice(0, 4).map((gi) => `<span class="kmap-dot" style="background:${KMAP_COLORS[gi % KMAP_COLORS.length]}"></span>`).join("")}</span>`
        : "";
      const borderStyle = gs.length ? `style="border-color:${KMAP_COLORS[gs[0] % KMAP_COLORS.length]}"` : "";
      grid += `<button type="button" class="kmap-cell ${v ? "on" : ""}" ${borderStyle} onclick="kmapToggle(${m})" aria-label="Minterm ${m} value ${v}"><small>m${m}</small>${v}${dots}</button>`;
    });
  });
  grid += `</div>`;

  const groupsHtml = expr.groups.length
    ? `<div class="kmap-groups">${expr.groups
        .map(
          (g, gi) =>
            `<span class="kmap-chip"><span class="kmap-dot" style="background:${KMAP_COLORS[gi % KMAP_COLORS.length]}"></span>${g.term} <span class="muted">(${g.cells.map((m) => "m" + m).join(",")})</span></span>`
        )
        .join("")}</div>`
    : "";

  return `<div class="row" style="justify-content:space-between">
      <div class="row">
        <button type="button" class="btn ${kmapVars === 2 ? "btn-secondary" : "btn-ghost"}" style="height:28px;padding:0 10px;font-size:12px" onclick="kmapSetVars(2)">2 var (2×2)</button>
        <button type="button" class="btn ${kmapVars === 3 ? "btn-secondary" : "btn-ghost"}" style="height:28px;padding:0 10px;font-size:12px" onclick="kmapSetVars(3)">3 var (2×4)</button>
        <button type="button" class="btn ${kmapVars === 4 ? "btn-secondary" : "btn-ghost"}" style="height:28px;padding:0 10px;font-size:12px" onclick="kmapSetVars(4)">4 var (4×4)</button>
      </div>
      <div class="row">
        <button type="button" class="btn btn-ghost" style="height:28px;padding:0 10px;font-size:12px" onclick="kmapAction('example')">Example</button>
        <button type="button" class="btn btn-ghost" style="height:28px;padding:0 10px;font-size:12px" onclick="kmapAction('invert')">Invert</button>
        <button type="button" class="btn btn-ghost" style="height:28px;padding:0 10px;font-size:12px" onclick="kmapAction('clear')">Clear</button>
      </div>
    </div>
    <div class="kmap-scroll">${grid}</div>
    <div class="kmap-out">
      <div><strong>Σm:</strong> ${expr.minterms.length ? "(" + expr.minterms.join(", ") + ")" : "∅"}</div>
      <div style="margin-top:4px"><strong>Minimal SOP: F =</strong> ${expr.sop}</div>
      ${groupsHtml}
    </div>`;
}

function renderKmapBox() {
  return `<details class="box mock">
    <summary>${ICONS.target}<span>Interactive K-map helper (click cells to toggle 0 / 1)</span></summary>
    <div class="kmap-wrap" id="kmap-panel">${buildKmapInner()}</div>
  </details>`;
}

let recState = { a: 3, b: 2, k: 3 };

function recUpdate(field, val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return;
  recState[field] = n;
  const el = document.querySelector("#rec-panel");
  if (el) el.innerHTML = buildRecInner();
}

function buildRecInner() {
  const { a, b, k } = recState;
  const n = b ** k;
  const c = Math.log(a) / Math.log(b);
  let masterCase = "";
  if (Math.abs(c - 1) < 1e-9) {
    masterCase = `Case 2: c = log<sub>${b}</sub>(${a}) = 1 matches g(n) = n → <strong>Θ(n log n)</strong>`;
  } else if (c > 1) {
    masterCase = `Case 1: c = log<sub>${b}</sub>(${a}) ≈ ${c.toFixed(3)} &gt; 1 (leaves dominate) → <strong>Θ(n<sup>${c.toFixed(3)}</sup>)</strong>`;
  } else {
    masterCase = `Case 3: c = log<sub>${b}</sub>(${a}) ≈ ${c.toFixed(3)} &lt; 1 (root dominates) → <strong>Θ(n)</strong>`;
  }

  let rows = "";
  let total = 0;
  for (let i = 0; i < k; i++) {
    const nodes = a ** i;
    const sub = b ** (k - i);
    const work = nodes * sub;
    total += work;
    rows += `<tr><td>${i}</td><td>${nodes}</td><td>${sub}</td><td>${work}</td></tr>`;
  }
  const leaves = a ** k;
  total += leaves;
  rows += `<tr><td>${k} (leaves)</td><td>${leaves}</td><td>1</td><td>${leaves}</td></tr>`;
  rows += `<tr class="rec-total"><td colspan="3">Total T(${n})</td><td>${total}</td></tr>`;

  return `<div class="row" style="gap:12px">
      <label class="row" style="font-size:13px;color:var(--ink-2)">
        <span>a</span>
        <select class="field" style="width:72px" onchange="recUpdate('a', this.value)">
          ${[1, 2, 3, 4, 5, 6].map((v) => `<option value="${v}" ${v === a ? "selected" : ""}>${v}</option>`).join("")}
        </select>
      </label>
      <label class="row" style="font-size:13px;color:var(--ink-2)">
        <span>b</span>
        <select class="field" style="width:72px" onchange="recUpdate('b', this.value)">
          ${[2, 3, 4].map((v) => `<option value="${v}" ${v === b ? "selected" : ""}>${v}</option>`).join("")}
        </select>
      </label>
      <label class="row" style="font-size:13px;color:var(--ink-2)">
        <span>depth k</span>
        <select class="field" style="width:72px" onchange="recUpdate('k', this.value)">
          ${[1, 2, 3, 4, 5].map((v) => `<option value="${v}" ${v === k ? "selected" : ""}>${v}</option>`).join("")}
        </select>
      </label>
      <span class="muted num">n = ${b}<sup>${k}</sup> = ${n}</span>
    </div>
    <div class="kmap-out">
      <div><strong>T(n) = ${a === 1 ? "" : a}T(n/${b}) + n</strong>, T(1) = 1</div>
      <div style="margin-top:4px">${masterCase}</div>
    </div>
    <div class="rec-table-wrap">
      <table class="rec-table">
        <thead><tr><th>Level i</th><th>Nodes (a<sup>i</sup>)</th><th>Size (n / b<sup>i</sup>)</th><th>Level work</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

function renderRecBox() {
  return `<details class="box mock">
    <summary>${ICONS.target}<span>Interactive recurrence tracer (T(n) = aT(n/b) + n)</span></summary>
    <div class="kmap-wrap" id="rec-panel">${buildRecInner()}</div>
  </details>`;
}

function saveTopicNote(idx, val) {
  if (val.trim()) notes[idx] = val;
  else delete notes[idx];
  try { localStorage.setItem("mq-notes", JSON.stringify(notes)); } catch {}
  const el = document.querySelector("#note-status");
  if (el) el.textContent = val.trim() ? "Saved" : "";
}

function renderTopic() {
  const t = topics[ti];
  const q = t.questions[qi];
  const key = ti + "-" + qi;
  const total = t.questions.length;
  const status = progress[key];
  mode = "topic";

  app.innerHTML = `<div class="view-enter">
    ${topicLinks()}
    <div class="bar">
      <div>
        <div class="eyebrow" style="margin-bottom:4px">Topic ${ti + 1} · Mock question ${ti + 1}</div>
        <h2>${safe(t.title.slice(4))}</h2>
      </div>
      <button class="btn btn-secondary" onclick="startTopicQuiz(${ti})">${ICONS.target}<span>Quiz this topic</span></button>
    </div>

    <section class="box lesson">
      <h3>${ICONS.book}<span>Concept summary</span></h3>
      <div class="box-body">${fmtMath(t.lesson)}</div>
    </section>

    <details class="box mock" open>
      <summary>${ICONS.fileText}<span>Worked solution to mock question ${ti + 1}</span></summary>
      <div class="answer">${fmtMath(t.mock)}</div>
    </details>

    ${ti === 2 ? renderKmapBox() : ""}
    ${ti === 6 ? renderRecBox() : ""}

    <details class="box mock" ${notes[ti] ? "open" : ""}>
      <summary>${ICONS.fileText}<span>My notes ${notes[ti] ? "· saved" : ""}</span></summary>
      <textarea class="notes-area" placeholder="Jot down formulas, hints, or common mistakes for this topic" oninput="saveTopicNote(${ti}, this.value)">${safe(notes[ti] || "")}</textarea>
      <div class="muted" id="note-status" style="margin-top:6px;min-height:18px;font-size:12px"></div>
    </details>

    <div class="bar" style="margin-top:32px">
      <h2>Practice</h2>
      <span class="muted num">Question ${qi + 1} / ${total} · ${doneCount(ti)} / ${total} mastered</span>
    </div>

    <div class="q-strip" role="group" aria-label="Question navigator">
      ${t.questions
        .map((_, idx) => {
          const st = progress[ti + "-" + idx];
          const cls = ["q-pip"];
          if (st === "got") cls.push("got");
          else if (st === "retry") cls.push("retry");
          if (idx === qi) cls.push("current");
          return `<button class="${cls.join(" ")}" onclick="jumpQuestion(${idx})" aria-label="Question ${idx + 1}" ${idx === qi ? 'aria-current="true"' : ""}>${idx + 1}</button>`;
        })
        .join("")}
    </div>

    <section class="quizcard">
      <div class="qmeta">
        <span class="num">Question ${qi + 1} / ${total}</span>
        <span class="qstatus ${status === "got" ? "got" : status === "retry" ? "retry" : ""}">${
    status === "got" ? "Mastered" : status === "retry" ? "Review again" : "Unseen"
  }</span>
      </div>
      <div class="qtext">${fmtMath(q.q)}</div>
      <div class="row">
        <button class="btn btn-primary" onclick="toggleAnswer()">${
          reveal ? `${ICONS.eyeOff}<span>Hide solution</span>` : `${ICONS.eye}<span>Reveal solution</span>`
        }<kbd class="kbd">R</kbd></button>
        <button class="btn btn-positive" onclick="markPractice('got')">${ICONS.check}<span>I got it</span><kbd class="kbd">G</kbd></button>
        <button class="btn btn-warn" onclick="markPractice('retry')">${ICONS.rotate}<span>Review later</span><kbd class="kbd">F</kbd></button>
      </div>
      ${
        reveal
          ? `<div class="reveal"><span class="reveal-label">Answer and working</span><div>${fmtMath(q.a)}</div><p><strong>Why this works:</strong> ${fmtMath(q.e)}</p><div class="row" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line)"><span class="muted" style="font-size:12px">Schedule next review:</span><button class="btn btn-ghost" style="height:28px;padding:0 10px;font-size:12px" onclick="rateSrs('again')">Again · 10m</button><button class="btn btn-ghost" style="height:28px;padding:0 10px;font-size:12px" onclick="rateSrs('hard')">Hard · 1d</button><button class="btn btn-ghost" style="height:28px;padding:0 10px;font-size:12px" onclick="rateSrs('good')">Good · ${srs[key] && srs[key].rating === 'good' ? fmtInterval(Math.min(43200, srs[key].interval * 2)) : '3d'}</button></div></div>`
          : ""
      }
      <div class="feedback" id="feedback"></div>
      <div class="card-foot">
        <button class="btn btn-ghost" onclick="moveQuestion(-1)" ${qi === 0 ? "disabled" : ""}>${ICONS.arrowLeft}<span>Previous</span><kbd class="kbd">←</kbd></button>
        <span class="muted num">${qi + 1} / ${total}</span>
        <button class="btn btn-secondary" onclick="moveQuestion(1)"><span>Next</span><kbd class="kbd">→</kbd>${ICONS.arrowRight}</button>
      </div>
    </section>
  </div>`;
}

function toggleAnswer() {
  reveal = !reveal;
  renderTopic();
}

function moveQuestion(d) {
  const total = topics[ti].questions.length;
  qi = (qi + d + total) % total;
  reveal = false;
  renderTopic();
  document.querySelector(".quizcard").scrollIntoView({ behavior: "smooth", block: "start" });
}

function rateSrs(rating) {
  const key = ti + "-" + qi;
  const total = topics[ti].questions.length;
  scheduleSrs(key, rating);
  if (rating === "again") {
    progress[key] = "retry";
  } else {
    awardXpOnce(key);
    progress[key] = "got";
  }
  save();
  if (qi < total - 1) {
    qi++;
    reveal = false;
    renderTopic();
  } else {
    renderTopic();
    document.querySelector("#feedback").textContent =
      `Scheduled (${fmtInterval(srs[key].interval)}). Revisit flagged items or take the topic quiz.`;
  }
}

function markPractice(value) {
  const key = ti + "-" + qi;
  const total = topics[ti].questions.length;
  if (value === "got") {
    awardXpOnce(key);
    scheduleSrs(key, "good");
    progress[key] = "got";
  } else if (value === "retry") {
    scheduleSrs(key, "again");
    progress[key] = "retry";
  }
  save();
  if (qi < total - 1) {
    qi++;
    reveal = false;
    renderTopic();
  } else {
    renderTopic();
    document.querySelector("#feedback").textContent =
      "Reached the last question in this topic. Revisit flagged items or take the topic quiz.";
  }
}

function startTopicQuiz(i) {
  lastQuizMode = { kind: "topic", ti: i };
  makeQuiz(
    topics[i].questions.map((q, j) => ({ q, ti: i, qi: j })),
    topics[i].title.slice(4)
  );
}

function startMixed() {
  lastQuizMode = { kind: "mixed", ti: 0 };
  const all = [];
  topics.forEach((t, i) => t.questions.forEach((q, j) => all.push({ q, ti: i, qi: j })));
  all.sort(() => Math.random() - 0.5);
  makeQuiz(all.slice(0, 10), "Mixed quiz · 10 questions");
}

function startFlagged() {
  const flagged = [];
  topics.forEach((t, i) =>
    t.questions.forEach((q, j) => {
      if (progress[i + "-" + j] === "retry") flagged.push({ q, ti: i, qi: j });
    })
  );
  if (!flagged.length) return;
  lastQuizMode = { kind: "flagged", ti: 0 };
  makeQuiz(flagged, `Flagged review · ${flagged.length} ${flagged.length === 1 ? "question" : "questions"}`);
}

function startTimedMock() {
  lastQuizMode = { kind: "timed", ti: 0 };
  const all = [];
  topics.forEach((t, i) => t.questions.forEach((q, j) => all.push({ q, ti: i, qi: j })));
  all.sort(() => Math.random() - 0.5);
  makeQuiz(all.slice(0, 10), "Timed mock · 10 questions", 900);
}

function startMockPaper() {
  lastQuizMode = { kind: "paper", ti: 0 };
  const items = topics.map((t, i) => {
    const j = Math.floor(Math.random() * t.questions.length);
    return { q: t.questions[j], ti: i, qi: j };
  });
  makeQuiz(items, "Mock paper · 8 questions (1 per topic)", 1200);
}

function copyQuizResult() {
  const elapsed = quizElapsedSec || Math.max(1, Math.floor((Date.now() - quizStartMs) / 1000));
  const avg = queue.length ? Math.round(elapsed / queue.length) : 0;
  const byTopic = new Map();
  quizResults.forEach((r) => {
    const cur = byTopic.get(r.ti) || { got: 0, total: 0 };
    cur.total++;
    if (r.correct) cur.got++;
    byTopic.set(r.ti, cur);
  });
  const lines = [
    `GANDMARI MATHS — ${quizTitle}`,
    `Score: ${score} / ${queue.length} | Time: ${fmtTime(elapsed)} | Avg: ${avg}s/q`,
    ""
  ];
  [...byTopic.entries()].forEach(([tIdx, st]) => {
    lines.push(`${tIdx + 1}. ${topics[tIdx].title.slice(4)}: ${st.got}/${st.total}`);
  });
  const text = lines.join("\n");
  const btn = document.querySelector("#copy-result-btn");
  const done = () => { if (btn) { btn.textContent = "Copied"; setTimeout(() => { btn.textContent = "Copy summary"; }, 2000); } };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => {});
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch {}
    ta.remove();
  }
}

function replayQuiz() {
  if (lastQuizMode.kind === "topic") startTopicQuiz(lastQuizMode.ti);
  else if (lastQuizMode.kind === "flagged") startFlagged();
  else if (lastQuizMode.kind === "due") startDueQuiz();
  else if (lastQuizMode.kind === "timed") startTimedMock();
  else if (lastQuizMode.kind === "paper") startMockPaper();
  else startMixed();
}

function makeQuiz(items, title, durationSec = 0) {
  stopTimer();
  queue = items;
  qpos = 0;
  score = 0;
  quizResults = [];
  mode = "quiz";
  reveal = false;
  quizTitle = title;
  quizDurationSec = durationSec;
  quizStartMs = Date.now();
  quizElapsedSec = 0;
  timerId = setInterval(updateTimerEl, 1000);
  renderQuiz();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function retryMissed() {
  const missed = quizResults
    .filter((r) => !r.correct)
    .map((r) => ({ q: topics[r.ti].questions[r.qi], ti: r.ti, qi: r.qi }));
  if (!missed.length) return;
  lastQuizMode = { kind: "flagged", ti: 0 };
  makeQuiz(missed, `Retry missed · ${missed.length} ${missed.length === 1 ? "question" : "questions"}`);
}

function renderQuiz() {
  if (qpos >= queue.length) {
    stopTimer();
    const elapsed = quizElapsedSec || Math.max(1, Math.floor((Date.now() - quizStartMs) / 1000));
    const avg = queue.length ? Math.round(elapsed / queue.length) : 0;
    const msg =
      score === queue.length
        ? "All questions answered correctly on this run."
        : score >= queue.length * 0.7
        ? "Solid score. Revisit the questions flagged for review."
        : "Review the worked solutions, then try another run.";

    const byTopic = new Map();
    quizResults.forEach((r) => {
      const cur = byTopic.get(r.ti) || { got: 0, total: 0 };
      cur.total++;
      if (r.correct) cur.got++;
      byTopic.set(r.ti, cur);
    });
    const missedCount = quizResults.filter((r) => !r.correct).length;
    const breakdownHtml = byTopic.size
      ? `<div class="breakdown">
          ${[...byTopic.entries()]
            .sort((a, b) => a[1].got / a[1].total - b[1].got / b[1].total)
            .map(([tIdx, st]) => {
              const pct = Math.round((st.got / st.total) * 100);
              return `<div class="breakdown-row">
                <span>${tIdx + 1}. ${safe(topics[tIdx].title.slice(4))}</span>
                <div class="meter"><i style="width:100%;transform:scaleX(${pct / 100})"></i></div>
                <span class="num muted" style="text-align:right">${st.got} / ${st.total}</span>
                <button class="btn btn-ghost" style="height:28px;padding:0 10px;font-size:12px" onclick="openTopic(${tIdx})">Study</button>
              </div>`;
            })
            .join("")}
        </div>`
      : "";

    app.innerHTML = `<div class="view-enter">
      ${topicLinks()}
      <section class="complete-card">
        <div class="eyebrow">Quiz complete · ${safe(quizTitle)}</div>
        <h1 class="num">${score} / ${queue.length} correct</h1>
        <p>${msg}</p>
        <div class="row" style="margin-bottom:24px">
          <span class="xp">Time <strong>${fmtTime(elapsed)}</strong></span>
          <span class="xp">Avg <strong>${avg}s</strong> / question</span>
        </div>
        ${breakdownHtml}
        <div class="actions">
          ${missedCount > 0 ? `<button class="btn btn-lg btn-warn" onclick="retryMissed()">${ICONS.rotate}<span>Retry ${missedCount} missed</span></button>` : ""}
          <button class="btn btn-lg btn-accent" onclick="replayQuiz()">${ICONS.rotate}<span>Run again</span></button>
          <button class="btn btn-lg btn-secondary" id="copy-result-btn" onclick="copyQuizResult()">Copy summary</button>
          <button class="btn btn-lg btn-secondary" onclick="window.print()">Print</button>
          <button class="btn btn-lg btn-ghost" onclick="goHome()">Back to topics</button>
        </div>
      </section>
    </div>`;
    return;
  }

  const item = queue[qpos];
  const q = item.q;
  const pct = queue.length ? Math.round((qpos / queue.length) * 100) : 0;
  const elapsed = Math.floor((Date.now() - quizStartMs) / 1000);
  const initialTimer = quizDurationSec > 0 ? fmtTime(quizDurationSec - elapsed) : fmtTime(elapsed);

  app.innerHTML = `<div class="view-enter">
    ${topicLinks()}
    <div class="bar">
      <div>
        <div class="eyebrow" style="margin-bottom:4px">${lastQuizMode.kind === "topic" ? "Topic quiz" : lastQuizMode.kind === "flagged" ? "Flagged review" : lastQuizMode.kind === "due" ? "Spaced repetition" : lastQuizMode.kind === "timed" ? "Timed mock" : lastQuizMode.kind === "paper" ? "Mock paper" : "Mixed quiz"}</div>
        <h2>${safe(quizTitle)}</h2>
      </div>
      <div class="row">
        <span class="xp">${ICONS.clock} <strong id="quiz-timer">${initialTimer}</strong></span>
        <span class="xp">Score <strong>${score}</strong></span>
      </div>
    </div>
    <div class="meter" style="margin-bottom:16px"><i style="width:100%;transform:scaleX(${pct / 100})"></i></div>
    <section class="quizcard">
      <div class="qmeta">
        <span class="num">Round ${qpos + 1} / ${queue.length}</span>
        <span>${safe(topics[item.ti].title.slice(4))}</span>
      </div>
      <div class="qtext">${fmtMath(q.q)}</div>
      <button class="btn btn-primary" onclick="toggleQuizAnswer()">${
        reveal ? `${ICONS.eyeOff}<span>Hide solution</span>` : `${ICONS.eye}<span>Reveal solution</span>`
      }<kbd class="kbd">R</kbd></button>
      ${
        reveal
          ? `<div class="reveal">
              <span class="reveal-label">Answer and working</span>
              <div>${fmtMath(q.a)}</div>
              <p><strong>Why this works:</strong> ${fmtMath(q.e)}</p>
            </div>
            <div class="row" style="margin-top:16px">
              <button class="btn btn-positive" onclick="quizMark(true)">${ICONS.check}<span>Got it</span><kbd class="kbd">G</kbd></button>
              <button class="btn btn-warn" onclick="quizMark(false)">${ICONS.rotate}<span>Review later</span><kbd class="kbd">F</kbd></button>
            </div>`
          : ""
      }
      <div class="feedback">Work it out on paper before revealing the solution</div>
    </section>
  </div>`;
}

function toggleQuizAnswer() {
  reveal = !reveal;
  renderQuiz();
}

function quizMark(correct) {
  const item = queue[qpos];
  const key = item.ti + "-" + item.qi;
  quizResults.push({ ti: item.ti, qi: item.qi, correct });
  if (correct) {
    score++;
    awardXpOnce(key);
    scheduleSrs(key, "good");
    progress[key] = "got";
  } else {
    scheduleSrs(key, "again");
    progress[key] = "retry";
  }
  save();
  qpos++;
  reveal = false;
  renderQuiz();
}

document.addEventListener("keydown", (e) => {
  const tag = (e.target && e.target.tagName) || "";
  if (e.metaKey || e.ctrlKey || e.altKey || ["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;
  const k = e.key.toLowerCase();
  if (mode === "topic") {
    if (k === "r") { e.preventDefault(); toggleAnswer(); }
    else if (k === " " && tag !== "BUTTON" && tag !== "SUMMARY") { e.preventDefault(); toggleAnswer(); }
    else if (k === "g") { e.preventDefault(); markPractice("got"); }
    else if (k === "f") { e.preventDefault(); markPractice("retry"); }
    else if (e.key === "ArrowLeft" && qi > 0) { e.preventDefault(); moveQuestion(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); moveQuestion(1); }
  } else if (mode === "quiz" && qpos < queue.length) {
    if (k === "r") { e.preventDefault(); toggleQuizAnswer(); }
    else if (k === " " && tag !== "BUTTON") { e.preventDefault(); toggleQuizAnswer(); }
    else if (k === "g" && reveal) { e.preventDefault(); quizMark(true); }
    else if (k === "f" && reveal) { e.preventDefault(); quizMark(false); }
  }
});

function setDataStatus(msg) {
  const el = document.querySelector("#data-status");
  if (!el) return;
  el.textContent = msg;
  setTimeout(() => { if (el.textContent === msg) el.textContent = ""; }, 3500);
}

function exportProgress() {
  const payload = JSON.stringify({ progress, awarded, srs, notes, xp, exportedAt: new Date().toISOString() }, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "gandmari-maths-progress.json";
  a.click();
  URL.revokeObjectURL(url);
  setDataStatus("Exported");
}

function triggerImport() {
  const inp = document.querySelector("#import-file");
  if (inp) inp.click();
}

function importProgress(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      if (!data || typeof data.progress !== "object" || Array.isArray(data.progress)) {
        setDataStatus("Invalid backup file");
        return;
      }
      progress = data.progress;
      awarded = data.awarded && typeof data.awarded === "object" && !Array.isArray(data.awarded) ? data.awarded : {};
      srs = data.srs && typeof data.srs === "object" && !Array.isArray(data.srs) ? data.srs : {};
      notes = data.notes && typeof data.notes === "object" && !Array.isArray(data.notes) ? data.notes : {};
      xp = Number.isFinite(Number(data.xp)) ? Math.max(0, Number(data.xp)) : 0;
      save();
      if (mode === "home") renderHome();
      else if (mode === "topic") renderTopic();
      else if (mode === "search") updateSearchResults();
      setDataStatus("Imported");
    } catch {
      setDataStatus("Could not read file");
    }
    event.target.value = "";
  };
  reader.readAsText(file);
}

let resetArmed = false;
let resetTimer = null;
function resetProgress() {
  const btn = document.querySelector("#reset-btn");
  if (!resetArmed) {
    resetArmed = true;
    if (btn) btn.textContent = "Confirm reset";
    resetTimer = setTimeout(() => {
      resetArmed = false;
      if (btn) btn.textContent = "Reset progress";
    }, 4000);
    return;
  }
  clearTimeout(resetTimer);
  resetArmed = false;
  if (btn) btn.textContent = "Reset progress";
  progress = {};
  awarded = {};
  srs = {};
  notes = {};
  xp = 0;
  save();
  if (mode === "home") renderHome();
  else if (mode === "topic") renderTopic();
  else if (mode === "search") updateSearchResults();
  setDataStatus("Progress cleared");
}

function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", t === "light" ? "#f7f4ee" : "#0b0d14");
  const btn = document.querySelector("#theme-toggle");
  if (btn) btn.innerHTML = t === "light" ? ICONS.moon : ICONS.sun;
  try { localStorage.setItem("mq-theme", JSON.stringify(t)); } catch {}
}

function toggleTheme() {
  applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
}

// Pomodoro timer
let pomoPhase = "focus"; // "focus" | "break"
let pomoRunning = false;
let pomoRem = 1500;
let pomoInterval = null;
let pomoCollapsed = true;
let pomoSessions = Number(readStore("mq-pomo-sessions", 0));

function pomoChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.06, ctx.currentTime + i * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.16);
      osc.stop(ctx.currentTime + i * 0.16 + 0.36);
    });
  } catch {}
}

function renderPomo() {
  const dock = document.querySelector("#pomo-dock");
  if (!dock) return;
  dock.classList.toggle("collapsed", pomoCollapsed);
  if (pomoCollapsed) {
    dock.innerHTML = `<span class="pomo-time">${fmtTime(pomoRem)}</span>
      <button type="button" class="btn btn-ghost" style="height:26px;padding:0 8px;font-size:12px" onclick="pomoToggleOpen()">${pomoRunning ? "Pause /" : ""} Timer</button>`;
    return;
  }
  dock.innerHTML = `<div class="pomo-top">
      <span>${pomoPhase === "focus" ? "Focus" : "Break"} · <span class="num">${pomoSessions}</span> done</span>
      <button type="button" class="btn btn-ghost" style="height:24px;padding:0 6px;font-size:11px" onclick="pomoToggleOpen()" aria-label="Collapse timer">−</button>
    </div>
    <div class="pomo-time">${fmtTime(pomoRem)}</div>
    <div class="row" style="gap:6px">
      <button type="button" class="btn ${pomoRunning ? "btn-warn" : "btn-accent"}" style="height:28px;padding:0 10px;font-size:12px;flex:1" onclick="pomoToggleRun()">${pomoRunning ? "Pause" : "Start"}</button>
      <button type="button" class="btn btn-ghost" style="height:28px;padding:0 10px;font-size:12px" onclick="pomoReset()">Reset</button>
    </div>
    <div class="row" style="gap:6px">
      <button type="button" class="btn ${pomoPhase === "focus" ? "btn-secondary" : "btn-ghost"}" style="height:24px;padding:0 8px;font-size:11px;flex:1" onclick="pomoSetPhase('focus')">25m</button>
      <button type="button" class="btn ${pomoPhase === "break" ? "btn-secondary" : "btn-ghost"}" style="height:24px;padding:0 8px;font-size:11px;flex:1" onclick="pomoSetPhase('break')">5m</button>
    </div>`;
}

function pomoToggleOpen() {
  pomoCollapsed = !pomoCollapsed;
  renderPomo();
}

function pomoSetPhase(p) {
  pomoPhase = p;
  pomoRunning = false;
  clearInterval(pomoInterval);
  pomoInterval = null;
  pomoRem = p === "focus" ? 1500 : 300;
  renderPomo();
}

function pomoReset() {
  pomoSetPhase(pomoPhase);
}

function pomoToggleRun() {
  if (pomoRunning) {
    pomoRunning = false;
    clearInterval(pomoInterval);
    pomoInterval = null;
    renderPomo();
    return;
  }
  pomoRunning = true;
  pomoInterval = setInterval(() => {
    pomoRem--;
    if (pomoRem <= 0) {
      pomoChime();
      if (pomoPhase === "focus") {
        pomoSessions++;
        try { localStorage.setItem("mq-pomo-sessions", JSON.stringify(pomoSessions)); } catch {}
        pomoPhase = "break";
        pomoRem = 300;
      } else {
        pomoPhase = "focus";
        pomoRem = 1500;
      }
      pomoRunning = false;
      clearInterval(pomoInterval);
      pomoInterval = null;
    }
    renderPomo();
  }, 1000);
  renderPomo();
}

applyTheme(readStore("mq-theme", "dark") === "light" ? "light" : "dark");
renderPomo();
renderHome();
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
