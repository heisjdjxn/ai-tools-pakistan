/* ===== AI Tools Pakistan — script.js =====
   HOW TO UPDATE: edit CONFIG, CATEGORIES, TOOLS and ARTICLES below.
   Everything else (pages, search, filters, routing) updates automatically. */

/* ---------- 1. SETTINGS ---------- */
const CONFIG = {
  siteName: "AI Tools Pakistan",
  siteUrl: "https://heisjdjxn.github.io/ai-tools-pakistan/",                      // After publishing, put your URL here, e.g. "https://username.github.io/ai-tools-pakistan/"
  contactEmail: "hello@husnainshafiq.1st@gmail.com",// CHANGE THIS to your real address
  newsletterEndpoint: ""            // Paste a form-backend URL (e.g. Formspree) to make the newsletter work. Empty = not connected.
};

/* ---------- 2. DATA ---------- */
const CATEGORIES = [
  { id: "writing",   name: "AI Writing Tools",       icon: "✍️", desc: "Draft, edit and summarise text." },
  { id: "image",     name: "AI Image Generators",    icon: "🎨", desc: "Turn text prompts into pictures." },
  { id: "video",     name: "AI Video Generators",    icon: "🎬", desc: "Create and edit video clips." },
  { id: "photo",     name: "AI Photo Editing",       icon: "🖼️", desc: "Improve and retouch photos." },
  { id: "students",  name: "AI Tools for Students",  icon: "🎓", desc: "Study, research and write." },
  { id: "free",      name: "Free AI Tools",          icon: "🆓", desc: "Tools that offer a free plan." },
  { id: "productivity", name: "AI Productivity Tools", icon: "⚡", desc: "Save time on daily work." }
];

/* Pricing: "plans" is shown on each card. Only verified facts are stored.
   `checked` = when the free/paid status was last confirmed on the official site. */
const TOOLS = [
  { id: "chatgpt", name: "ChatGPT", maker: "OpenAI", cats: ["writing","students","free","productivity"],
    desc: "A conversational AI assistant for writing, brainstorming, explaining topics and answering questions.",
    plans: "Free plan available. Paid plans (Go, Plus, Pro and others) offer higher limits.",
    note: "OpenAI has stated that ads are being introduced on the Free and Go tiers in some countries. Plan features and limits change often.",
    url: "https://chatgpt.com/", checked: "Dec 2026", h: [260, 290] },
  { id: "gemini", name: "Google Gemini", maker: "Google", cats: ["writing","image","students","free","productivity"],
    desc: "Google's AI assistant for chatting, writing help, research and image creation, linked to your Google account.",
    plans: "Free to use with a Google account. Paid Google AI plans add higher limits.",
    note: "Features depend on your country, age and account type.",
    url: "https://gemini.google.com/", checked: "Dec 2026", h: [225, 255] },
  { id: "claude", name: "Claude AI", maker: "Anthropic", cats: ["writing","students","free","productivity"],
    desc: "An AI assistant for writing, analysing documents, summarising and working through problems step by step.",
    plans: "Free plan available. Paid plans offer more usage.",
    note: "Free-plan limits vary with demand.",
    url: "https://claude.ai/", checked: "Dec 2026", h: [20, 330] },
  { id: "canva", name: "Canva AI", maker: "Canva", cats: ["image","photo","productivity","free"],
    desc: "AI features inside Canva's design editor, helping you make graphics, edit images and build presentations.",
    plans: "Canva has a free plan and paid plans. Some AI features may be limited on the free plan.",
    note: "Check Canva's pricing page to see which AI features your plan includes.",
    url: "https://www.canva.com/", checked: "Dec 2026", h: [190, 280] },
  { id: "leonardo", name: "Leonardo AI", maker: "Leonardo.Ai", cats: ["image","free"],
    desc: "An AI image generation platform for creating artwork, concept designs and visual ideas from text prompts.",
    plans: "Offers a free plan with limited usage, plus paid plans.",
    note: "Free usage is limited and the allowance can change.",
    url: "https://leonardo.ai/", checked: "Dec 2026", h: [300, 340] },
  { id: "copilot", name: "Microsoft Copilot", maker: "Microsoft", cats: ["writing","productivity","free"],
    desc: "Microsoft's AI assistant for answering questions, drafting text and helping with everyday tasks.",
    plans: "Free to use with a Microsoft account. Extra features come with paid Microsoft plans.",
    note: "Features vary by region and account type.",
    url: "https://copilot.microsoft.com/", checked: "Dec 2026", h: [205, 245] },
  { id: "capcut", name: "CapCut AI", maker: "ByteDance", cats: ["video","photo","free"],
    desc: "A video editor with AI-assisted tools for editing clips, adding captions and polishing short videos.",
    plans: "Free to start. Some advanced features need a paid plan.",
    note: "Which AI features are free changes often, so check inside the app.",
    url: "https://www.capcut.com/", checked: "Dec 2026", h: [330, 20] },
  { id: "flow", name: "Google Flow", maker: "Google", cats: ["video","image","free"],
    desc: "Google's AI filmmaking tool for creating clips and scenes from text, images and video references.",
    plans: "Free to try with daily credits. Google AI Plus, Pro and Ultra plans add more credits.",
    note: "Not available in every country, and you must be 18 or older. VPNs do not unlock unsupported regions.",
    url: "https://labs.google/fx/tools/flow", checked: "Dec 2026", h: [250, 200] }
];

