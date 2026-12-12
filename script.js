/* ==========================================================================
   Ashish Pipaliya - Portfolio
   All page content lives in the `data` object below. Edit it, and the page updates.
   ========================================================================== */

const data = {
    roles: [
        "Business Development",
        "Client & Order Management",
        "Lead Generation & Sales",
        "Marketing & Social Media",
        "Data Analytics & Automation"
    ],

    whatIDo: [
        { icon: "🤝", title: "Business Development", text: "Lead generation, client follow-ups and turning enquiries into confirmed orders." },
        { icon: "📦", title: "Client & Order Handling", text: "From taking the order to planning production with the General Manager and Manufacturing Head." },
        { icon: "👥", title: "Team & Projects", text: "Coordinating teams, running meetings, managing projects and training new employees." },
        { icon: "📣", title: "Marketing & Social Media", text: "Managing company social media and marketing with the media team to attract leads." },
        { icon: "📊", title: "Data & Reporting", text: "Power BI dashboards, MIS reports and sales analysis for faster decisions." },
        { icon: "⚙️", title: "Automation", text: "Auto-replies, task automation and scripted reports that cut manual work by 40%." }
    ],

    // Only numbers that appear on the resume. "count" is animated on scroll.
    stats: [
        { value: "exp", label: "Years of experience" },
        { value: "3", label: "Companies worked with" },
        { value: "40%", label: "Manual workload reduced" },
        { value: "30%", label: "Faster decision-making" }
    ],

    companies: [
        {
            name: "Hare Krishna Exports Pvt. Ltd.",
            link: "https://www.hk.co/",
            logo: "https://play-lh.googleusercontent.com/asd-BDb9GoFwRAZipl5Nyss9w5P0SI9gt1IBWglNXA4UdFi-TDfms8npqrXuBxYKFPTS",
            role: "Data Analyst (Business Development, Client Handling & Marketing)",
            location: "Surat, Gujarat",
            start: "Sep 2024",
            end: "Present",
            type: "Full-Time",
            about: "<strong>Harekrishna Exports Pvt. Ltd. (HK)</strong> is a Surat-based, family-run jewellery &amp; diamond manufacturing and exporting company. Producing over 500,000 carats annually and serving 80+ countries, HK is known for its vertically integrated, fair-pricing model and solar-powered facilities.",
            bullets: [
                "Handle clients directly: generate leads, take orders and follow up, then work with the General Manager and Manufacturing Unit Head to plan and deliver each order.",
                "Prepare manufacturing plans against orders received through lead generation, ensuring timely and accurate fulfilment.",
                "Manage projects and coordinate with other teams; conduct team meetings to align on targets, priorities and progress.",
                "Train and onboard new employees on processes, reporting tools and daily workflows.",
                "Manage the organisation's social media and run marketing activity with the media team to build brand presence and generate leads.",
                "Built automation such as auto-replies and task automation, and automated reports with Excel macros and Python, <strong>cutting manual workload by 40%</strong>.",
                "Built real-time Power BI dashboards tracking sales, production and inventory; used sales analysis to find revenue opportunities.",
                "Maintain organised business records, MIS reports and documentation for accurate, easily accessible reporting."
            ]
        },
        {
            name: "K. Girdharlal International Pvt. Ltd.",
            link: "https://www.kgirdharlal.com/",
            logo: "https://res.cloudinary.com/kgdiamonds/image/upload/v1625656015/logo/37_footer.png",
            role: "Data Analyst – Pricing & Market Research",
            location: "Surat, Gujarat",
            start: "Jan 2024",
            end: "Aug 2024",
            type: "Full-Time",
            about: "<strong>K. Girdharlal International Pvt. Ltd.</strong> is a fourth-generation, India-based diamond manufacturer, globally active, with strong roots in ethical practices and sustainability.",
            bullets: [
                "Developed a diamond price prediction model to improve pricing strategy and maximise profit.",
                "Researched markets and competitors through automated data collection (Python), turning findings into actionable sales insights.",
                "Designed and published market-trend and sales-performance dashboards used for planning and decision-making.",
                "<strong>Reduced decision-making time by 30%</strong> through process automation and custom analytical tools."
            ]
        },
        {
            name: "AIGGPA",
            link: "https://aiggpa.mp.gov.in/",
            logo: "https://static.mygov.in/saas/s3fs-saas/mp/mygov_16501129081531683.jpg",
            role: "Research & Data Intern",
            location: "Bhopal, Madhya Pradesh",
            start: "Jul 2023",
            end: "Aug 2023",
            type: "Internship",
            about: "<strong>Atal Bihari Vajpayee Institute of Good Governance and Policy Analysis (AIGGPA)</strong> is a government-run think tank and training institute in Madhya Pradesh that drives evidence-based policymaking through data analytics and evaluation.",
            bullets: [
                "Analysed public-sentiment data on political parties and built data pipelines for large datasets.",
                "Presented findings to government officials to support policy recommendations."
            ]
        }
    ],

    skills: [
        {
            category: "business", label: "Business & Leadership",
            items: [
                { name: "Business Development", emoji: "🚀" },
                { name: "Lead Generation", emoji: "🎯" },
                { name: "Client Handling", emoji: "🤝" },
                { name: "Order Management", emoji: "📦" },
                { name: "Team Management", emoji: "👥" },
                { name: "Team Leadership", emoji: "🧭" },
                { name: "Employee Training", emoji: "🎓" },
                { name: "Project Management", emoji: "🗂️" },
                { name: "Social Media Marketing", emoji: "📣" },
                { name: "Communication", emoji: "💬" },
                { name: "Market Research", emoji: "🔍" },
                { name: "File & Records Management", emoji: "🗄️" }
            ]
        },
        {
            category: "tools", label: "Tools & Analytics",
            items: [
                { name: "Power BI", icon: "https://img.icons8.com/?size=100&id=QMTbsd0FVhHS&format=png&color=1A1A1A" },
                { name: "Advanced Excel / MS Office", icon: "https://img.icons8.com/?size=100&id=117062&format=png&color=1A1A1A" },
                { name: "Power Automate", icon: "ProjectImgs/PowerAutomate.png" },
                { name: "Google Analytics", icon: "https://img.icons8.com/?size=128&id=ZSt7LSFvNpZG&format=png" },
                { name: "MIS Reporting", emoji: "📋" }
            ]
        },
        {
            category: "programming", label: "Programming & ML",
            items: [
                { name: "Python", icon: "https://img.icons8.com/ios-filled/48/000000/python.png" },
                { name: "SQL", icon: "https://img.icons8.com/ios-filled/48/000000/sql.png" },
                { name: "Web Scraping", emoji: "🕸️" },
                { name: "Data Pre-Processing", emoji: "🧹" },
                { name: "Predictive Modelling", emoji: "🔮" }
            ]
        }
    ],

    projectFilters: [
        { key: "all", label: "All" },
        { key: "automation", label: "Automation" },
        { key: "data", label: "Data Analysis" },
        { key: "mobile", label: "Mobile" }
    ],

    projects: [
        {
            title: "Business Automation (Auto-Reply & Tasks)",
            year: "2024–Present",
            category: "automation",
            image: "ProjectImgs/PowerAutomate.png",
            images: ["ProjectImgs/PowerAutomate.png"],
            purpose: "Reduce repetitive client communication and routine task work in daily business operations.",
            technologies: "Power Automate, Excel Macros, Python",
            description: "Auto-replies and task automations that handle repetitive follow-ups and routine work, freeing time for client handling and sales. Together with automated reporting, this cut manual workload by <b>40%</b>."
        },
        {
            title: "Power BI Dashboards",
            year: "2023–2024",
            category: "data",
            image: "ProjectImgs/POWERBI/Sales Level Dashboard.jpg",
            images: [
                "ProjectImgs/POWERBI/Display Antique Diamond1.jpg",
                "ProjectImgs/POWERBI/Display Antique Diamond2.jpg",
                "ProjectImgs/POWERBI/Sales Level Dashboard.jpg",
                "ProjectImgs/POWERBI/Inventory and PnL.jpg",
                "ProjectImgs/POWERBI/Company sales.png",
                "ProjectImgs/POWERBI/Inventory vs sale.png",
                "ProjectImgs/POWERBI/Monthly performance.png",
                "ProjectImgs/AvgBackAndAmountPerc.png",
                "ProjectImgs/Inv_Sale_Trend.png",
                "ProjectImgs/POWERBI/Production_Imp_Exp.png",
                "ProjectImgs/POWERBI/Criticle_criteria_1.png",
                "ProjectImgs/POWERBI/Criticle_criteria_2.png"
            ],
            purpose: "Inventory management, sales tracking, production control and monthly performance evaluation.",
            technologies: "Power BI, SQL, Python",
            description: "A Business Intelligence suite giving a clear view of <b>sales, inventory, pricing, market trends, company performance and target achievement</b>. Real-time analytics and trend monitoring support production planning, operational efficiency and profitability."
        },
        {
            title: "Diamond Price Prediction",
            year: "2024",
            category: "data",
            image: "ProjectImgs/Diamond-price-prediction.jpg",
            images: ["ProjectImgs/Diamond-price-prediction.jpg"],
            purpose: "Predict diamond prices from current market price and demand to support pricing and sales decisions.",
            technologies: "Python, Flask, Machine Learning (Decision Tree), HTML, CSS, JS",
            description: "An algorithm that predicts diamond prices by analysing past and market data, saving time on repetitive analysis across 37,000 diamond criteria."
        },
        {
            title: "Scraping & Automation",
            year: "2024",
            category: "automation",
            image: "ProjectImgs/webscraper-logo-header.png",
            images: ["ProjectImgs/webscraper-logo-header.png"],
            purpose: "Automate data collection and formatting for faster decision-making.",
            technologies: "Python (Selenium, BeautifulSoup), Excel, PyAutoGUI, Macros",
            description: "Scrapes data from multiple websites, formats it in Excel and performs automated analysis to deliver concise, decision-ready reports."
        },
        {
            title: "Web Browser Extensions",
            year: "2024",
            category: "automation",
            image: "ProjectImgs/browser-extensions.png",
            images: ["ProjectImgs/browser-extensions.png"],
            purpose: "Reduce manual searching by highlighting key data on websites.",
            technologies: "Java, JavaScript",
            description: "Browser extensions that automatically highlight important details during website research, saving time."
        },
        {
            title: "Twitter Sentiment Analysis",
            year: "2023",
            category: "data",
            image: "ProjectImgs/Twitter-Sentiment-Analysis-1.png",
            images: ["ProjectImgs/Twitter-Sentiment-Analysis-1.png"],
            purpose: "Analyse public sentiment towards the state government and opposition parties.",
            technologies: "Python (Selenium), NLP, Excel",
            description: "Insights into public opinion on government policies and schemes using sentiment analysis, presented in Excel dashboards."
        },
        {
            title: "Uber Ride Predictive Modelling",
            year: "2023",
            category: "data",
            image: "ProjectImgs/Uber-Thumbnail.jpg",
            images: ["ProjectImgs/Uber-Thumbnail.jpg"],
            purpose: "Research Uber ride cancellation prediction and fare estimation.",
            technologies: "Python, Power BI, Java",
            description: "Exploratory data analysis plus machine learning (linear and logistic regression, gradient boosting, decision trees) to build predictive models. Presented at IACIDS '23."
        },
        {
            title: "Complaint Cube",
            year: "2022",
            category: "mobile",
            image: "ProjectImgs/Logo.jpg",
            images: [
                "ProjectImgs/COMP-CUBE/user-app/Screenshot 2025-05-31 135055.png",
                "ProjectImgs/COMP-CUBE/user-app/Screenshot 2025-05-31 135122.png",
                "ProjectImgs/COMP-CUBE/user-app/Screenshot 2025-05-31 135154.png",
                "ProjectImgs/COMP-CUBE/user-app/Screenshot 2025-05-31 135305.png",
                "ProjectImgs/COMP-CUBE/user-app/Screenshot 2025-05-31 135330.png",
                "ProjectImgs/COMP-CUBE/user-app/Screenshot 2025-05-31 135345.png",
                "ProjectImgs/COMP-CUBE/user-app/Screenshot 2025-05-31 135443.png",
                "ProjectImgs/COMP-CUBE/user-app/Screenshot 2025-05-31 135451.png",
                "ProjectImgs/COMP-CUBE/user-app/Screenshot 2025-05-31 135353.png",
                "ProjectImgs/COMP-CUBE/user-app/Screenshot 2025-05-31 135511.png"
            ],
            projectLink: "https://github.com/ap-707/Complaint-Cube.git",
            purpose: "Mobile app to address local community issues.",
            technologies: "React Native, PHP, MySQL, Java",
            description: "A React Native app that lets users report community problems efficiently, with PHP and MySQL for data management."
        }
    ],

    education: [
        { degree: "M.Sc. Data Science", school: "Christ (Deemed to be University), Pune, Maharashtra", years: "2022 – 2024" },
        { degree: "Bachelor of Computer Applications", school: "S.D. Jain International College, Surat, Gujarat", years: "2019 – 2022" }
    ],

    Certificates: [
        { name: "Python Fundamentals", platform: "Great Learning", platform_icon: "ProjectImgs/Greatlearning.jpg", link: "https://d9jmtjs5r4cgq.cloudfront.net/ComplementaryCourseCertificate/849842/original/Ashish_Sureshbhai_Pipaliya20220308-18489-1c1sflr.jpg" },
        { name: "Introduction to Data Science", platform: "Infosys Springboard", platform_icon: "https://is2-ssl.mzstatic.com/image/thumb/Purple115/v4/54/17/94/54179444-aa7e-65b9-49f1-6517463659fe/source/512x512bb.jpg", pnglink: "11aPgN8H9W5nqKOeQjWFWroZCVEO9pBWO" },
        { name: "Probability and Statistics using Python", platform: "Infosys Springboard", platform_icon: "https://is2-ssl.mzstatic.com/image/thumb/Purple115/v4/54/17/94/54179444-aa7e-65b9-49f1-6517463659fe/source/512x512bb.jpg", pnglink: "11cdfiURLISD8vQ9bc1dUZ_FCItDX9wos" },
        { name: "Python For Data Science", platform: "Cognitive Class", platform_icon: "ProjectImgs/Cognitive classes.jpg", iframe: "https://courses.cognitiveclass.ai/certificates/993c983d36654b1086b2cbd9e2105d40" },
        { name: "Data Visualization With Power BI", platform: "Great Learning", platform_icon: "ProjectImgs/Greatlearning.jpg", link: "https://d9jmtjs5r4cgq.cloudfront.net/ComplementaryCourseCertificate/3393123/original/Ashish_Sureshbhai_Pipaliya20230924-73-1y628h9.jpg" }
    ]
};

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
$("#experience_duration").textContent = formatDuration(totalMonths);
$$(".exp-years-text").forEach(el => (el.textContent = `${expYears}+ years`));
$("#year").textContent = new Date().getFullYear();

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

