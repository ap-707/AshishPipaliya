/* ==========================================================================
   Ashish Pipaliya - Portfolio
   ALL content (text, links, projects, certificates, contact details) lives in data.json.
   Edit data.json - you normally never need to touch this file.
   ========================================================================== */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

fetch("data.json", { cache: "no-cache" })
    .then(res => {
        if (!res.ok) throw new Error(`data.json not found (HTTP ${res.status})`);
        return res.json();
    })
    .then(init)
    .catch(err => {
        console.error(err);
        const box = document.createElement("div");
        box.style.cssText = "position:fixed;inset:auto 1rem 1rem 1rem;z-index:100;background:#fee2e2;color:#7f1d1d;border:1px solid #fca5a5;padding:1rem;border-radius:.75rem;font:14px/1.5 Inter,sans-serif;max-width:40rem;margin:auto";
        box.innerHTML = "<b>Could not load data.json.</b> If you opened index.html by double-clicking it, the browser blocks this. " +
            "Run a local server (<code>python -m http.server</code> in this folder) or view the site on GitHub Pages. <br><small>" + err.message + "</small>";
        document.body.appendChild(box);
    });

function init(data) {
/* ==========================================================================
   Helpers
   ========================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const asset = path => /^https?:/i.test(path) ? path : encodeURI(path); // local files may contain spaces

const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
function parseMonthYear(str) {
    const [m, y] = str.trim().split(/\s+/);
    return { month: MONTHS[m.slice(0, 3).toLowerCase()], year: parseInt(y, 10) };
}

/** Total months worked across all companies, counting both start and end months. */
function totalExperienceMonths(companies) {
    const now = new Date();
    return companies.reduce((sum, c) => {
        const s = parseMonthYear(c.start);
        const e = c.end.toLowerCase() === "present" ? { month: now.getMonth(), year: now.getFullYear() } : parseMonthYear(c.end);
        return sum + Math.max(0, (e.year - s.year) * 12 + (e.month - s.month) + 1);
    }, 0);
}

function formatDuration(totalMonths) {
    const y = Math.floor(totalMonths / 12), m = totalMonths % 12;
    const parts = [];
    if (y) parts.push(`${y} year${y > 1 ? "s" : ""}`);
    if (m) parts.push(`${m} month${m > 1 ? "s" : ""}`);
    return parts.join(" and ");
}

/* ==========================================================================
   Experience duration (About text, hero and stats)
   ========================================================================== */
const totalMonths = totalExperienceMonths(data.companies);
const expYears = Math.floor(totalMonths / 12);
$$(".exp-years-text").forEach(el => (el.textContent = `${expYears}+ years`));
$("#year").textContent = new Date().getFullYear();

/* ==========================================================================
   Site details from data.json: name, contact, links, about text, photo ...
   - data-bind="site.email"        -> sets the element's text
   - data-html="site.heroText"     -> sets the element's HTML ({years} and {experience} are filled in)
   - data-href="mailto:{site.email}" / data-src="site.photo" -> sets the link / image address
   ========================================================================== */
const duration = formatDuration(totalMonths);
const getPath = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
const fillTemplate = s => String(s).replace(/\{([^}]+)\}/g, (_, key) => {
    if (key === "years") return `${expYears}+ years`;
    if (key === "experience") return duration;
    const v = getPath(data, key);
    return v == null ? "" : v;
});
$$("[data-bind]").forEach(el => { const v = getPath(data, el.dataset.bind); if (v != null && v !== "") el.textContent = v; });
$$("[data-html]").forEach(el => { const v = getPath(data, el.dataset.html); if (v != null) el.innerHTML = fillTemplate(v); });
$$("[data-href]").forEach(el => el.setAttribute("href", fillTemplate(el.dataset.href)));
// A resume stored elsewhere (e.g. Google Drive) opens in a new tab; a resume file in this folder downloads directly
if (/^https?:/i.test(data.site.resume || "")) {
    $$('[data-href="{site.resume}"]').forEach(el => { el.removeAttribute("download"); el.target = "_blank"; el.rel = "noopener"; });
}
$$("[data-src]").forEach(el => { const v = getPath(data, el.dataset.src); if (v) el.setAttribute("src", asset(v)); });
$$(".ps-chip-ico").forEach(el => { if (!el.textContent.trim()) el.style.display = "none"; });
document.title = data.site.pageTitle;
$('meta[name="description"]').setAttribute("content", data.site.description);
$("#aboutText").innerHTML = data.about.paragraphs.map(p => `<p>${fillTemplate(p)}</p>`).join("");
$("#aboutHeading").textContent = data.about.heading;
$("#publicationTitle").textContent = `"${data.publication.title}"`;
$("#publicationVenue").textContent = data.publication.venue;
$("#copyYears").textContent = data.site.copyrightFrom;