/* Articles. type "tutorial" appears on the Tutorials page. body = list of blocks. */
const ARTICLES = [
  { id: "chatgpt-for-beginners", type: "tutorial", title: "How to Use ChatGPT for Beginners", date: "2026-11-20", read: "5 min", h: [260, 290],
    desc: "A first-day guide: sign up, write a clear prompt, and get better answers.",
    body: [["p","ChatGPT is a chat assistant. You type a message, called a prompt, and it replies. You do not need technical skills to start."],
      ["h","Getting started"],["ol",["Open the official ChatGPT website or app.","Create an account using an email address or a supported sign-in option.","Type your question in the message box and press send."]],
      ["h","Write better prompts"],["p","Tell the tool who you are, what you want and how you want it. Compare “Explain photosynthesis” with “Explain photosynthesis to a Grade 8 student in five short bullet points.” The second gives the assistant much more to work with."],
      ["h","Stay careful"],["p","AI can make mistakes. Check important facts, dates and numbers with a trusted source, and never share passwords or private details in a chat."]] },
  { id: "create-ai-images", type: "tutorial", title: "How to Create AI Images", date: "2026-11-14", read: "6 min", h: [225, 255],
    desc: "Learn how to describe a picture so an AI image generator can draw it.",
    body: [["p","An AI image generator turns a written description into a picture. The quality of the result depends mostly on how clearly you describe what you want."],
      ["h","A simple prompt recipe"],["ol",["Name the subject: “a street food stall in Lahore”.","Add the setting and time: “at night, after rain”.","Add a style: “watercolour illustration” or “realistic photo”.","Generate, then change one detail at a time."]],
      ["h","Pick a tool"],["p","Several tools on this site can create images, including Google Gemini, Canva AI, Leonardo AI and Google Flow. Free allowances differ, so check each tool's page."],
      ["h","Use images responsibly"],["p","Do not create images of real people without their permission, and read each tool's terms before using results for business."]] },
  { id: "generate-ai-videos", type: "tutorial", title: "How to Generate AI Videos", date: "2026-11-08", read: "6 min", h: [330, 20],
    desc: "A beginner workflow for turning an idea into a short AI-made clip.",
    body: [["p","AI video tools can create short clips from text or images, or help you edit footage you already have."],
      ["h","A simple workflow"],["ol",["Write one sentence describing the scene.","Pick a tool such as Google Flow for generating clips or CapCut for editing.","Generate a short clip first. Short tests use fewer credits.","Add captions, music you have the right to use, and export."]],
      ["h","Know the limits"],["p","Most tools limit free use with credits or daily allowances, and some are not available in every country. Check the tool's official page before you plan a project."]] },
  { id: "free-ai-tools-for-students", type: "tutorial", title: "Best Free AI Tools for Students", date: "2026-10-30", read: "5 min", h: [150, 260],
    desc: "Ways students can use free AI tools to study, without handing over their thinking.",
    body: [["p","Free AI assistants can explain hard topics, quiz you and help plan revision. They work best as a tutor, not a replacement for your own work."],
      ["h","Good ways to use AI"],["ul",["Ask for a topic to be explained in simpler words.","Ask for practice questions, then answer them yourself.","Ask for feedback on a paragraph you wrote.","Turn your notes into a revision checklist."]],
      ["h","Where to start"],["p","ChatGPT, Google Gemini, Claude AI and Microsoft Copilot all offer a free way to start. Check each tool page for current details."],
      ["h","Follow your school's rules"],["p","Many schools and universities have rules about AI. Always check them, and never submit AI-written work as your own."]] },
  { id: "use-google-gemini", type: "tutorial", title: "How to Use Google Gemini", date: "2026-10-22", read: "5 min", h: [20, 330],
    desc: "Sign in, ask your first question and learn what to try next.",
    body: [["p","Google Gemini is Google's AI assistant. If you already have a Google account, you can sign in and start."],
      ["h","First steps"],["ol",["Go to the official Gemini website or open the app.","Sign in with your Google account.","Type a question or request.","Reply with follow-ups to improve the answer."]],
      ["h","Ideas to try"],["ul",["Summarise a long article you paste in.","Plan a weekly study schedule.","Draft a polite email, then edit it."]],
      ["h","Note"],["p","Available features can depend on your country, age and account type."]] },
  { id: "ai-safety-basics", type: "article", title: "AI Safety Basics: What Not to Share", date: "2026-11-27", read: "4 min", h: [290, 230],
    desc: "Simple privacy habits to follow whenever you chat with an AI tool.",
    body: [["p","AI chat tools are useful, but anything you type may be stored by the company. A few habits keep you safer."],
      ["ul",["Never share passwords, bank details or ID card numbers.","Remove names and addresses from documents before pasting them.","Read the privacy settings of each tool.","Double-check anything important before acting on it."]],
      ["p","When in doubt, leave it out."]] },
  { id: "how-to-compare-ai-tools", type: "article", title: "How to Choose the Right AI Tool", date: "2026-12-03", read: "4 min", h: [240, 300],
    desc: "Four questions to ask before you pick an AI tool for a task.",
    body: [["p","There is no single best AI tool. The right choice depends on the job."],
      ["ol",["What do I need: text, images, video or editing?","Is there a free plan, and are its limits enough for me?","Is it available in Pakistan?","Does it handle my data in a way I am comfortable with?"]],
      ["p","Try two tools on the same task and keep the one whose results you prefer."]] }
];

