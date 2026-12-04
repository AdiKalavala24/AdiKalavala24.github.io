(() => {
  "use strict";
  // ---- Edit these ----
  const LINKS = {
    github: "https://github.com/AdiKalavala24",
    linkedin: "",          // e.g. "https://www.linkedin.com/in/your-handle"
    email: "",             // optional, e.g. "you@example.com"
    resume: ""             // e.g. "assets/Resume_Aditya_Kalavala.pdf"
  };

  const PROJECTS = [
    {
      id: "wayport", name: "Wayport", tag: "Agentic travel platform", cats: ["AI & Agents", "Full-Stack"],
      blurb: "Business-travel platform where a manager describes a trip, employees add their own constraints, and agents plan it. A policy engine gates every payment.",
      stack: ["Next.js", "TypeScript", "Python", "Pydantic-AI", "PostgreSQL", "Swift"],
      facts: [
        "15 specialized agents coordinate through a constraint-solving engine that scores itineraries across 13 weighted objectives.",
        "A policy engine gates every transaction, so no LLM output can authorize a payment on its own.",
        "Bookings use single-use, scoped virtual cards with RSA/AES envelope encryption (built on Rain and Monad, in sandbox).",
        "Companion SwiftUI iOS app runs against mock data or the live mobile API."
      ],
      note: "Built for Rain Hacks. The policy engine has not been tested against adversarial inputs.",
      links: [["iOS app repo", "https://github.com/AdiKalavala24/Rain_Hacks_App"]]
    },
    {
      id: "chiron", name: "Chiron", tag: "Adaptive learning app, K–4", cats: ["Mobile", "AI & Agents"],
      blurb: "iOS-first learning app that switches teaching method mid-lesson depending on how a child is doing, and gives parents a counselor-style debrief instead of a scoreboard.",
      stack: ["Expo Router", "React Native", "Swift/Kotlin", "Gemini", "MediaPipe"],
      facts: [
        "Adaptive dispatcher moves between questions, video, a voice tutor, tracing, speaking practice, story missions and 3D games.",
        "Camera-based affect detection reads emotion and distraction on-device via a custom native MediaPipe module.",
        "Gemini generates practice lessons and parent debriefs, with a fail-soft fallback to a hardcoded curriculum.",
        "Tested with positive results; not on the App Store yet."
      ],
      links: [["Source", "https://github.com/AdiKalavala24/chiron"]]
    },
    {
      id: "k1", name: "K-1 Scanner", tag: "Document AI for a wealth-management client", cats: ["Data & Docs", "Mobile"],
      blurb: "On-device OCR that extracts fields from tax K-1s. Built through Purdue Venture Consulting and now used on real forms at a tax advisory firm.",
      stack: ["Flutter", "Swift", "Apple Vision", "FastAPI", "React", "Tesseract"],
      facts: [
        "iOS scanner runs fully on-device with Apple Vision, keeping client documents private by design.",
        "A second pipeline (FastAPI, React, Tesseract) handled the server-side route; the team compared both architectures.",
        "Extracted all fields correctly on real K-1s and replaced hours of manual entry.",
        "Same engagement produced a conversational portfolio assistant and a phased AI architecture proposal."
      ],
      note: "Client work, so the code is private.",
      links: []
    },
    {
      id: "forkbench", name: "forkbench", tag: "Agent runtime + benchmark", cats: ["AI & Agents"],
      blurb: "Small runtime where an agent forks itself. Children share one cached prefix instead of each re-reading context, benchmarked against naive sub-agent spawning.",
      stack: ["Python", "Gemini API", "Prompt caching", "pytest", "GitHub Pages"],
      facts: [
        "Children branch off the parent's conversation, so the provider's prompt cache serves the shared prefix.",
        "Tools and system prompt never change for children, because they are part of the cached prefix.",
        "First small live sweep (Gemini free tier): forking at N=4 cost 0.58× the naive re-read baseline with about 47% cache hits.",
        "Every number on the project page traces to committed result files."
      ],
      note: "One small free-tier sweep only; the README lists what is and isn't verified.",
      links: [["Source", "https://github.com/AdiKalavala24/forkbench"], ["Project page", "https://adikalavala24.github.io/forkbench/"]]
    },
    {
      id: "capone", name: "Autonomous analytics pipeline", tag: "Capital One · Summer 2026", cats: ["Data & Docs", "AI & Agents"],
      blurb: "Greenfield Python pipeline where Claude Code plans SQL, runs it on Snowflake and writes up the analysis, built on the Multicard Acquisition team.",
      stack: ["Python", "Snowflake", "SQL", "Claude Code"],
      facts: [
        "Queried 308M+ records and produced executive-level analysis from an autonomous plan-execute loop.",
        "Studied how customer risk and performance differ when an applicant already holds a card.",
        "Wrote a 21-file multi-CTE SQL pipeline over a 291-column schema, using a difference-in-differences framing.",
        "Traced and fixed a NULL-filter bug that was silently skewing results."
      ],
      note: "Internal work, so no public code.",
      links: []
    },
    {
      id: "focus", name: "Webcam Focus Monitor", tag: "Local computer vision tool", cats: ["AI & Agents"],
      blurb: "Local program that watches a webcam and shows, live, whether you look attentive, with a dashboard exposing every signal behind each reading.",
      stack: ["Python", "MediaPipe", "OpenCV", "Gemini"],
      facts: [
        "MediaPipe Face Landmarker runs on-device to compute head angle and facial-muscle scores.",
        "Dashboard shows each signal against its threshold plus a labeled timeline.",
        "The README is upfront that this is a hand-tuned heuristic proxy, not a validated measure of attention or feeling."
      ],
      note: "Source repo is currently private.",
      links: []
    },
    {
      id: "purpl", name: "PURPL telemetry", tag: "Purdue rocket propulsion lab", cats: ["Full-Stack", "Data & Docs"],
      blurb: "Post-test data regression web app for Purdue's Undergraduate Rocket Propulsion Laboratory.",
      stack: ["React", "TypeScript", "Flask", "PostgreSQL", "Docker"],
      facts: [
        "Full-stack telemetry platform for analyzing engine test data after each firing.",
        "Containerized and migrated the stack to Docker."
      ],
      links: []
    },
    {
      id: "routebetter", name: "RouteBetter", tag: "Door-to-door intercity trips", cats: ["Full-Stack"],
      blurb: "Search bus and train options and get the whole trip: getting to the terminal, the ride, and the last mile to the actual address.",
      stack: ["Next.js", "TypeScript", "Tailwind", "Routes API"],
      facts: [
        "Stateless, API-driven search with no database.",
        "Moved routing from the Directions API to the Routes API."
      ],
      note: "v1 has no real timetable data; the README explains why and what the realistic options are.",
      links: [["Source", "https://github.com/AdiKalavala24/routebetter"]]
    },
    {
      id: "codeedu", name: "CodeEdu", tag: "Nonprofit · co-founder & VP", cats: ["Community"],
      blurb: "Nonprofit making STEM education free and global through hackathons and online classes.",
      stack: ["Hackathons", "Teaching", "Operations", "Fundraising"],
      facts: [
        "Hosted 5+ local, global and online hackathons: 800+ participants and 50+ judges.",
        "Instructors have run 15+ free online classes in CS, programming, geometry and school subjects.",
        "Network spans 10 countries, including China, Thailand, India, South Africa and Germany.",
        "Raised over $30,000 in donations for student collaboration, tech resources and events.",
        "As VP, manages international teachers and advisors and oversees published lessons."
      ],
      links: []
    }
  ];

  const TIMELINE = [
    { t: "Capital One", when: "Summer 2026", d: "Multicard Acquisition team. Built a greenfield autonomous analytics pipeline on Snowflake. Return offer for Summer 2027." },
    { t: "Purdue Venture Consulting", when: "Technology Consultant", d: "Led an AI engagement for Elysian Wealth Ventures: K-1 document pipelines, a portfolio assistant and a privacy-first architecture proposal." },
    { t: "VR networking research", when: "Purdue", d: "Undergraduate research with Prof. Sonia Fahmy on Meta-funded work in VR networking." },
    { t: "ESAP: Embedded Systems @ Purdue", when: "Software Developer", d: "Working on 3D detection and collision-free path planning for the club's Wall-E robot." },
    { t: "CodeEdu", when: "Co-founder · VP", d: "Runs international teachers and advisors for a nonprofit with 800+ hackathon participants." },
    { t: "Teaching", when: "Before college", d: "Coding instructor at theCoderSchool, math tutor at Mathnasium, swim instructor." }
  ];

  const STACK = {
    "languages": ["Python", "TypeScript", "JavaScript", "Swift", "SQL"],
    "frameworks": ["React", "Next.js", "React Native / Expo", "FastAPI", "Flask"],
    "ai / ml": ["Anthropic · OpenAI · Gemini APIs", "Pydantic-AI", "MediaPipe", "Tesseract · PaddleOCR", "TFLite"],
    "infra": ["Docker", "PostgreSQL", "Snowflake", "Git · GitHub Actions"]
  };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  document.documentElement.classList.remove("no-js");

  // ---- year, kbd hint ----
  $("#yr").textContent = new Date().getFullYear();
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  $("#kbd-hint").textContent = isMac ? "⌘ K" : "Ctrl K";

  // ---- resume ----
  if (LINKS.resume) { const r = $("#resume-link"); r.href = LINKS.resume; r.hidden = false; r.target = "_blank"; r.rel = "noopener"; }

  // ---- projects ----
  const cats = ["All", ...new Set(PROJECTS.flatMap(p => p.cats))];
  const filters = $("#filters");
  filters.innerHTML = cats.map((c, i) => `<button class="filter" role="tab" aria-selected="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  const grid = $("#grid");
  grid.innerHTML = PROJECTS.map(p => `
    <button class="card proj reveal" id="proj-${p.id}" data-id="${p.id}" data-cats="${esc(p.cats.join("|"))}" aria-haspopup="dialog">
      <span class="more" aria-hidden="true">↗</span>
      <span class="tag">${esc(p.tag)}</span>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.blurb)}</p>
      <ul class="pills">${p.stack.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
    </button>`).join("");

  filters.addEventListener("click", e => {
    const b = e.target.closest(".filter"); if (!b) return;
    $$(".filter").forEach(x => x.setAttribute("aria-selected", x === b));
    const c = b.dataset.cat;
    $$(".proj").forEach(card => card.classList.toggle("hide", c !== "All" && !card.dataset.cats.split("|").includes(c)));
  });

  // spotlight + tilt
  $$(".proj").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", x + "px"); card.style.setProperty("--my", y + "px");
      if (!reduced && e.pointerType === "mouse") {
        const rx = ((y / r.height) - .5) * -5, ry = ((x / r.width) - .5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
      }
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });

  // modal
  const modal = $("#modal");
  function openProject(id) {
    const p = PROJECTS.find(x => x.id === id); if (!p) return;
    $("#m-body").innerHTML = `
      <p class="tag" style="font-family:var(--mono);color:var(--accent);font-size:12px;margin:0 0 8px">${esc(p.tag)}</p>
      <h3 id="m-title">${esc(p.name)}</h3>
      <p class="muted">${esc(p.blurb)}</p>
      <ul class="facts">${p.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      ${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
      <ul class="pills">${p.stack.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
      ${p.links.length ? `<div class="row">${p.links.map(([l, u], i) => `<a class="btn ${i === 0 ? "primary" : ""}" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join("")}</div>` : ""}`;
    if (!modal.open) modal.showModal();
    history.replaceState(null, "", "#" + id);
  }
  grid.addEventListener("click", e => { const c = e.target.closest(".proj"); if (c) openProject(c.dataset.id); });
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => history.replaceState(null, "", location.pathname));
  document.addEventListener("click", e => { const a = e.target.closest("[data-open]"); if (a) { e.preventDefault(); openProject(a.dataset.open); } });
  if (location.hash && PROJECTS.some(p => "#" + p.id === location.hash)) setTimeout(() => openProject(location.hash.slice(1)), 300);

  // ---- timeline / stack / links ----
  $("#timeline").innerHTML = TIMELINE.map(x => `<li class="tl reveal"><span class="when">${esc(x.when)}</span><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></li>`).join("");
  $("#stack").innerHTML = Object.entries(STACK).map(([k, v]) => `<div class="card"><h3>${esc(k)}</h3><ul class="pills">${v.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>`).join("");
  const linkItems = [
    ["GitHub", LINKS.github], ["LinkedIn", LINKS.linkedin],
    ["Email", LINKS.email && "mailto:" + LINKS.email], ["Résumé", LINKS.resume]
  ].filter(x => x[1]);
  $("#links").innerHTML = linkItems.map(([l, u], i) => `<a class="btn ${i === 0 ? "primary" : ""}" href="${esc(u)}" target="_blank" rel="noopener">${l} ↗</a>`).join("");

  // ---- reveal on scroll ----
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (el.closest(".hero") ? i * 80 : 0) + "ms"; io.observe(el); });

  // ---- count up ----
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "";
    if (reduced) { el.textContent = end + suf; return; }
    const t0 = performance.now();
    (function tick(t) { const k = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + (k === 1 ? suf : ""); if (k < 1) requestAnimationFrame(tick); })(t0);
  }));
  $$("[data-count]").forEach(el => cio.observe(el));

  // ---- role rotator ----
  const words = ["agentic systems", "document pipelines", "learning tools", "things that ship"];
  let wi = 0; const rot = $("#rotator");
  if (!reduced) setInterval(() => { wi = (wi + 1) % words.length; rot.style.opacity = 0; setTimeout(() => { rot.textContent = words[wi]; rot.style.opacity = 1; }, 220); }, 2600);
  rot.style.transition = "opacity .22s";

  // ---- nav state ----
  const nav = $("#nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });
  const secs = ["about", "projects", "experience", "contact"];
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$(".nav nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach(id => so.observe($("#" + id)));

  // ---- accent switcher ----
  const ACC = [["#22c55e", "#04210f"], ["#a78bfa", "#150b33"], ["#fbbf24", "#2a1d00"], ["#22d3ee", "#032630"], ["#fb7185", "#31060f"]];
  let ai = +(sessionStorage.getItem("accent") || 0);
  function setAccent(i) {
    ai = (i + ACC.length) % ACC.length;
    document.documentElement.style.setProperty("--accent", ACC[ai][0]);
    document.documentElement.style.setProperty("--accent-ink", ACC[ai][1]);
    try { sessionStorage.setItem("accent", ai); } catch (_) {}
    window.__accent = ACC[ai][0];
  }
  setAccent(ai);
  $("#accent-btn").addEventListener("click", () => setAccent(ai + 1));

  // ---- terminal ----
  const term = $("#term"), tin = $("#term-input");
  const print = s => { term.textContent += s + "\n"; term.scrollTop = term.scrollHeight; };
  const CMDS = {
    help: () => "commands: whoami  projects  stack  now  contact  github  clear",
    whoami: () => "aditya kalavala\ncs & ai @ purdue, class of 2028\nco-founder, codeedu",
    projects: () => PROJECTS.map(p => "· " + p.name.toLowerCase()).join("\n") + "\n(click a card above for details)",
    stack: () => Object.entries(STACK).map(([k, v]) => k + ": " + v.join(", ")).join("\n"),
    now: () => "agent runtimes, ugly real-world documents,\nand path planning for a robot.",
    contact: () => linkItems.map(([l, u]) => l.toLowerCase() + ": " + u.replace("mailto:", "")).join("\n"),
    github: () => { window.open(LINKS.github, "_blank", "noopener"); return "opening github…"; },
    clear: () => { term.textContent = ""; return ""; },
    sudo: () => "nice try."
  };
  print("hi, I'm aditya. type `help`.");
  tin.addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    const raw = tin.value.trim(); tin.value = ""; if (!raw) return;
    print("$ " + raw);
    const fn = CMDS[raw.split(/\s+/)[0].toLowerCase()];
    const out = fn ? fn() : "command not found: " + raw.split(/\s+/)[0] + " (try help)";
    if (out) print(out);
  });

  // ---- command palette ----
  const pal = $("#palette"), pin = $("#p-input"), plist = $("#p-list");
  const go = id => () => { const el = document.getElementById(id); el && el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); };
  const ACTIONS = [
    ["Go to About", "section", go("about")], ["Go to Projects", "section", go("projects")],
    ["Go to Experience", "section", go("experience")], ["Go to Contact", "section", go("contact")],
    ...PROJECTS.map(p => ["Open: " + p.name, "project", () => openProject(p.id)]),
    ["Open GitHub", "link", () => window.open(LINKS.github, "_blank", "noopener")],
    ...(LINKS.linkedin ? [["Open LinkedIn", "link", () => window.open(LINKS.linkedin, "_blank", "noopener")]] : []),
    ...(LINKS.resume ? [["Open résumé", "link", () => window.open(LINKS.resume, "_blank", "noopener")]] : []),
    ["Change accent colour", "theme", () => setAccent(ai + 1)]
  ];
  let sel = 0, shown = ACTIONS;
  function renderPalette() {
    const q = pin.value.toLowerCase();
    shown = ACTIONS.filter(a => a[0].toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    plist.innerHTML = shown.map((a, i) => `<li role="option" aria-selected="${i === sel}" data-i="${i}">${esc(a[0])}<small>${a[1]}</small></li>`).join("") || `<li>No matches</li>`;
  }
  function run(i) { const a = shown[i]; if (!a) return; pal.close(); setTimeout(a[2], 50); }
  function openPalette() { if (modal.open) modal.close(); pin.value = ""; sel = 0; renderPalette(); pal.showModal(); pin.focus(); }
  $("#palette-btn").addEventListener("click", openPalette);
  addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.open ? pal.close() : openPalette(); }
  });
  pin.addEventListener("input", () => { sel = 0; renderPalette(); });
  pin.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(sel + 1, shown.length - 1); renderPalette(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(sel - 1, 0); renderPalette(); }
    else if (e.key === "Enter") { e.preventDefault(); run(sel); }
  });
  plist.addEventListener("click", e => { const li = e.target.closest("li[data-i]"); if (li) run(+li.dataset.i); });
  pal.addEventListener("click", e => { if (e.target === pal) pal.close(); });

  // ---- particle field ----
  const cv = $("#bg"), ctx = cv.getContext("2d");
  let W, H, pts = [], mouse = { x: -999, y: -999 }, dpr = Math.min(devicePixelRatio || 1, 2), raf;
  function resize() {
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const gap = W < 700 ? 46 : 38; pts = [];
    for (let x = gap / 2; x < W; x += gap) for (let y = gap / 2; y < H; y += gap) pts.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
  }
  function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = window.__accent || "#22c55e";
    for (const p of pts) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 19600) { const d = Math.sqrt(d2) || 1, f = (140 - d) / 140 * 2.2; p.vx += dx / d * f; p.vy += dy / d * f; }
      p.vx += (p.ox - p.x) * .06; p.vy += (p.oy - p.y) * .06; p.vx *= .82; p.vy *= .82; p.x += p.vx; p.y += p.vy;
      const near = Math.max(0, 1 - Math.sqrt(d2) / 220);
      ctx.globalAlpha = .12 + near * .6; ctx.beginPath(); ctx.arc(p.x, p.y, 1.2 + near * 1.6, 0, 6.283); ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  resize(); addEventListener("resize", resize);
  if (reduced) { ctx.fillStyle = "#22c55e"; ctx.globalAlpha = .15; pts.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 1.2, 0, 6.283); ctx.fill(); }); }
  else {
    addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
    document.addEventListener("visibilitychange", () => { document.hidden ? cancelAnimationFrame(raf) : (raf = requestAnimationFrame(frame)); });
    raf = requestAnimationFrame(frame);
  }
})();