/* ==========================================================================
   Navigation
   ========================================================================== */
const navItems = [
    ["home", "Home"], ["about", "About"], ["experience", "Experience"], ["skills", "Skills"],
    ["projects", "Projects"], ["education", "Education"], ["contact", "Contact"]
];
$("#desktopLinks").innerHTML = navItems.map(([id, label]) => `<a href="#${id}" class="nav-link" data-nav="${id}">${label}</a>`).join("");
$("#mobileLinks").innerHTML = navItems.map(([id, label]) => `<a href="#${id}" class="mobile-link" data-nav="${id}">${label}</a>`).join("");

const navbar = $("#navbar");
const toTop = $("#toTop");
function onScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    toTop.classList.toggle("show", window.scrollY > 600);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const menuBtn = $("#menuBtn"), mobileMenu = $("#mobileMenu");
function setMenu(open) {
    mobileMenu.classList.toggle("hidden", !open);
    menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn.addEventListener("click", () => setMenu(mobileMenu.classList.contains("hidden")));
$$("#mobileLinks a").forEach(a => a.addEventListener("click", () => setMenu(false)));
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Highlight current section in the nav
const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            $$("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === entry.target.id));
        }
    });
}, { rootMargin: "-45% 0px -50% 0px" });
navItems.forEach(([id]) => { const el = document.getElementById(id); if (el) navObserver.observe(el); });

/* ==========================================================================
   Hero: rotating role text
   ========================================================================== */
(function typeRoles() {
    const el = $("#roleText");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = data.roles[0]; return; }
    let r = 0, c = 0, deleting = false;
    function tick() {
        const word = data.roles[r];
        c += deleting ? -1 : 1;
        el.textContent = word.slice(0, c);
        let delay = deleting ? 35 : 75;
        if (!deleting && c === word.length) { deleting = true; delay = 1600; }
        else if (deleting && c === 0) { deleting = false; r = (r + 1) % data.roles.length; delay = 350; }
        setTimeout(tick, delay);
    }
    tick();
})();

/* ==========================================================================
   Stats
   ========================================================================== */
$("#statsGrid").innerHTML = data.stats.map(s => {
    const raw = s.value === "exp" ? `${expYears}+` : s.value;
    const num = parseInt(raw, 10);
    const suffix = raw.replace(String(num), "");
    return `<div class="stat"><b data-count="${num}" data-suffix="${suffix}">${raw}</b><span>${s.label}</span></div>`;
}).join("");

function animateCounters() {
    $$("[data-count]").forEach(el => {
        const target = +el.dataset.count, suffix = el.dataset.suffix, start = performance.now();
        (function step(now) {
            const p = Math.min((now - start) / 1200, 1);
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
            if (p < 1) requestAnimationFrame(step);
        })(start);
    });
}

/* ==========================================================================
   About: what I do
   ========================================================================== */
$("#whatIDo").innerHTML = data.whatIDo.map(d => `
    <div class="do-card reveal">
        <div class="ico">${d.icon}</div>
        <h4>${d.title}</h4>
        <p>${d.text}</p>
    </div>`).join("");

/* ==========================================================================
   Experience timeline
   ========================================================================== */