/* ---------- 3. HELPERS ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const app = $("#app");
const catName = id => CATEGORIES.find(c => c.id === id)?.name || id;
const grad = h => `style="--h1:hsl(${h[0]} 80% 55%);--h2:hsl(${h[1]} 75% 38%)"`;
const fmtDate = d => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const pageUrl = () => (CONFIG.siteUrl || location.href.split("#")[0]) + location.hash;

function setMeta(title, desc) {
  document.title = title === CONFIG.siteName ? `${CONFIG.siteName} | Discover the Best AI Tools in 2026` : `${title} | ${CONFIG.siteName}`;
  $('meta[name="description"]').content = desc;
  $('meta[property="og:title"]').content = document.title;
}

/* ---------- 4. COMPONENTS ---------- */
const toolCard = t => `
  <article class="card">
    <div class="tool-top"><div class="logo" ${grad(t.h)} aria-hidden="true">${t.name[0]}</div>
      <div><h3>${t.name}</h3><span class="meta">${t.maker}</span></div></div>
    <p>${t.desc}</p>
    <div class="tags"><span class="tag">${catName(t.cats[0])}</span><span class="tag free">${t.plans.split(".")[0]}</span></div>
    <div class="card-foot">
      <a class="btn btn-primary btn-sm" href="${t.url}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${t.name} official website">Visit Tool</a>
      <a class="btn btn-line btn-sm" href="#/tool/${t.id}">Details</a>
    </div>
  </article>`;

