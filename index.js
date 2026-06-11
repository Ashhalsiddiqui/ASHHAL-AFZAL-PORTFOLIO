// ===== Galaxy Canvas =====
const canvas = document.getElementById('galaxyCanvas');
const ctx = canvas.getContext('2d');
let scrollY = 0, time = 0;

function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);
window.addEventListener('scroll', () => { scrollY = window.pageYOffset; });

const stars = Array.from({ length: 80 }, () => ({
    x: Math.random() * 2000, y: Math.random() * 5000,
    size: Math.random() * 1.8 + .4,
    twinkleSpeed: Math.random() * .03 + .005,
    phase: Math.random() * Math.PI * 2
}));

const nebulae = Array.from({ length: 4 }, (_, i) => ({
    x: Math.random() * 2000, y: 300 + Math.random() * 3000,
    radius: 150 + Math.random() * 200,
    color: i % 2 === 0 ? '201,169,110' : '92,58,30',
    opacity: .03 + Math.random() * .02
}));

const waves = [
    { baseY: .25, amp: 45, freq: .003, speed: .012, color: 'rgba(201,169,110,0.06)' },
    { baseY: .40, amp: 55, freq: .002, speed: .008, color: 'rgba(92,58,30,0.04)' },
    { baseY: .55, amp: 40, freq: .004, speed: .015, color: 'rgba(139,105,20,0.05)' },
    { baseY: .70, amp: 50, freq: .0025, speed: .01, color: 'rgba(245,230,211,0.06)' },
    { baseY: .85, amp: 35, freq: .0035, speed: .013, color: 'rgba(201,169,110,0.04)' }
];

function drawGalaxy() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const so = scrollY * 0.3;

    nebulae.forEach(n => {
        const ny = n.y - so * 0.15;
        if (ny < -n.radius || ny > canvas.height + n.radius) return;
        const grad = ctx.createRadialGradient(n.x, ny, 0, n.x, ny, n.radius);
        grad.addColorStop(0, `rgba(${n.color},${n.opacity})`);
        grad.addColorStop(1, `rgba(${n.color},0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    });

    stars.forEach(s => {
        const sy = s.y - so * 0.08;
        const screenY = sy % (canvas.height + 100);
        const opacity = .3 + .7 * Math.abs(Math.sin(time * s.twinkleSpeed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x % canvas.width, screenY, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,169,110,${opacity * .6})`;
        ctx.fill();
    });

    waves.forEach(w => {
        ctx.beginPath();
        const wY = canvas.height * w.baseY;
        ctx.moveTo(0, canvas.height);
        for (let x = 0; x <= canvas.width; x += 3) {
            const y = wY
                + Math.sin(x * w.freq + time * w.speed + so * 0.002) * w.amp
                + Math.sin(x * w.freq * 0.6 + time * w.speed * 1.3) * w.amp * 0.4
                + Math.cos(x * w.freq * 0.3 + time * w.speed * 0.7 + so * 0.001) * w.amp * 0.2;
            ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.closePath();
        ctx.fillStyle = w.color;
        ctx.fill();
    });

    time += 1;
    requestAnimationFrame(drawGalaxy);
}
drawGalaxy();

// ===== Loader =====
window.addEventListener('load', () => {
    setTimeout(() => {
        const l = document.getElementById('loader');
        l.style.opacity = '0';
        setTimeout(() => l.style.display = 'none', 800);
    }, 900);
});

// ===== Name Letters =====
const heroName = document.getElementById('heroName');
const nameText = 'Ashhal Afzal';
const hoverFonts = ['Playfair Display', 'Abril Fatface', 'DM Serif Display', 'Lora', 'Merriweather', 'Bitter', 'EB Garamond', 'Libre Baskerville'];

heroName.innerHTML = nameText.split('').map(ch => {
    if (ch === ' ') return '<span class="name-space">&nbsp;</span>';
    return `<span class="name-letter">${ch}</span>`;
}).join('');

document.querySelectorAll('.name-letter').forEach(letter => {
    letter.addEventListener('mouseenter', () => {
        const f = hoverFonts[Math.floor(Math.random() * hoverFonts.length)];
        letter.style.fontFamily = `"${f}", serif`;
        letter.style.color = '#C9A96E';
        letter.style.transform = 'translateY(-8px) scale(1.08)';
    });
    letter.addEventListener('mouseleave', () => {
        letter.style.fontFamily = '"Cormorant Garamond", serif';
        letter.style.color = '#2C1810';
        letter.style.transform = 'translateY(0) scale(1)';
    });
});

// ===== Navbar =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navOverlay = document.getElementById('navOverlay');

window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 60));
hamburger.addEventListener('click', () => { navLinks.classList.toggle('open'); navOverlay.classList.toggle('open'); });
navOverlay.addEventListener('click', () => { navLinks.classList.remove('open'); navOverlay.classList.remove('open'); });
document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => { navLinks.classList.remove('open'); navOverlay.classList.remove('open'); }));