$("#timeline").innerHTML = data.companies.map((c, i) => `
    <div class="tl-item reveal ${i === 0 ? "open" : ""}">
        <div class="tl-card">
            <button class="tl-head" aria-expanded="${i === 0}" aria-controls="tl-body-${i}">
                <img class="tl-logo" src="${c.logo}" alt="${c.name} logo" loading="lazy" onerror="this.style.visibility='hidden'">
                <span>
                    <span class="block font-bold text-slate-900 text-base sm:text-lg">${c.role}</span>
                    <span class="block text-sm text-slate-600 font-medium">${c.name} · ${c.location}</span>
                    <span class="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500">
                        <span>${c.start} – ${c.end}</span><span class="tl-badge">${c.type}</span>
                    </span>
                </span>
                <svg class="tl-chevron w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div class="tl-body" id="tl-body-${i}">
                <div>
                    <div class="tl-inner">
                        <p class="tl-about">${c.about} <a href="${c.link}" target="_blank" rel="noopener" class="text-indigo-600 font-medium hover:underline">Visit website ↗</a></p>
                        <ul>${c.bullets.map(b => `<li>${b}</li>`).join("")}</ul>
                    </div>
                </div>
            </div>
        </div>
    </div>`).join("");

$$(".tl-head").forEach(btn => btn.addEventListener("click", () => {
    const item = btn.closest(".tl-item");
    const open = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
}));

/* ==========================================================================
   Skills
   ========================================================================== */
$("#skillFilters").innerHTML =
    `<button class="filter-btn active" data-filter="all">All</button>` +
    data.skills.map(s => `<button class="filter-btn" data-filter="${s.category}">${s.label}</button>`).join("");

$(".skill-grid").innerHTML = data.skills.map(group => group.items.map(item => `
    <div class="skill-card" data-category="${group.category}">
        ${item.icon
            ? `<img src="${asset(item.icon)}" alt="" class="skill-icon" loading="lazy">`
            : `<span class="skill-emoji" aria-hidden="true">${item.emoji}</span>`}
        <p>${item.name}</p>
    </div>`).join("")).join("");

$$("#skillFilters .filter-btn").forEach(btn => btn.addEventListener("click", () => {
    $$("#skillFilters .filter-btn").forEach(b => b.classList.toggle("active", b === btn));
    const f = btn.dataset.filter;
    $$(".skill-card").forEach(card => {
        const show = f === "all" || card.dataset.category === f;
        card.style.display = show ? "flex" : "none";
        if (show) { card.style.animation = "none"; void card.offsetWidth; card.style.animation = ""; }
    });
}));

/* ==========================================================================
   Projects
   ========================================================================== */
const catLabel = Object.fromEntries(data.projectFilters.map(f => [f.key, f.label]));

$("#projectFilters").innerHTML = data.projectFilters.map((f, i) =>
    `<button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${f.key}">${f.label}</button>`).join("");

$(".project-grid").innerHTML = data.projects.map((p, i) => `
    <button class="project-card" data-category="${p.category}" data-index="${i}" aria-label="Open ${p.title}">
        <div class="project-thumb frame" style="--bg:url('${asset(p.image)}')"><img src="${asset(p.image)}" alt="${p.title}" loading="lazy"></div>
        <div class="project-body">
            <div class="flex items-center justify-between gap-2">
                <span class="chip">${catLabel[p.category]}</span><span class="text-xs text-slate-400">${p.year}</span>
            </div>
            <h3>${p.title}</h3>
            <p>${p.purpose}</p>
        </div>
    </button>`).join("");

$$("#projectFilters .filter-btn").forEach(btn => btn.addEventListener("click", () => {
    $$("#projectFilters .filter-btn").forEach(b => b.classList.toggle("active", b === btn));
    const f = btn.dataset.filter;
    $$(".project-card").forEach(card => {
        const show = f === "all" || card.dataset.category === f;
        card.style.display = show ? "flex" : "none";
        if (show) { card.style.animation = "none"; void card.offsetWidth; card.style.animation = ""; }
    });
}));