const articleCard = a => `
  <article class="card">
    <div class="thumb" ${grad(a.h)} aria-hidden="true"><span>${a.title[0]}</span></div>
    <span class="meta">${a.type === "tutorial" ? "Tutorial" : "Article"} · ${fmtDate(a.date)} · ${a.read} read</span>
    <h3>${a.title}</h3><p>${a.desc}</p>
    <a class="more" href="#/article/${a.id}" aria-label="Read more: ${a.title}">Read More</a>
  </article>`;

const newsletter = () => `
  <section class="section"><div class="wrap"><div class="news">
    <div><h2>Get new AI guides by email</h2><p>Short, useful updates about AI tools and tutorials. No spam.</p></div>
    <form id="newsForm" novalidate>
      <div class="row"><label class="sr" for="nemail" style="position:absolute;left:-999px">Email address</label>
        <input id="nemail" type="email" placeholder="you@example.com" required autocomplete="email">
        <button class="btn btn-primary" type="submit">Subscribe</button></div>
      <small>We use your email only to send this newsletter and never sell it. See our <a href="#/privacy">Privacy Policy</a>. You can unsubscribe at any time.</small>
      <div class="status" id="newsStatus" role="status" aria-live="polite"></div>
    </form></div></div></section>`;

function shareBar(title) {
  const u = encodeURIComponent(pageUrl()), t = encodeURIComponent(title);
  return `<div class="share" aria-label="Share this page">
    <a href="https://wa.me/?text=${t}%20${u}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
    <a href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank" rel="noopener noreferrer">Facebook</a>
    <a href="https://twitter.com/intent/tweet?text=${t}&url=${u}" target="_blank" rel="noopener noreferrer">X</a>
    <a href="https://www.linkedin.com/sharing/share-offsite/?url=${u}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    <button type="button" data-copy>Copy link</button></div>`;
}

const pageHead = (title, text) => `<section class="page-head"><div class="wrap"><h1>${title}</h1><p>${text}</p></div></section>`;

/* Reusable searchable, filterable tool grid */
function toolBrowser({ preset = "", q = "", cat = "" } = {}) {
  const list = (preset ? TOOLS.filter(t => t.cats.includes(preset)) : TOOLS);
  return `<div class="toolbar">
      <div class="searchbar"><input id="fq" type="search" placeholder="Search AI Tools..." value="${q.replace(/"/g, "")}" aria-label="Search AI tools"></div>
      ${preset ? "" : `<div class="chips" role="group" aria-label="Filter by category">
        <button class="chip" aria-pressed="${!cat}" data-cat="">All</button>
        ${CATEGORIES.map(c => `<button class="chip" aria-pressed="${cat === c.id}" data-cat="${c.id}">${c.name}</button>`).join("")}</div>`}
    </div><div class="grid" id="toolGrid" aria-live="polite"></div>`;
}
function wireBrowser({ preset = "", q = "", cat = "" } = {}) {
  const state = { q, cat: preset || cat };
  const draw = () => {
    const s = state.q.trim().toLowerCase();
    const res = TOOLS.filter(t => (!state.cat || t.cats.includes(state.cat)) &&
      (!s || [t.name, t.maker, t.desc, ...t.cats.map(catName)].join(" ").toLowerCase().includes(s)));
    $("#toolGrid").innerHTML = res.length ? res.map(toolCard).join("")
      : `<div class="empty" style="grid-column:1/-1">No tools match “${state.q.replace(/</g, "&lt;")}”. Try a different word or choose All.</div>`;
  };
  $("#fq").addEventListener("input", e => { state.q = e.target.value; draw(); });
  $$(".chip").forEach(b => b.addEventListener("click", () => {
    state.cat = b.dataset.cat; $$(".chip").forEach(c => c.setAttribute("aria-pressed", c === b)); draw();
  }));
  draw();
}