$(".certificate-grid").innerHTML = data.Certificates.map((c, i) => `
    <button class="certificate-card" data-index="${i}">
        <span><span class="name block">${c.name}</span><span class="plat">${c.platform}</span></span>
        <img src="${asset(c.platform_icon)}" alt="${c.platform}" loading="lazy">
    </button>`).join("");

$$(".certificate-card").forEach(btn => btn.addEventListener("click", () => openCertificate(data.Certificates[btn.dataset.index])));

function openCertificate(c) {
    let html;
    if (c.link) html = `<img src="${c.link}" alt="${c.name} certificate" draggable="false" class="w-full rounded-md">`;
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


/* ==========================================================================
   Colour theme picker (the chosen theme is remembered; ?theme=ocean also works)
   ========================================================================== */
const THEMES = {
    indigo: { label: "Royal Indigo & Fuchsia", bar: "#1e1b4b" },
    emerald: { label: "Growth Emerald & Gold", bar: "#0b3d33" },
    ocean: { label: "Corporate Ocean Blue & Orange", bar: "#10244d" },
    sunset: { label: "Sunset Orange & Rose", bar: "#3b1a0c" }
};
const themeLabel = $("#themeName");
let themeLabelTimer;
function applyTheme(key, announce) {
    if (!THEMES[key]) key = "indigo";
    document.documentElement.setAttribute("data-theme", key);
    localStorage.setItem("theme", key);
    $$(".theme-dot").forEach(b => b.classList.toggle("active", b.dataset.themeBtn === key));
    $('meta[name="theme-color"]').setAttribute("content", THEMES[key].bar);
    if (announce) {
        themeLabel.textContent = THEMES[key].label;
        themeLabel.classList.add("show");
        clearTimeout(themeLabelTimer);
        themeLabelTimer = setTimeout(() => themeLabel.classList.remove("show"), 1800);
    }
}
$$(".theme-dot").forEach(b => b.addEventListener("click", () => applyTheme(b.dataset.themeBtn, true)));
applyTheme(document.documentElement.getAttribute("data-theme"), false);