$$(".project-card").forEach(card => card.addEventListener("click", () => openProject(data.projects[card.dataset.index])));

function openProject(p) {
    const links = [
        p.projectLink ? `<a href="${p.projectLink}" target="_blank" rel="noopener" class="inline-block bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2 rounded-full transition">View Code ↗</a>` : "",
    ].join("");

    $("#projectModalContent").innerHTML = `
        <div class="pt-8 md:pt-0">
            <div class="viewer">
                <div class="frame zoomable" id="viewerFrame" title="Click to enlarge"><img id="viewerImg" alt="${p.title} screenshot">
                    <span class="zoom-hint">🔍 Click image to enlarge</span>
                    ${p.images.length > 1 ? `
                    <button class="viewer-btn prev" aria-label="Previous image">‹</button>
                    <button class="viewer-btn next" aria-label="Next image">›</button>
                    <span class="viewer-count" id="viewerCount"></span>` : ""}
                </div>
                ${p.images.length > 1 ? `
                <div class="thumbs">
                    ${p.images.map((src, n) => `<button class="thumb frame" data-n="${n}" style="--bg:url('${asset(src)}')" aria-label="Image ${n + 1}"><img src="${asset(src)}" alt="" loading="lazy"></button>`).join("")}
                </div>` : ""}
            </div>
            <div class="grid md:grid-cols-5 gap-x-8 gap-y-4 mt-6">
                <div class="md:col-span-2">
                    <span class="chip">${catLabel[p.category]}</span>
                    <h3 class="font-poppins font-bold text-2xl text-slate-900 mt-2">${p.title} <span class="text-slate-400 text-lg font-medium">(${p.year})</span></h3>
                    <h4 class="mt-4 text-xs font-bold uppercase tracking-wider text-indigo-600">Technologies</h4>
                    <div class="flex flex-wrap gap-2 mt-2">${p.technologies.split(",").map(t => `<span class="chip chip-tech">${t.trim()}</span>`).join("")}</div>
                    ${links ? `<div class="flex flex-wrap gap-3 mt-5">${links}</div>` : ""}
                </div>
                <div class="md:col-span-3">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-indigo-600">Purpose</h4>
                    <p class="text-slate-600 mt-1">${p.purpose}</p>
                    <h4 class="mt-4 text-xs font-bold uppercase tracking-wider text-indigo-600">Description</h4>
                    <p class="text-slate-600 mt-1 leading-relaxed">${p.description}</p>
                </div>
            </div>
        </div>`;
    openModal("projectModal");

    // Image viewer: one fixed 16:9 frame, arrows + thumbnails + keyboard
    let idx = 0;
    const frame = $("#viewerFrame"), img = $("#viewerImg"), count = $("#viewerCount");
    function show(n) {
        idx = (n + p.images.length) % p.images.length;
        const src = asset(p.images[idx]);
        img.src = src;
        frame.style.setProperty("--bg", `url('${src}')`);
        if (count) count.textContent = `${idx + 1} / ${p.images.length}`;
        $$(".thumb").forEach(t => t.classList.toggle("active", +t.dataset.n === idx));
        const active = $(".thumb.active");
        if (active) active.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    }
    show(0);
    const prev = $(".viewer-btn.prev"), next = $(".viewer-btn.next");
    if (prev) prev.addEventListener("click", () => show(idx - 1));
    if (next) next.addEventListener("click", () => show(idx + 1));
    $$(".thumb").forEach(t => t.addEventListener("click", () => show(+t.dataset.n)));
    // Click the main image to open it full-screen, where text can be read at full size
    frame.addEventListener("click", e => {
        if (e.target.closest(".viewer-btn")) return;
        $("#lightboxContent").innerHTML = `<img src="${asset(p.images[idx])}" alt="${p.title}" class="lightbox-img">`;
        const big = $(".lightbox-img");
        big.addEventListener("click", ev => { ev.stopPropagation(); big.classList.toggle("full"); });
        openModal("lightbox");
    });
    projectKeyHandler = e => {
        if (e.key === "ArrowLeft") show(idx - 1);
        if (e.key === "ArrowRight") show(idx + 1);
    };
    document.addEventListener("keydown", projectKeyHandler);
}
let projectKeyHandler = null;