/* ---------- 5. PAGES ---------- */
const pages = {
  "/": () => {
    setMeta(CONFIG.siteName, "Discover free AI tools, AI image and video generators and beginner AI tutorials made for Pakistani users.");
    app.innerHTML = `
    <section class="hero"><div class="wrap hero-in">
      <h1>Discover the Best AI Tools in 2026</h1>
      <p class="lead">Explore powerful AI tools, create stunning images and videos, and learn how artificial intelligence can make your work easier.</p>
      <form class="searchbar" id="heroSearch" role="search">
        <input type="search" id="heroQ" placeholder="Search AI Tools..." aria-label="Search AI tools">
        <button class="btn btn-primary" type="submit">Search</button></form>
      <div class="hero-actions"><a class="btn btn-primary" href="#/tools">Explore AI Tools</a><a class="btn btn-ghost" href="#/tutorials">Read Tutorials</a></div>
    </div></section>
    <section class="section"><div class="wrap">
      <div class="sec-head"><div><h2>Featured AI Tools</h2><p>Eight popular tools to start with. Always confirm current plans on each official site.</p></div><a class="more" href="#/tools">View all tools</a></div>
      <div class="grid">${TOOLS.map(toolCard).join("")}</div></div></section>
    <section class="section soft"><div class="wrap">
      <div class="sec-head"><div><h2>Browse by category</h2><p>Find the right kind of tool for your task.</p></div></div>
      <div class="grid">${CATEGORIES.map(c => `<a class="card cat-card" href="#/tools?cat=${c.id}"><div class="ico" aria-hidden="true">${c.icon}</div><h3>${c.name}</h3><p>${c.desc}</p><small>${TOOLS.filter(t => t.cats.includes(c.id)).length} tools</small></a>`).join("")}</div></div></section>
    <section class="section"><div class="wrap">
      <div class="sec-head"><div><h2>Latest Articles</h2></div><a class="more" href="#/tutorials">All articles</a></div>
      <div class="grid">${[...ARTICLES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map(articleCard).join("")}</div></div></section>
    <section class="section soft"><div class="wrap">
      <div class="sec-head"><div><h2>Popular Tutorials</h2><p>Step-by-step guides for beginners.</p></div></div>
      <div class="grid">${ARTICLES.filter(a => a.type === "tutorial").map(articleCard).join("")}</div></div></section>
    ${newsletter()}`;
    $("#heroSearch").addEventListener("submit", e => { e.preventDefault(); location.hash = `#/tools?q=${encodeURIComponent($("#heroQ").value)}`; });
  },

  "/tools": (qs) => {
    setMeta("AI Tools", "Search and filter popular AI tools for writing, images, video, photo editing, study and productivity.");
    app.innerHTML = pageHead("AI Tools", "Search by name or filter by category.") + `<section class="section"><div class="wrap">${toolBrowser({ q: qs.get("q") || "", cat: qs.get("cat") || "" })}</div></section>`;
    wireBrowser({ q: qs.get("q") || "", cat: qs.get("cat") || "" });
  },
  "/image": () => presetPage("image", "AI Image Tools", "Tools that can generate or edit images from your ideas."),
  "/video": () => presetPage("video", "AI Video Tools", "Tools that can generate or edit video clips."),

  "/tutorials": () => {
    setMeta("Tutorials", "Beginner-friendly AI tutorials and guides.");
    app.innerHTML = pageHead("Tutorials & Articles", "Plain-English guides to using AI tools.") +
      `<section class="section"><div class="wrap"><div class="grid">${ARTICLES.map(articleCard).join("")}</div></div></section>${newsletter()}`;
  },

  "/about": () => textPage("About Us", "Who we are and why this site exists.", `
    <p>AI Tools Pakistan is an independent guide that helps beginners in Pakistan discover AI tools and learn how to use them safely.</p>
    <h2>What we do</h2><p>We write original, plain-English descriptions of AI tools and short tutorials. We link to each tool's official website so you can check current plans and terms yourself.</p>
    <h2>What we do not do</h2><p>We do not sell accounts, invent reviews or run payments. Tool details can change, so please confirm on the official site before you sign up.</p>`),
  "/contact": () => {
    setMeta("Contact", "Contact AI Tools Pakistan with questions, corrections or suggestions.");
    app.innerHTML = pageHead("Contact Us", "Questions, corrections or tool suggestions are welcome.") + `<section class="section"><div class="wrap">
      <form class="contact" id="contactForm">
        <label>Your name<input name="name" required></label>
        <label>Your email<input name="email" type="email" required></label>
        <label>Message<textarea name="msg" rows="5" required></textarea></label>
        <button class="btn btn-primary" type="submit">Send via email app</button>
        <small class="meta">This opens your email app with the message ready to send to ${CONFIG.contactEmail}. No data is stored on this website.</small>
      </form></div></section>`;
    $("#contactForm").addEventListener("submit", e => {
      e.preventDefault(); const f = new FormData(e.target);
      location.href = `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent("Message from " + f.get("name"))}&body=${encodeURIComponent(f.get("msg") + "\n\nReply to: " + f.get("email"))}`;
    });
  },
  "/privacy": () => textPage("Privacy Policy", "How information is handled on this site.", `
    <p>This website does not require an account and does not use a database. We do not knowingly collect personal data through the site itself.</p>
    <h2>Newsletter</h2><p>If a newsletter service is connected, the email you enter is sent to that service only to deliver our updates. You can unsubscribe at any time.</p>
    <h2>Third-party services</h2><p>This site loads fonts from Google Fonts and links to external websites. Those services have their own privacy policies.</p>
    <div class="note">Template notice: have this policy reviewed against the services you actually connect before launch.</div>`),
  "/disclaimer": () => textPage("Disclaimer", "Please read before relying on our content.", `
    <p>Content here is for general information only. AI tools, plans, prices, limits and availability change often, so always confirm details on the official website.</p>
    <p>We are not affiliated with, endorsed by or sponsored by the tools listed. Names and logos belong to their owners. AI output can be wrong; verify important information.</p>`),
  "/terms": () => textPage("Terms and Conditions", "Rules for using this website.", `
    <p>By using this website you agree to use it lawfully. Content is provided as is, without warranties. We are not responsible for third-party websites we link to.</p>
    <p>You may not copy our articles in bulk without permission. We may update these terms at any time.</p>
    <div class="note">Template notice: have these terms reviewed before launch.</div>`)
};

