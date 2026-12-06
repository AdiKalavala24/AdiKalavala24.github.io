(() => {
  "use strict";
  // ---- Edit these ----
  const LINKS = {
    github: "https://github.com/AdiKalavala24",
    linkedin: "https://www.linkedin.com/in/adi-kalavala/",
    email: "2reachadi@gmail.com",
    resume: "assets/Resume_Aditya_Kalavala.pdf"
  };

  // Paste the API URL printed by `sam deploy` (see analytics/README.md). Empty = tracking off.
  const ANALYTICS_URL = "";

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
        "A content-derivation engine generates 5 teaching methods per skill node across 100 nodes and 20 curriculum paths from sparse authored content.",
        "A queue-based controller switches methods mid-lesson without interrupting an active question, and guards against stale sensor readings.",
        "Gemini output is Zod-schema-gated with a fail-soft fallback, so the app stays fully functional offline with no API key.",
        "Tested with positive results; not on the App Store yet."
      ],
      links: [["Source", "https://github.com/AdiKalavala24/chiron"]]
    },
    {
      id: "k1", name: "K-1 Scanner", tag: "Document AI for a wealth-management client", cats: ["AI & Agents", "Mobile"],
      blurb: "On-device OCR that extracts fields from tax K-1s. Built through Purdue Venture Consulting and now used on real forms at a tax advisory firm.",
      stack: ["Flutter", "Swift", "Apple Vision", "FastAPI", "React", "Tesseract"],
      facts: [
        "iOS scanner runs fully on-device with Apple Vision, keeping client documents private by design.",
        "A second pipeline (FastAPI, React, Tesseract) handled the server-side route; the team compared both architectures.",
        "Extracted all fields correctly on real K-1s and replaced hours of manual entry.",
        "The same engagement produced an LLM-powered portfolio assistant with a privacy-first design."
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
      id: "qrs", name: "Quantum portfolio app", tag: "QRS Hackathon 2026", cats: ["Full-Stack"],
      blurb: "Portfolio management app that runs its calculations on quantum computers from Quantum Research Sciences.",
      stack: ["Python", "yfinance", "pandas", "NumPy", "Quantum computing"],
      facts: [
        "Pulled market data with yfinance and computed financial metrics with pandas and NumPy.",
        "Ran the portfolio calculations on QRS quantum hardware.",
        "Qualified for the Quantum Software Store, where it is slated to go operational."
      ],
      links: []
    },
    {
      id: "capone", name: "Claude Code analytics agent", tag: "Capital One · Summer 2026", cats: ["AI & Agents", "Full-Stack"],
      blurb: "Autonomous Python pipeline where Claude Code agents, using custom skills, navigate SQL schemas and validate their own output against Snowflake.",
      stack: ["Python", "Claude Code", "LLM tooling", "Snowflake", "SQL"],
      facts: [
        "Custom Claude Code skills let the agent plan queries, run them and check results without hand-holding.",
        "Cut multi-day analysis down to a single automated run.",
        "Also built an AI chatbot with an in-app dashboard that turns pipeline outputs into interactive visualizations.",
        "Greenfield build, from scratch."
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
      id: "purpl", name: "PURPL telemetry", tag: "Purdue rocket propulsion lab", cats: ["Full-Stack"],
      blurb: "Post-test data regression web app for Purdue's Undergraduate Rocket Propulsion Laboratory.",
      stack: ["React", "TypeScript", "Flask", "PostgreSQL", "Docker"],
      facts: [
        "Architected a full-stack data platform (React, Python, SQL) ingesting 10,000+ points/sec at 99.9% integrity.",
        "Migrated 3 legacy apps to Docker, cutting deployment time 75% and speeding analysis 30% for 50+ users."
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
        "Hosted 6 hackathons with 800+ international participants and 50+ judges.",
        "Instructors have run 15+ free online classes in CS, programming, geometry and school subjects.",
        "Network spans 10 countries, including China, Thailand, India, South Africa and Germany.",
        "Raised over $30,000 in donations for student collaboration, tech resources and events.",
        "As VP, manages international teachers and advisors and oversees published lessons."
      ],
      links: []
    }
  ];

  const TIMELINE = [
    { role: "Software Developer", org: "ESAP: Embedded Systems @ Purdue", when: "Aug 2026 – Present", d: "Working on 3D detection and collision-free path planning for the club's Wall-E robot." },
    { role: "Undergraduate Research Assistant", org: "Purdue University · AR/VR networking & computer vision, under Prof. Sonia Fahmy", when: "Aug 2026 – Present", d: "Built a Python and Unity simulator for multi-user adaptive streaming over WiFi to VR/XR users. Meta-funded." },
    { role: "Software Engineering Intern", org: "Capital One", when: "Jun – Aug 2026", d: "Built an autonomous pipeline where Claude Code agents navigate SQL schemas and validate output, plus an AI chatbot with an in-app dashboard." },
    { role: "Software & Product Engineering Intern", org: "Elysian Wealth Ventures", when: "Feb 2026 – Present", d: "Built an on-device OCR pipeline (Flutter, Swift, Apple Vision), a FastAPI and React extraction tool, and an LLM portfolio assistant." },
    { role: "Software Developer", org: "Google Developers Group · Purdue", when: "Oct 2025 – May 2026", d: "Worked on an AI-driven scheduling platform that tracks real-time course availability, forecasts seat openings and recommends course alternatives." },
    { role: "Software Engineer", org: "Purdue Undergraduate Rocket Propulsion Laboratory (PURPL)", when: "Aug – Dec 2025", d: "Built a full-stack telemetry platform and moved 3 legacy apps to Docker." },
    { role: "Co-Founder & Vice President", org: "CodeEdu", when: "Nov 2023 – Present", d: "Nonprofit that raised $30K+ and hosted 6 hackathons with 800+ participants." },
    { role: "Software Engineering Intern", org: "Ziplyne", when: "May – Aug 2023", d: "Built financial data visualization tools in React and Flask." }
  ];

  const STACK = {
    "Languages": ["Python", "TypeScript", "JavaScript", "Swift", "Java", "C/C++", "SQL"],
    "Frameworks": ["React", "Next.js", "React Native", "Expo", "FastAPI", "Flask"],
    "AI / ML": ["Anthropic API", "OpenAI API", "Gemini API", "Pydantic-AI", "PyTorch", "TensorFlow", "scikit-learn", "MediaPipe"],
    "Infra & Tools": ["Docker", "Kubernetes", "AWS", "PostgreSQL", "Git / GitHub"]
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
  const lockEl = document.documentElement;
  const unlock = () => { if (!$("dialog[open]")) lockEl.classList.remove("lock"); };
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
    track("project_open", id);
    if (!modal.open) { lockEl.classList.add("lock"); modal.showModal(); }
    history.replaceState(null, "", "#" + id);
  }
  grid.addEventListener("click", e => { const c = e.target.closest(".proj"); if (c) openProject(c.dataset.id); });
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => { history.replaceState(null, "", location.pathname); unlock(); });
  document.addEventListener("click", e => { const a = e.target.closest("[data-open]"); if (a) { e.preventDefault(); openProject(a.dataset.open); } });
  if (location.hash && PROJECTS.some(p => "#" + p.id === location.hash)) setTimeout(() => openProject(location.hash.slice(1)), 300);

  // ---- timeline / stack / links ----
  $("#timeline").innerHTML = TIMELINE.map(x => `<li class="tl reveal"><span class="when">${esc(x.when)}</span><h3>${esc(x.role)}</h3><span class="org">${esc(x.org)}</span><p>${esc(x.d)}</p></li>`).join("");
  $("#stack-grid").innerHTML = Object.entries(STACK).map(([k, v]) => `<div class="trow"><h3>${esc(k)}</h3><ul class="pills">${v.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>`).join("");
  const linkItems = [
    ["GitHub", LINKS.github], ["LinkedIn", LINKS.linkedin],
    [LINKS.email, LINKS.email && "mailto:" + LINKS.email], ["Résumé", LINKS.resume]
  ].filter(x => x[1]);
  $("#links").innerHTML = linkItems.map(([l, u], i) => `<a class="btn ${i === 0 ? "primary" : ""}" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join("");

  // ---- reveal on scroll ----
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (el.closest(".hero") ? i * 80 : 0) + "ms"; io.observe(el); });

  // ---- count up ----
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "";
    if (reduced) { el.textContent = end.toLocaleString("en-US") + suf; return; }
    const t0 = performance.now();
    (function tick(t) { const k = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))).toLocaleString("en-US") + (k === 1 ? suf : ""); if (k < 1) requestAnimationFrame(tick); })(t0);
  }));
  $$("[data-count]").forEach(el => cio.observe(el));

  // ---- role rotator ----
  const words = ["LLM agents", "mobile apps", "full-stack systems", "things that ship"];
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

  // ---- accent: click cycles, double-click opens a colour picker ----
  const SWATCHES = ["#22c55e", "#10b981", "#14b8a6", "#22d3ee", "#38bdf8", "#3b82f6", "#6366f1", "#a78bfa", "#d946ef", "#f472b6", "#fb7185", "#ef4444", "#f97316", "#fbbf24", "#eab308", "#a3e635", "#f8fafc", "#94a3b8"];
  const inkFor = hex => { const n = parseInt(hex.slice(1), 16), l = (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255; return l > 0.55 ? "#0b1020" : "#ffffff"; };
  let accent = "#22c55e";
  try { const v = sessionStorage.getItem("accent"); if (/^#[0-9a-f]{6}$/i.test(v || "")) accent = v; } catch (_) {}
  function setAccent(hex) {
    if (!/^#[0-9a-f]{6}$/i.test(hex)) return false;
    accent = hex.toLowerCase();
    document.documentElement.style.setProperty("--accent", accent);
    document.documentElement.style.setProperty("--accent-ink", inkFor(accent));
    try { sessionStorage.setItem("accent", accent); } catch (_) {}
    window.__accent = accent;
    const c = $("#p-custom"), h = $("#p-hex"); if (c) c.value = accent; if (h) h.value = accent;
    $$(".sw").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === accent));
    return true;
  }
  const picker = $("#picker"), abtn = $("#accent-btn");
  picker.querySelector(".sw-grid").innerHTML = SWATCHES.map(c => `<button type="button" class="sw" data-c="${c}" style="background:${c}" aria-label="${c}" aria-pressed="false"></button>`).join("");
  const cycle = () => setAccent(SWATCHES[(Math.max(0, SWATCHES.indexOf(accent)) + 1) % 8]);
  function openPicker() { picker.hidden = false; abtn.setAttribute("aria-expanded", "true"); setAccent(accent); }
  function closePicker() { picker.hidden = true; abtn.setAttribute("aria-expanded", "false"); }
  let baseAccent = accent, lastClick = 0;
  abtn.addEventListener("click", () => {
    const now = Date.now();
    if (now - lastClick > 700) baseAccent = accent;   // remember the colour before a click or double-click
    lastClick = now;
    cycle();
  });
  abtn.addEventListener("dblclick", () => {
    setAccent(baseAccent);                            // undo the two cycles from the double-click
    picker.hidden ? openPicker() : closePicker();
  });
  picker.addEventListener("click", e => { const b = e.target.closest(".sw"); if (b) setAccent(b.dataset.c); });
  $("#p-custom").addEventListener("input", e => setAccent(e.target.value));
  $("#p-hex").addEventListener("change", e => { const v = e.target.value.trim(); setAccent(v.startsWith("#") ? v : "#" + v) || (e.target.value = accent); });
  document.addEventListener("pointerdown", e => { if (!picker.hidden && !e.target.closest("#picker, #accent-btn")) closePicker(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !picker.hidden) closePicker(); });
  setAccent(accent);

  // brand: smooth scroll to the very top, keep the URL clean
  try { history.scrollRestoration = "manual"; } catch (_) {}
  $(".brand").addEventListener("click", e => {
    e.preventDefault();
    history.replaceState(null, "", location.pathname);
    scrollTo({ top: 0, behavior: "instant" });
    location.reload();
  });

  // ---- terminal ----
  const term = $("#term"), tin = $("#term-input");
  const print = t => { term.textContent += t + "\n"; term.scrollTop = term.scrollHeight; };
  const COLORS = { green: "#22c55e", teal: "#14b8a6", cyan: "#22d3ee", blue: "#3b82f6", indigo: "#6366f1", violet: "#a78bfa", purple: "#a78bfa", pink: "#f472b6", rose: "#fb7185", red: "#ef4444", orange: "#f97316", amber: "#fbbf24", yellow: "#eab308", lime: "#a3e635", white: "#f8fafc" };
  const FILES = {
    "about.txt": () => "cs & ai student at purdue (dean's list).\nbuilds llm agents, mobile apps and full-stack systems.\nco-founded codeedu.",
    "contact.txt": () => linkItems.map(([l, u]) => u.replace("mailto:", "")).join("\n"),
    "resume.pdf": () => { if (LINKS.resume) window.open(LINKS.resume, "_blank", "noopener"); return "opening resume.pdf…"; }
  };
  const findProject = q => PROJECTS.find(p => p.id === q || p.name.toLowerCase() === q || p.name.toLowerCase().replace(/\s+/g, "-") === q);
  const open = url => { if (url) window.open(url, "_blank", "noopener"); return url ? "opening…" : "no link set."; };
  const history_ = []; let hpos = 0;
  const FORTUNES = [
    "a merge conflict is in your future.", "the bug is in the code you did not write.", "you will ship on a friday and it will be fine.",
    "your next idea needs one more cache.", "today's outage is tomorrow's postmortem.", "the tests pass. be suspicious.",
    "you will soon rename a variable and feel joy.", "off-by-one errors are the universe keeping you humble.", "a stranger will approve your pull request without reading it.",
    "the answer is in the logs. the logs are in another region.", "you will finally understand recursion. see: recursion.", "your side project will find its first user. it will be you.",
    "there is no bug, only undocumented features.", "the cloud is just someone else's computer, on fire.", "a slow query shall be revealed to you, and it is yours.",
    "you will delete the wrong branch. git reflog will save you.", "good things come to those who commit often.", "a wild null pointer appears.",
    "it works on my machine. ship my machine.", "the deadline is a suggestion. the demo is not.", "somewhere, a semicolon is missing you.",
    "you will be asked to estimate this. say two weeks.", "your lucky number is 404. (not found.)"
  ];
  let fortuneBag = [];
  const nextFortune = () => {
    if (!fortuneBag.length) { fortuneBag = FORTUNES.map(f => [Math.random(), f]).sort((x, y) => x[0] - y[0]).map(x => x[1]); }
    return fortuneBag.pop();
  };
  const JOKES = {
    sudo: "nice try. you are not in the sudoers file. this incident will be reported (to nobody).",
    rm: "permission denied. my resume stays.",
    vim: "you are in vim now. to leave, type :q (good luck).",
    emacs: "emacs needs three pinkies and a pot of coffee. none available.",
    exit: "there is no escape. (try scrolling down.)",
    ping: "pong. 64 bytes from aditya: time=0.1ms (it is a div, it is close).",
    hello: "hello, world.",
    hi: "bye, world.",
    coffee: "418: i am a teapot.",
    hack: "accessing mainframe… just kidding. this is a static page on github pages.",
    matrix: "red pill or blue pill? the accent button has 18 more colours.",
    git: "git blame says it was me. git push --force says please do not.",
    python: "python: import antigravity (not installed here).",
    npm: "npm install: 1,204 packages. this site has zero dependencies.",
    fortune: () => nextFortune()
  };
  const CMDS = {
    help: () => [
      ["help", "this list"], ["whoami", "who i am"], ["ls", "list files"], ["cat <name>", "read a file or project"],
      ["open <name>", "open a project or link"], ["projects", "my projects"], ["stack", "my tech stack"], ["now", "what i'm working on"],
      ["contact", "how to reach me"], ["email", "my email"], ["github", "open github"], ["linkedin", "open linkedin"],
      ["resume", "open my resume"], ["theme <colour>", "change accent (name or #hex)"], ["date", "current date"], ["pwd", "current directory"],
      ["echo <text>", "repeat text"], ["history", "past commands"], ["neofetch", "system info"], ["clear", "clear the screen"]
    ].map(([c, d]) => c.padEnd(15) + d).join("\n") + "\n\ntab completes, up/down for history.\ntry a few weird ones.",
    whoami: () => "aditya kalavala\ncs & ai @ purdue\nco-founder, codeedu",
    pwd: () => "/home/aditya",
    date: () => new Date().toString().split(" GMT")[0],
    echo: a => a.join(" "),
    history: () => history_.map((c, i) => String(i + 1).padStart(3) + "  " + c).join("\n") || "(empty)",
    ls: a => a[0] === "projects" || a[0] === "projects/" ? PROJECTS.map(p => p.id).join("  ") : "about.txt  contact.txt  resume.pdf  projects/",
    cat: a => {
      if (!a[0]) return "usage: cat <file|project>";
      const key = a[0].toLowerCase().replace(/^projects\//, "");
      if (FILES[key] && key !== "resume.pdf") return FILES[key]();
      const p = findProject(key);
      return p ? p.name + "\n" + p.blurb + "\nstack: " + p.stack.join(", ") : "cat: " + a[0] + ": no such file";
    },
    open: a => {
      const t = (a[0] || "").toLowerCase();
      if (t === "github") return open(LINKS.github);
      if (t === "linkedin") return open(LINKS.linkedin);
      if (t === "resume" || t === "resume.pdf") return FILES["resume.pdf"]();
      const p = findProject(t);
      if (p) { openProject(p.id); return "opening " + p.name + "…"; }
      return "usage: open <project|github|linkedin|resume>";
    },
    projects: () => PROJECTS.map(p => "· " + p.id).join("\n") + "\n(try: open wayport)",
    stack: () => Object.entries(STACK).map(([k, v]) => k.toLowerCase() + ": " + v.join(", ")).join("\n"),
    now: () => "agent runtimes, on-device ai, and path planning for a robot.",
    contact: () => FILES["contact.txt"](),
    email: () => LINKS.email || "no email set.",
    github: () => open(LINKS.github),
    linkedin: () => open(LINKS.linkedin),
    resume: () => FILES["resume.pdf"](),
    theme: a => {
      const v = (a[0] || "").toLowerCase();
      if (!v) return "usage: theme <" + Object.keys(COLORS).join("|") + "|#hex>";
      return setAccent(COLORS[v] || v) ? "accent set to " + accent : "unknown colour: " + v;
    },
    neofetch: () => "aditya@purdue\n-------------\nos:     human\nshell:  curiosity\nlangs:  python, typescript, swift\nfocus:  llm agents, mobile, full-stack\ntheme:  " + accent,
    clear: () => { term.textContent = ""; return ""; },
    secrets: () => "you found it. hidden commands:\n" + Object.keys(JOKES).join("  ")
  };
  const NAUGHTY = new Set(["damn", "crap", "hell", "ass", "shit", "fuck", "bitch", "stupid", "idiot", "dumb"]);
  const isNaughty = raw => raw.toLowerCase().split(/[^a-z]+/).some(w => NAUGHTY.has(w));
  let inVim = false, vimTries = 0;
  const VIM_FAILS = [
    "E37: No write since last change (add ! to override)",
    "E45: 'readonly' option is set. nice try.",
    "E212: can't open file for writing. this site is read-only, like prod on a friday.",
    "you pressed :q again. vim pressed nothing. vim wins.",
    "E492: not an editor command. (it is. it just does not like you.)"
  ];
  function vimCmd(c) {
    if (!inVim) return "E492: not an editor command: " + c + " (you have to be in vim first. try `vim`.)";
    if (![":q", ":q!", ":wq", ":x", ":w", ":qa", ":qa!", ":wq!"].includes(c)) return "E492: not an editor command: " + c;
    if (c === ":w") return "written: 0 lines. you did nothing, and vim noticed.";
    if (++vimTries >= 5) { inVim = false; vimTries = 0; return "...fine. vim lets you go this time. you are out. do not tell anyone."; }
    return VIM_FAILS[vimTries - 1] + "  (" + (5 - vimTries) + " more tries)";
  }
  const NAMES = Object.keys(CMDS).filter(n => n !== "secrets").sort();
  print("hi, i'm aditya. type `help`.");
  tin.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      const raw = tin.value.trim(); tin.value = ""; if (!raw) return;
      history_.push(raw); hpos = history_.length;
      print("$ " + raw);
      const [cmd, ...args] = raw.split(/\s+/), c = cmd.toLowerCase();
      let out;
      if (isNaughty(raw)) out = "that's not very nice.";
      else if (c.startsWith(":")) out = vimCmd(c);
      else if (CMDS[c]) out = CMDS[c](args);
      else if (c in JOKES) { out = typeof JOKES[c] === "function" ? JOKES[c]() : JOKES[c]; if (c === "vim") { inVim = true; vimTries = 0; } }
      else if (c.startsWith("./") || c.startsWith("cd")) out = "this is a tiny shell. try `ls`.";
      else out = "command not found: " + cmd + " (try help)";
      if (out) print(out);
    } else if (e.key === "ArrowUp") { e.preventDefault(); if (hpos > 0) tin.value = history_[--hpos]; }
    else if (e.key === "ArrowDown") { e.preventDefault(); tin.value = hpos < history_.length - 1 ? history_[++hpos] : (hpos = history_.length, ""); }
    else if (e.key === "Tab") {
      e.preventDefault();
      const parts = tin.value.split(/\s+/), last = (parts.pop() || "").toLowerCase();
      if (!last) return;
      const pool = parts.length ? [...PROJECTS.map(p => p.id), ...Object.keys(FILES), "github", "linkedin", "resume", ...Object.keys(COLORS)] : NAMES;
      const m = pool.filter(n => n.startsWith(last));
      if (m.length === 1) tin.value = [...parts, m[0]].join(" ") + " ";
      else if (m.length > 1) print(m.join("  "));
    }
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
    ["Pick accent colour…", "theme", () => setTimeout(openPicker, 80)]
  ];
  let sel = 0, shown = ACTIONS;
  function renderPalette() {
    const q = pin.value.toLowerCase();
    shown = ACTIONS.filter(a => a[0].toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    plist.innerHTML = shown.map((a, i) => `<li role="option" aria-selected="${i === sel}" data-i="${i}">${esc(a[0])}<small>${a[1]}</small></li>`).join("") || `<li>No matches</li>`;
  }
  function run(i) { const a = shown[i]; if (!a) return; pal.close(); setTimeout(a[2], 50); }
  function openPalette() { if (modal.open) modal.close(); pin.value = ""; sel = 0; renderPalette(); lockEl.classList.add("lock"); pal.showModal(); pin.focus(); }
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
  pal.addEventListener("close", unlock);

  // ---- anonymous click counts (no cookies, no IPs, honors Do Not Track) ----
  const optOut = navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true;
  const ref = ((new URLSearchParams(location.search).get("ref") || "direct").toLowerCase().replace(/[^a-z0-9_-]/g, "")).slice(0, 24) || "direct";
  function track(e, t = "") {
    if (!ANALYTICS_URL || optOut) return;
    try { navigator.sendBeacon(ANALYTICS_URL, JSON.stringify({ e, t, r: ref })); } catch (_) {}
  }
  track("pageview");
  document.addEventListener("click", ev => {
    const a = ev.target.closest("a[href]"); if (!a) return;
    if (a.id === "resume-link" || a.getAttribute("href") === LINKS.resume) return track("resume_click");
    if (a.hostname && a.hostname !== location.hostname) track("link_click", a.hostname + (a.textContent.trim().split(/\s+/)[0] ? ":" + a.textContent.trim().split(/\s+/)[0] : ""));
  });
  window.__track = track;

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
