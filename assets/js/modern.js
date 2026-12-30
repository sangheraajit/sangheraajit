/* ==========================================================================
   Ajit Sanghera — Interactive Modern Portfolio Scripts
   ========================================================================== */

(function () {
  "use strict";

  const PROJECTS = [
    {
      id: "staffworks",
      title: "StaffWorks",
      client: "GigFlex",
      category: "cloud",
      impact: "40% faster deployment",
      url: "https://staffworks.gigflex.com/",
      image: "",
      artClass: "cover-art-1",
      artTag: "Workforce Platform · Microservices",
      summary:
        "Enterprise workforce management platform powered by Java Spring Boot microservices, Angular web portals, and React-Native mobile apps.",
      role:
        "Designed scalable software architecture and spearheaded full-cycle development. Led cross-functional teams and executed CI/CD automation to streamline product deployments.",
      achievement:
        "Reduced deployment time by 40% while significantly improving application scalability and release reliability.",
      tech: ["Java Spring Boot", "MySQL", "MongoDB", "Angular", "React-Native", "CI/CD"]
    },
    {
      id: "carehudl",
      title: "CareHudl",
      client: "GigFlex",
      category: "cloud",
      impact: "99.9% uptime",
      url: "https://healthcare.gigflex.com/",
      image: "assets/img/Gigflex/gigflex-main-orig.png",
      artClass: "cover-art-3",
      artTag: "Healthcare Scheduling · Cloud",
      summary:
        "GeoIntelligent home healthcare scheduling platform built for high availability, real-time coordination, and resilient cloud operations.",
      role:
        "Led cloud infrastructure design and CI/CD pipeline automation, ensuring high-availability healthcare solution delivery.",
      achievement:
        "Achieved 99.9% platform uptime through cloud optimization and automated deployment pipelines.",
      tech: ["Java Spring Boot", "MongoDB", "Angular", "React-Native", "Cloud Infra"]
    },
    {
      id: "eventworks",
      title: "EventWorks",
      client: "GigFlex",
      category: "cloud",
      impact: "30% lower server cost",
      url: "https://eventworks.gigflex.com/",
      image: "",
      artClass: "cover-art-4",
      artTag: "Event Operations · Microservices",
      summary:
        "Event workforce and operations platform architected as secure, independently deployable microservices with mobile and web experiences.",
      role:
        "Developed microservices architecture ensuring secure, fault-tolerant, and scalable multi-environment deployment.",
      achievement:
        "Reduced server costs by 30% through infrastructure optimization and container-ready architecture.",
      tech: ["Java Spring Boot", "MongoDB", "Angular", "React-Native", "Microservices"]
    },
    {
      id: "channelsale",
      title: "ChannelSale",
      client: "ChannelSale Software Services",
      category: "enterprise",
      impact: "200+ APIs integrated",
      url: "https://www.channelsale.com/",
      image: "assets/img/Channelsale/Channelsale-main-orig.png",
      artClass: "cover-art-2",
      artTag: "Multi-Channel SaaS · E-Commerce",
      summary:
        "Multi-channel e-commerce SaaS platform synchronizing inventory, orders, and listings across global marketplaces with an extensible plugin architecture.",
      role:
        "Managed 15+ team members across full lifecycle execution; built an extendable plugin architecture and integrated 200+ third-party APIs.",
      achievement:
        "Reduced server costs by 30% through infrastructure optimization while accelerating marketplace integrations.",
      tech: ["ASP.NET", "MVC", "SQL Server 2008", "200+ APIs", "Plugin Architecture"]
    },
    {
      id: "upraise",
      title: "UpRaise",
      client: "ChannelSale Software Services",
      category: "fullstack",
      impact: "30% lower server cost",
      url: "https://upraise.fund/",
      image: "",
      artClass: "cover-art-5",
      artTag: "FinTech · Azure Cloud",
      summary:
        "Modern fundraising and engagement platform hosted on Azure with automated CI/CD delivery and cross-platform mobile support.",
      role:
        "Designed platform architecture and managed a 5+ member team overseeing Azure hosting and automated CI/CD pipelines.",
      achievement:
        "Reduced server costs by 30% through Azure infrastructure optimization and release automation.",
      tech: [".NET Core", "PostgreSQL", "Ionic Angular", "Azure", "CI/CD"]
    },
    {
      id: "onlineaims",
      title: "Onlineaims",
      client: "Nyati Technologies",
      category: "fullstack",
      impact: "30% lower server cost",
      url: "https://onlineaims.rcolabs.com/",
      image: "",
      artClass: "cover-art-6",
      artTag: "Enterprise Portal · Azure",
      summary:
        "Enterprise information and operations management solution delivered with a clean .NET Core backend and cross-platform Ionic Angular UI.",
      role:
        "Architected solution framework, led a 5+ member engineering team, and configured Azure web hosting and CI/CD pipelines.",
      achievement:
        "Reduced server costs by 30% through infrastructure optimization and reliable cloud governance.",
      tech: [".NET Core", "PostgreSQL", "Ionic Angular", "Azure", "DevOps"]
    },
    {
      id: "house-expert",
      title: "House Expert",
      client: "House Expert",
      category: "fullstack",
      impact: "30% lower server cost",
      url: "https://houseexpert.com/",
      image: "",
      artClass: "cover-art-3",
      artTag: "PropTech · Dual Frontend",
      summary:
        "Scalable property services platform combining Angular and React frontends with an ASP.NET Core Web API backend and PostgreSQL.",
      role:
        "Designed and implemented scalable software architectures, led cross-functional teams, and managed Azure hosting and CI/CD pipelines.",
      achievement:
        "Reduced server costs by 30% through infrastructure optimization and enforced system design best practices.",
      tech: ["Angular", "React", "ASP.NET Core Web API", "PostgreSQL", "Azure"]
    },
    {
      id: "yappitv",
      title: "YappiTV",
      client: "YappiTV · Smart TV & Companion App",
      category: "smarttv",
      impact: "Google Play · Tizen OS",
      url: "Yappitv-details.html",
      urlLabel: "Full Details Page ↗",
      image: "assets/img/yappitv/updated/yappitv-showcase.png",
      gallery: [
        "assets/img/yappitv/updated/yappitv-play-3.png",
        "assets/img/yappitv/updated/yappitv-play-5.png",
        "assets/img/yappitv/updated/yappitv-play-7.png",
        "assets/img/yappitv/updated/yappitv-play-9.png"
      ],
      artClass: "cover-art-4",
      artTag: "Social TV · Companion App",
      summary:
        "Social television platform connecting your phone and Smart TV via QR or pairing code for private watch rooms, real-time chat, live reactions, and instant updates while watching.",
      role:
        "Designed scalable software architectures, led cross-functional teams, and created the architecture for Tizen OS-based Smart TV applications and companion mobile pairing.",
      achievement:
        "Delivered real-time TV chat integration, private watch rooms, and QR-paired mobile companion typing & reactions (live on Google Play).",
      tech: [".NET Core", "Tizen OS", "Android Companion", "JavaScript", "jQuery", "Real-Time Chat"]
    },
    {
      id: "true-value",
      title: "True Value",
      client: "AITCC INC., USA",
      category: "enterprise",
      impact: "B2C eCommerce",
      url: "",
      image: "",
      artClass: "cover-art-7",
      artTag: "Retail · Payment Gateways",
      summary:
        "High-performance B2C eCommerce portal featuring rich product catalogs, custom promotional rules, and multi-gateway payment processing.",
      role:
        "Designed and implemented scalable software architectures, led cross-functional teams, and developed the B2C eCommerce portal end-to-end.",
      achievement:
        "Successfully delivered a high-performance eCommerce solution meeting all USA client specifications.",
      tech: ["ASP.NET", "SQL Server 2005", "eCommerce", "Payment Gateways"]
    },
    {
      id: "erp-evergreen",
      title: "ERP Solutions (Evergreen)",
      client: "Evergreen",
      category: "enterprise",
      impact: "Legacy Modernization",
      url: "",
      image: "",
      artClass: "cover-art-2",
      artTag: "ERP Migration · PowerBuilder → Web",
      summary:
        "Mission-critical ERP modernization migrating decades of core business logic from desktop PowerBuilder to a scalable ASP.NET web platform.",
      role:
        "Designed scalable software architectures, led cross-functional teams, and spearheaded the full migration from PowerBuilder to ASP.NET.",
      achievement:
        "Modernized core enterprise ERP workflows with DB2 integration and improved maintainability across teams.",
      tech: ["ASP.NET", "DB2", "PowerBuilder Migration", "Enterprise ERP"]
    }
  ];

  // Theme Toggle
  const themeBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") {
    root.setAttribute("data-theme", "light");
  }

  function syncThemeIcon() {
    if (!themeBtn) return;
    const isLight = root.getAttribute("data-theme") === "light";
    themeBtn.innerHTML = isLight
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
  }

  syncThemeIcon();
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      if (next === "light") {
        root.setAttribute("data-theme", "light");
      } else {
        root.removeAttribute("data-theme");
      }
      localStorage.setItem("portfolio-theme", next);
      syncThemeIcon();
    });
  }

  // Mobile Menu
  const mobileToggle = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Navbar Scroll + Progress Bar + Active Link
  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("scroll-progress");
  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a");

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (navbar) {
      navbar.classList.toggle("scrolled", scrollTop > 24);
    }

    let current = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) {
        current = sec.getAttribute("id");
      }
    });
    navAnchors.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Typing Effect
  const typedEl = document.getElementById("typed-word");
  const roles = [
    "Software Architect",
    "Technology Leader",
    "Full-Stack Manager",
    "DevOps & CI/CD Expert",
    "PMP Certified Leader",
    "Cloud Cost Optimizer"
  ];
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function typeLoop() {
    if (!typedEl) return;
    const word = roles[roleIdx];
    if (!deleting) {
      charIdx++;
      typedEl.textContent = word.slice(0, charIdx);
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
    } else {
      charIdx--;
      typedEl.textContent = word.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, deleting ? 42 : 76);
  }
  typeLoop();

  // Interactive Hero Canvas (Microservices / Neural Network)
  const canvas = document.getElementById("hero-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let nodes = [];
    const pointer = { x: null, y: null };

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      const count = Math.min(68, Math.max(28, Math.floor((width * height) / 22000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 1.2
      }));
    }

    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener("mouseleave", () => {
      pointer.x = null;
      pointer.y = null;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isLight = root.getAttribute("data-theme") === "light";
      const nodeColor = isLight ? "rgba(2, 132, 199, 0.55)" : "rgba(56, 189, 248, 0.6)";
      const lineRGB = isLight ? "2, 132, 199" : "56, 189, 248";

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 145) * 0.2})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (pointer.x !== null) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - dist / 170) * 0.35})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    draw();
  }

  // Reveal on Scroll + Animated Metric Counters
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll("[data-reveal]").forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
    revealObserver.observe(el);
  });

  function animateCounter(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString("en-IN") + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString("en-IN") + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll("[data-count]").forEach((el) => counterObserver.observe(el));

  const MOBILE_APPS = [
    {
      id: "carehudl-app",
      title: "CareHudl Mobile App",
      client: "GigFlex LLC",
      date: "Updated · Google Play",
      platform: "React-Native · iOS & Android",
      image: "assets/img/Gigflex/app/CareHudl/updated/carehudl-showcase.png",
      gallery: [
        "assets/img/Gigflex/app/CareHudl/updated/carehudl-play-3.png",
        "assets/img/Gigflex/app/CareHudl/updated/carehudl-play-7.png",
        "assets/img/Gigflex/app/CareHudl/updated/carehudl-play-9.png",
        "assets/img/Gigflex/app/CareHudl/updated/carehudl-play-11.png"
      ],
      detailPage: "CareHudl-app-details.html",
      summary:
        "GeoIntelligent, on-demand home healthcare scheduling, EVV clock-in, route optimization, and HIPAA-compliant chat/video app for field clinicians.",
      role:
        "Designed mobile architecture and integrated React-Native client with Java Spring Boot microservices, Eureka API Gateway, Kafka, and ZooKeeper.",
      achievement:
        "Improved productivity, utilization, and visit reliability for home healthcare teams at 99.9% platform uptime (live on Google Play).",
      tech: ["React-Native", "Java Spring Boot", "MySQL", "Microservices", "Eureka Gateway", "Kafka", "ZooKeeper"]
    },
    {
      id: "wsmarshals-app",
      title: "W&S Marshals App",
      client: "GigFlex LLC",
      date: "Aug 2017",
      platform: "React-Native · iOS & Android",
      image: "assets/img/Gigflex/app/W&S Marshals/main-orig.png",
      gallery: [
        "assets/img/Gigflex/app/W&S Marshals/1.png",
        "assets/img/Gigflex/app/W&S Marshals/2.png",
        "assets/img/Gigflex/app/W&S Marshals/3.png"
      ],
      detailPage: "WsMarshals-app-details.html",
      summary:
        "Volunteer coordination app for the Western & Southern ATP Tennis Tournament enabling schedule reviews, on-site check-in, control-center alerts, and shift chat.",
      role:
        "Architected cross-platform mobile workflows with real-time notifications, GPS check-in, and microservices backend integration.",
      achievement:
        "Streamlined large-scale tournament shift coordination and real-time communication for volunteer marshals.",
      tech: ["React-Native", "Java Spring Boot", "MySQL", "Microservices", "Eureka Gateway", "Kafka", "ZooKeeper"]
    },
    {
      id: "groovycut-app",
      title: "GroovyCut Customer App",
      client: "GroovyCut",
      date: "June 2018",
      platform: "Ionic · iOS & Android",
      image: "assets/img/Groovycut/Groovycut-main-orig.png",
      gallery: [
        "assets/img/Groovycut/Groovycut1.png",
        "assets/img/Groovycut/Groovycut2.png",
        "assets/img/Groovycut/Groovycut3.png"
      ],
      detailPage: "Groovycut-details.html",
      summary:
        "Hyperlocal deals and referral rewards mobile app helping users discover neighborhood offers while earning recurring rewards by sharing with their network.",
      role:
        "Led mobile application design and .NET/MS SQL Server backend API development for deals discovery, user referrals, and redemption flows.",
      achievement:
        "Delivered a smooth cross-platform consumer deals experience connecting local retailers with loyal buyers.",
      tech: ["Ionic Framework", ".NET", "MS SQL Server", "HTML/CSS/JS", "REST APIs"]
    },
    {
      id: "groovycut-bs-app",
      title: "GroovyCut Business App",
      client: "GroovyCut",
      date: "June 2018",
      platform: "Ionic · Merchant App",
      image: "assets/img/Groovycut/BS/Groovycut-bs-main-orig.png",
      gallery: [
        "assets/img/Groovycut/BS/Groovycut-bs1.png",
        "assets/img/Groovycut/BS/Groovycut-bs2.png"
      ],
      detailPage: "Groovycut-bs-details.html",
      summary:
        "Companion merchant application for GroovyCut enabling retailers to publish offers, validate redemptions, track customer engagement, and manage campaigns on the go.",
      role:
        "Built merchant-side mobile workflows synchronized with the consumer app and centralized .NET/MS SQL Server API backend.",
      achievement:
        "Empowered local business owners to launch and manage promotions directly from their phones.",
      tech: ["Ionic Framework", ".NET", "MS SQL Server", "HTML/CSS/JS", "Merchant Portal"]
    },
    {
      id: "khh-app",
      title: "Khalsa Helping Hands App",
      client: "Khalsa Helping Hands Trust",
      date: "Aug 2021",
      platform: "Ionic · Firebase",
      image: "assets/img/Khh/KHH.png",
      gallery: [
        "assets/img/Khh/KHH.png",
        "assets/img/Khh/Khh1.png"
      ],
      detailPage: "khh-details.html",
      summary:
        "Mobile app for an Indian charitable trust supporting welfare programs in education, healthcare, and livelihood for children and families.",
      role:
        "Designed and developed the cross-platform mobile experience powered by Ionic Framework and Google Firebase.",
      achievement:
        "Enabled transparent community outreach, volunteer coordination, and live welfare project updates.",
      tech: ["Ionic Framework", "Firebase", "HTML/CSS/JS", "Cross-Platform"]
    },
    {
      id: "answerit-app",
      title: "Answer-It Survey App",
      client: "Selvitys Sondage",
      date: "Updated · Google Play",
      platform: "Ionic · .NET & PostgreSQL",
      image: "assets/img/Answerit/updated/answerit-showcase.png",
      gallery: [
        "assets/img/Answerit/updated/answerit-play-3.png",
        "assets/img/Answerit/updated/answerit-play-5.png",
        "assets/img/Answerit/updated/answerit-play-7.png",
        "assets/img/Answerit/updated/answerit-play-9.png"
      ],
      detailPage: "answerit-details.html",
      summary:
        "Consumer survey and rewards mobile application where users answer brand questionnaires, earn points, enter weekly contests, and redeem gift cards across 200+ stores in France.",
      role:
        "Architected and built the cross-platform Ionic mobile client backed by .NET APIs, PostgreSQL database, and Firebase services.",
      achievement:
        "Delivered a high-engagement survey, referral, lottery, and gift-card redemption ecosystem live on Google Play.",
      tech: ["Ionic Framework", ".NET", "PostgreSQL", "Firebase", "HTML/CSS/JS"]
    }
  ];

  // Render Projects (includes all 10 enterprise projects + 6 mobile apps)
  const ALL_ITEMS = [
    ...PROJECTS,
    ...MOBILE_APPS.map((m) => ({
      id: m.id,
      title: m.title,
      client: `${m.client} · ${m.date}`,
      category: "mobile",
      isMobile: true,
      impact: m.platform,
      url: m.detailPage,
      urlLabel: "Full Details Page ↗",
      image: m.image,
      gallery: m.gallery,
      artClass: "cover-art-5",
      artTag: m.platform,
      summary: m.summary,
      role: m.role,
      achievement: m.achievement,
      tech: m.tech
    }))
  ];

  const grid = document.getElementById("projects-grid");
  if (grid) {
    grid.innerHTML = ALL_ITEMS.map((p) => {
      const cover = p.image
        ? `<img src="${p.image}" alt="${p.title} screenshot" loading="lazy" />`
        : `<div class="cover-art ${p.artClass}">
             <span class="cover-art-top">${p.artTag}</span>
             <span class="cover-art-title">${p.title}</span>
           </div>`;

      const tags = p.tech
        .slice(0, 4)
        .map((t) => `<span class="mini-tag">${t}</span>`)
        .join("");

      return `
        <article class="project-card" data-category="${p.category}" data-project="${p.id}" tabindex="0" role="button" aria-label="View details for ${p.title}">
          <div class="project-cover${p.isMobile ? " is-mobile" : ""}">
            ${cover}
            <span class="project-badge">${p.impact}</span>
          </div>
          <div class="project-body">
            <div class="project-client">${p.client}</div>
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
            <div class="project-tags">${tags}</div>
            <div class="project-footer">
              <span>${p.isMobile ? "View Screenshots & Details" : "Inspect Case Study"}</span>
              <span>→</span>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.dataset.project);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // Filter Buttons
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      document.querySelectorAll(".project-card").forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Modal Viewer
  const modalBackdrop = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  function openProjectModal(id) {
    const p = ALL_ITEMS.find((item) => item.id === id);
    if (!p || !modalBackdrop || !modalBody) return;

    const visual = p.gallery && p.gallery.length
      ? `<div class="modal-gallery">${p.gallery.map((src) => `<img src="${src}" alt="${p.title} screen" loading="lazy" />`).join("")}</div>`
      : p.image
        ? `<img src="${p.image}" alt="${p.title}" class="modal-img" />`
        : `<div class="cover-art ${p.artClass}" style="height:150px;border-radius:14px;margin-bottom:20px;">
             <span class="cover-art-top">${p.artTag}</span>
             <span class="cover-art-title">${p.title}</span>
           </div>`;

    const linkBtn = p.url
      ? `<a href="${p.url}" ${p.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""} class="btn btn-primary btn-sm">${p.urlLabel || "Visit Live Site ↗"}</a>`
      : `<span class="mini-tag" style="padding:8px 12px;">Private Enterprise System</span>`;

    modalBody.innerHTML = `
      ${visual}
      <div class="project-client">${p.client}</div>
      <h2 style="font-size:1.7rem;margin-bottom:10px;">${p.title}</h2>
      <p style="color:var(--text-muted);margin-bottom:14px;">${p.summary}</p>
      <div class="modal-meta">
        <div class="modal-meta-box">
          <div class="modal-meta-label">Role & Ownership</div>
          <div class="modal-meta-value" style="font-weight:500;font-size:0.86rem;color:var(--text-muted);">${p.role}</div>
        </div>
        <div class="modal-meta-box">
          <div class="modal-meta-label">Key Achievement</div>
          <div class="modal-meta-value" style="color:var(--accent-3);">${p.achievement}</div>
        </div>
      </div>
      <div class="chip-group" style="margin:18px 0 22px;">
        ${p.tech.map((t) => `<span class="skill-chip">${t}</span>`).join("")}
      </div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
        ${linkBtn}
        <button class="btn btn-secondary btn-sm" id="modal-dismiss-btn" type="button">Close</button>
      </div>
    `;

    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    const dismiss = document.getElementById("modal-dismiss-btn");
    if (dismiss) dismiss.addEventListener("click", closeProjectModal);
  }

  function closeProjectModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });

  // Copy Buttons + Toast
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(`Value: ${value}`);
      }
    });
  });

  // Print Resume Button
  document.querySelectorAll("[data-print]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".resume-menu-wrap").forEach((w) => w.classList.remove("open"));
      window.print();
    });
  });

  // Resume Download Dropdown Menu
  const resumeWrap = document.getElementById("resume-menu-wrap");
  const resumeToggle = document.getElementById("resume-menu-toggle");
  if (resumeWrap && resumeToggle) {
    resumeToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      resumeWrap.classList.toggle("open");
    });
    document.addEventListener("click", (e) => {
      if (!resumeWrap.contains(e.target)) {
        resumeWrap.classList.remove("open");
      }
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") resumeWrap.classList.remove("open");
    });
  }

  // Detail Page Interactive Gallery
  const galleryStageImg = document.getElementById("gallery-active-img");
  const galleryThumbs = Array.from(document.querySelectorAll(".gallery-thumb"));
  if (galleryStageImg && galleryThumbs.length) {
    let activeIdx = 0;
    function setSlide(idx) {
      activeIdx = (idx + galleryThumbs.length) % galleryThumbs.length;
      const src = galleryThumbs[activeIdx].dataset.src;
      galleryStageImg.style.opacity = "0";
      setTimeout(() => {
        galleryStageImg.src = src;
        galleryStageImg.style.opacity = "1";
      }, 120);
      galleryThumbs.forEach((t, i) => t.classList.toggle("active", i === activeIdx));
    }
    galleryThumbs.forEach((btn, i) => btn.addEventListener("click", () => setSlide(i)));
    const prevBtn = document.getElementById("gallery-prev");
    const nextBtn = document.getElementById("gallery-next");
    if (prevBtn) prevBtn.addEventListener("click", () => setSlide(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => setSlide(activeIdx + 1));
    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") setSlide(activeIdx - 1);
      if (e.key === "ArrowRight") setSlide(activeIdx + 1);
    });
  }

  // Current Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