function presetPage(cat, title, text) {
  setMeta(title, text);
  app.innerHTML = pageHead(title, text) + `<section class="section"><div class="wrap">${toolBrowser({ preset: cat })}</div></section>`;
  wireBrowser({ preset: cat });
}
function textPage(title, sub, html) {
  setMeta(title, sub);
  app.innerHTML = pageHead(title, sub) + `<div class="wrap detail" style="grid-template-columns:1fr"><div class="prose">${html}</div></div>`;
}

function toolPage(id) {
  const t = TOOLS.find(x => x.id === id);
  if (!t) return notFound();
  setMeta(t.name, `${t.name} by ${t.maker}: ${t.desc}`);
  const related = TOOLS.filter(x => x.id !== t.id && x.cats.some(c => t.cats.includes(c))).slice(0, 3);
  app.innerHTML = `<section class="page-head"><div class="wrap"><div class="crumbs"><a href="#/tools">AI Tools</a> / ${t.name}</div><h1>${t.name}</h1><p>${t.desc}</p></div></section>
    <div class="wrap detail"><div class="prose">
      <h2>Free or paid?</h2><p>${t.plans}</p><div class="note">${t.note} Status last checked: ${t.checked}. Please confirm on the official website.</div>
      <h2>Categories</h2><div class="tags">${t.cats.map(c => `<a class="tag" style="text-decoration:none" href="#/tools?cat=${c}">${catName(c)}</a>`).join("")}</div>
      <h2>Share</h2>${shareBar(t.name + " on " + CONFIG.siteName)}
      ${related.length ? `<h2>Similar tools</h2><div class="grid">${related.map(toolCard).join("")}</div>` : ""}
    </div><aside class="side card"><div class="logo" ${grad(t.h)} aria-hidden="true">${t.name[0]}</div><h3>${t.name}</h3><span class="meta">By ${t.maker}</span>
      <a class="btn btn-primary" href="${t.url}" target="_blank" rel="noopener noreferrer">Visit Tool</a><a class="btn btn-line" href="#/tools">Back to all tools</a></aside></div>`;
}