const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
    document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
    });
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
        const t = document.querySelector(this.getAttribute('href'));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    });
});
document.getElementById('viewProjectsBtn')?.addEventListener('click', () => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }));

// ===== Education Slide-In =====
const eduObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.edu-item');
            items.forEach((item, i) => setTimeout(() => item.classList.add('visible'), i * 220));
            eduObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });
document.querySelectorAll('.edu-timeline').forEach(el => eduObserver.observe(el));

// ===== Skill Bars =====
const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-bar-fill').forEach((bar, i) => {
                setTimeout(() => { bar.style.width = bar.dataset.skill + '%'; bar.classList.add('animated'); }, i * 120);
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });
skillObserver.observe(document.getElementById('skillsChart'));

// ===== Projects =====
const projectsData = [
    {
        id: 1, title: "AUTOZONE PRO", category: "Front-End",
        shortDesc: "Premium auto parts e-commerce platform with interactive product catalog and smart search",
        description: "A sleek, fully responsive auto parts e-commerce website featuring an interactive product catalog, smart search filtering, detailed product pages with image galleries, and a modern dark-themed UI designed for automotive enthusiasts.",
        features: ["Interactive product catalog with category filtering", "Smart search with real-time results", "Responsive dark-themed automotive UI", "Detailed product pages with image galleries"],
        technologies: ["HTML5", "CSS3", "JavaScript"],
        github: "https://github.com/Ashhalsiddiqui/Autozone-Pro.git",
        live: "https://ashhalsiddiqui.github.io/Autozone-Pro/",
        image: "images/Autozone pro ss.png",
        hasLinks: true
    },
    {
        id: 2, title: "PROFIT GYM", category: "Front-End",
        shortDesc: "Modern fitness center website with class schedules, trainers & membership plans",
        description: "A dynamic gym and fitness center website featuring class timetables, trainer profiles, BMI calculator, membership plan comparisons, and bold energetic design with smooth scroll animations to motivate visitors.",
        features: ["Class schedule with day-wise filtering", "Trainer profile showcase", "BMI calculator integration", "Membership plans comparison section"],
        technologies: ["HTML5", "CSS3", "JavaScript"],
        github: "https://github.com/Ashhalsiddiqui/Profit-Gym.git",
        live: "https://ashhalsiddiqui.github.io/Profit-Gym/",
        image: "images/The ProfitGym.png",
        hasLinks: true
    },

    {
        id: 3, title: "TASTE OF HOMES", category: "Front-End",
        shortDesc: "",
        description: "",
        features: [""],
        technologies: ["HTML5", "CSS3", "JavaScript"],
        github: "https://github.com/Ashhalsiddiqui/Taste-Of-Homes.git",
        live: "https://ashhalsiddiqui.github.io/Taste-Of-Homes/",
        image: "images/taste of homes.png",
        hasLinks: true
    },

    {
        id: 4, title: "CHRONO ELITE WATCH STORE", category: "Front-End",
        shortDesc: "Luxury watch storefront with elegant product showcase and premium UI design",
        description: "An upscale watch e-commerce storefront with a luxury aesthetic, featuring elegant product showcases, hover-reveal pricing, brand filtering, a wishlist system, and a refined gold-and-dark theme that reflects premium craftsmanship.",
        features: ["Luxury product showcase with hover animations", "Brand-based watch filtering system", "Wishlist functionality with localStorage", "Premium gold-and-dark theme design"],
        technologies: ["HTML5", "CSS3", "JavaScript"],
        github: "https://github.com/Ashhalsiddiqui/Chrono-Elite-Watch-Store.git",
        live: "https://ashhalsiddiqui.github.io/Chrono-Elite-Watch-Store/",
        image: "images/Chrono Elite ss.png",
        hasLinks: true
    },
    {
        id: 5, title: "SPICE ROUTE", category: "Front-End",
        shortDesc: "Vibrant restaurant website with menu, reservations & authentic culinary experience",
        description: "A vibrant restaurant website capturing the essence of South Asian cuisine, featuring an interactive menu with category tabs, online reservation form, chef spotlight section, and rich warm color palettes that evoke authentic culinary traditions.",
        features: ["Interactive menu with category tab filtering", "Online table reservation form", "Chef spotlight & specialties section", "Warm authentic restaurant ambiance design"],
        technologies: ["HTML5", "CSS3", "JavaScript"],
        github: "https://github.com/Ashhalsiddiqui/Spice-Route.git",
        live: "https://ashhalsiddiqui.github.io/Spice-Route/",
        image: "images/Spice Route.png",
        hasLinks: true
    },
    {
        id: 6, title: "DVD SHOP", category: "Back-End",
        shortDesc: "Desktop-based inventory management system with CRUD operations & MySQL database",
        description: "A robust desktop inventory management application built with the .NET framework, featuring full CRUD operations for DVD stock management, MySQL database integration for persistent data storage, search and filter capabilities, and a clean Windows Forms interface for efficient store operations.",
        features: ["Full CRUD operations for DVD inventory", "MySQL database integration", "Search & filter stock records", "Windows Forms desktop application"],
        technologies: [".NET", "C#", "MySQL"],
        image: "images/eproject.png",
        hasLinks: false
    }
];