/* ==========================================================================
   Education & certificates
   ========================================================================== */
$("#educationList").innerHTML = data.education.map(e => `
    <div class="card-plain">
        <p class="font-semibold text-slate-900">${e.degree}</p>
        <p class="text-sm text-slate-600">${e.school}</p>
        <p class="text-xs text-indigo-600 font-semibold mt-1">${e.years}</p>
    </div>`).join("");

// Certificates are always shown newest first, using "month" and "year" from data.json (order in the file doesn't matter)
const certTime = c => (parseInt(c.year, 10) || 0) * 12 + (MONTHS[String(c.month || "").slice(0, 3).toLowerCase()] ?? 0);
const certificates = [...data.certificates].sort((a, b) => certTime(b) - certTime(a));
const certDate = c => [c.month ? String(c.month).slice(0, 3) : "", c.year || ""].filter(Boolean).join(" ");

$(".certificate-grid").innerHTML = certificates.map((c, i) => `
    <button class="certificate-card" data-index="${i}">
        <span>
            <span class="name block">${c.name}</span>
            <span class="plat">${c.platform}${certDate(c) ? ` <span class="cert-dot">•</span> <span class="cert-date">${certDate(c)}</span>` : ""}</span>
        </span>
        <img src="${asset(c.platform_icon)}" alt="${c.platform}" loading="lazy">
    </button>`).join("");

$$(".certificate-card").forEach(btn => btn.addEventListener("click", () => openCertificate(certificates[btn.dataset.index])));

function openCertificate(c) {
    let html;
    if (c.link) html = `<img src="${asset(c.link)}" alt="${c.name} certificate" draggable="false" class="w-full rounded-md">`;
    else if (c.iframe) html = `<iframe src="${c.iframe}" title="${c.name} certificate" class="w-full rounded-md border-0" style="height:80vh"></iframe>`;
    else if (c.pnglink) html = `<img src="https://lh3.googleusercontent.com/d/${c.pnglink}" alt="${c.name} certificate" draggable="false" class="w-full rounded-md">`;
    else html = `<p class="text-center text-red-500 font-semibold py-10">Certificate not available</p>`;
    $("#modalContent").innerHTML = html;
    openModal("imageModal");
}

/* ==========================================================================
   Modals (click outside, close button or Escape)
   ========================================================================== */
function openModal(id) {
    const m = document.getElementById(id);
    m.classList.remove("hidden");
    m.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}
function closeModal(id) {
    const m = document.getElementById(id);
    m.classList.add("hidden");
    m.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (id === "imageModal") $("#modalContent").innerHTML = "";
    if (id === "lightbox") {
        $("#lightboxContent").innerHTML = "";
        // keep page scroll locked while the project popup is still open underneath
        if (!$("#projectModal").classList.contains("hidden")) document.body.style.overflow = "hidden";
    }
    if (id === "projectModal" && projectKeyHandler) {
        document.removeEventListener("keydown", projectKeyHandler);
        projectKeyHandler = null;
    }
}
$$("[data-close]").forEach(b => b.addEventListener("click", () => closeModal(b.dataset.close)));
$$(".modal").forEach(m => m.addEventListener("click", e => { if (e.target === m) closeModal(m.id); }));
document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        // Esc closes the top-most popup first (the enlarged image), then the project popup
        const lb = document.getElementById("lightbox");
        if (!lb.classList.contains("hidden")) closeModal("lightbox");
        else $$(".modal:not(.hidden)").forEach(m => closeModal(m.id));
    }
});

/* ==========================================================================
   Scroll reveal + counters
   ========================================================================== */
const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        if (entry.target.id === "statsGrid") animateCounters();
        obs.unobserve(entry.target);
    });
}, { threshold: 0.12 });
$$(".reveal").forEach(el => revealObserver.observe(el));
}