function articlePage(id) {
  const a = ARTICLES.find(x => x.id === id);
  if (!a) return notFound();
  setMeta(a.title, a.desc);
  const body = a.body.map(([k, v]) => k === "p" ? `<p>${v}</p>` : k === "h" ? `<h2>${v}</h2>` : `<${k}>${v.map(i => `<li>${i}</li>`).join("")}</${k}>`).join("");
  app.innerHTML = `<section class="page-head"><div class="wrap"><div class="crumbs"><a href="#/tutorials">Tutorials</a> / ${a.type === "tutorial" ? "Tutorial" : "Article"}</div><h1>${a.title}</h1><p>${fmtDate(a.date)} · ${a.read} read</p></div></section>
    <div class="wrap detail"><article class="prose">${body}<div class="note">Written for general guidance. Tools and plans change, so check official sites.</div><h2>Share this article</h2>${shareBar(a.title)}</article>
    <aside class="side"><h3>More to read</h3>${ARTICLES.filter(x => x.id !== a.id).slice(0, 3).map(articleCard).join("")}</aside></div>`;
}

function notFound() {
  setMeta("Page not found", "This page could not be found.");
  app.innerHTML = pageHead("Page not found", "The page you opened does not exist.") + `<div class="wrap section"><a class="btn btn-primary" href="#/">Go to Home</a></div>`;
}

/* ---------- 6. ROUTER ---------- */
function router() {
  const [path, query] = (location.hash.slice(1) || "/").split("?");
  const qs = new URLSearchParams(query || "");
  const [, seg, arg] = path.split("/");
  if (seg === "tool") toolPage(arg);
  else if (seg === "article") articlePage(arg);
  else (pages[path.replace(/\/$/, "") || "/"] || notFound)(qs);
  $$("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === (path || "/")));
  closeMenu(); wireCommon(); window.scrollTo(0, 0);
}

/* ---------- 7. SHARED BEHAVIOUR ---------- */
function closeMenu() { $("#nav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); }
$("#menuBtn").addEventListener("click", e => {
  const open = $("#nav").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", open);
});

function wireCommon() {
  const copy = $("[data-copy]");
  if (copy) copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(pageUrl()); copy.textContent = "Copied!"; } catch { copy.textContent = "Copy failed"; }
  });
  const form = $("#newsForm");
  if (form) form.addEventListener("submit", async e => {
    e.preventDefault();
    const email = $("#nemail").value.trim(), out = $("#newsStatus");
    if (!/^\S+@\S+\.\S+$/.test(email)) { out.textContent = "Enter a valid email address, like name@example.com."; return; }
    if (!CONFIG.newsletterEndpoint) { out.textContent = "The newsletter isn't connected to a service yet, so nothing was sent."; return; }
    try {
      const r = await fetch(CONFIG.newsletterEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new URLSearchParams({ email }) });
      out.textContent = r.ok ? "Thanks! You are subscribed." : "Something went wrong. Please try again later.";
      if (r.ok) form.reset();
    } catch { out.textContent = "Network error. Please try again."; }
  });
}

$("#year").textContent = new Date().getFullYear();
window.addEventListener("hashchange", router);
router();