let currentFilter = 'all';

function renderProjects(filter) {
    const container = document.getElementById('projectsContainer');
    const filtered = filter === 'all' ? projectsData : projectsData.filter(p => p.category === filter);

    container.innerHTML = filtered.map(proj => {
        // Build action buttons based on whether project has links
        let actionBtns = `<button class="btn btn-ghost" onclick="event.stopPropagation();openModal(${proj.id})"><i class="fas fa-eye"></i> Details</button>`;

        if (proj.hasLinks) {
            actionBtns += `
                        <a href="${proj.github}" class="btn btn-ghost" onclick="event.stopPropagation()" target="_blank"><i class="fab fa-github"></i></a>
                        <a href="${proj.live}" class="btn btn-ghost" onclick="event.stopPropagation()" target="_blank"><i class="fas fa-external-link-alt"></i></a>
                    `;
        }

        return `
                    <div class="project-card" onclick="openModal(${proj.id})">
                        <div class="project-card-img">
                            <img src="${proj.image}" alt="${proj.title}" loading="lazy" onerror="this.style.display='none'">
                            <div class="img-overlay"><span><i class="fas fa-expand"></i> View Details</span></div>
                        </div>
                        <div class="project-card-body">
                            <span class="project-category">${proj.category}</span>
                            <h3>${proj.title}</h3>
                            <p>${proj.shortDesc}</p>
                            <div class="tech-tags">
                                ${proj.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                            </div>
                            <div class="project-actions">
                                ${actionBtns}
                            </div>
                        </div>
                    </div>
                `;
    }).join('');
}

function openModal(id) {
    const proj = projectsData.find(p => p.id === id);
    if (!proj) return;

    // Build modal links section based on whether project has links
    let linksHTML = '';
    if (proj.hasLinks) {
        linksHTML = `
                    <div class="modal-links">
                        <a href="${proj.live}" target="_blank" class="modal-link-btn modal-link-primary"><i class="fas fa-external-link-alt"></i> Live Preview</a>
                        <a href="${proj.github}" target="_blank" class="modal-link-btn modal-link-secondary"><i class="fab fa-github"></i> Source Code</a>
                    </div>
                `;
    } else {
        linksHTML = `
                    <div class="modal-badge">
                        <i class="fas fa-desktop"></i> Desktop Application — No live preview available
                    </div>
                `;
    }

    document.getElementById('modalBody').innerHTML = `
                <div class="modal-header">
                    <img src="${proj.image}" alt="${proj.title}" onerror="this.style.display='none'">
                </div>
                <div class="modal-body">
                    <span class="project-category" style="margin-bottom:12px;">${proj.category}</span>
                    <h2>${proj.title}</h2>
                    <p style="color:var(--text-light);line-height:1.8;margin-top:12px;">${proj.description}</p>
                    <div class="modal-features">
                        <h4>Key Features</h4>
                        <ul>
                            ${proj.features.map(f => `<li>${f}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="modal-tech-section">
                        <h4>Technologies Used</h4>
                        <div class="tech-tags" style="margin-top:8px;">
                            ${proj.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                        </div>
                    </div>
                    ${linksHTML}
                </div>
            `;
    document.getElementById('projectModal').classList.add('active');
}

renderProjects('all');

document.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjects(btn.dataset.filter);
    });
});

// ===== Modal Close =====
document.getElementById('closeModal')?.addEventListener('click', () => document.getElementById('projectModal').classList.remove('active'));
document.getElementById('projectModal')?.addEventListener('click', e => {
    if (e.target === document.getElementById('projectModal')) document.getElementById('projectModal').classList.remove('active');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.getElementById('projectModal').classList.remove('active'); });

// ===== Contact Form =====
document.getElementById('contactForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const subject = document.getElementById('subjectInput').value.trim();
    const message = document.getElementById('messageInput').value.trim();
    if (!name || !email || !subject || !message) { alert('Please fill in all fields.'); return; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { alert('Please enter a valid email address.'); return; }
    alert(`Thank you ${name}! Your message has been sent successfully.`);
    e.target.reset();
});

// ===== Back to Top =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > 500));
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== Reveal on Scroll =====
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('active'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== Button Ripple =====
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `@keyframes rippleOut{to{transform:scale(2.5);opacity:0;}}`;
document.head.appendChild(rippleStyle);

document.addEventListener('click', e => {
    const btn = e.target.closest('.btn-primary,.btn-outline');
    if (!btn) return;
    const ripple = document.createElement('span');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `position:absolute;border-radius:50%;width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px;background:rgba(255,255,255,0.3);transform:scale(0);animation:rippleOut 0.6s ease-out;pointer-events:none;z-index:10;`;
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
});