/* ==========================================================================
   HIDAYA HASIB — Portfolio interactions
   Vanilla JavaScript, no dependencies.
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mqHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  const motionOK = () => !mqReduce.matches && !root.classList.contains('motion-paused');
  const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad2 = (n) => String(n).padStart(2, '0');

  /* ------------------------------------------------------------------------
     Case study content — written only from the CV, the portfolio PDF and the
     project documentation supplied by the owner (e.g. Smart Kitchen diagrams).
     External links (video, article, live site) go in `links` as
     { label, href, icon? } and show as buttons under the case-study summary.
     `icon` names a sprite symbol ('play', 'file'); without it the button gets
     an arrow. The project cards in index.html carry the same links.
     ------------------------------------------------------------------------ */
  const IMG = 'assets/images/projects/';
  const PROJECTS = [
    {
      id: 'smart-kitchen',
      title: 'Smart Kitchen Automation',
      category: 'IoT & Automation System',
      meta: [
        ['Type', 'IoT & Automation System'],
        ['Context', 'Commercial kitchen safety & energy efficiency'],
        ['Deliverable', 'Hardware prototype + web dashboard'],
        ['Team', 'Team project'],
        ['Year', '2026'],
      ],
      summary: 'An IoT-based smart kitchen system designed to improve safety and energy efficiency through real-time environmental monitoring, automated lighting, and sustainable energy integration.',
      objective: 'Mitigate fire hazards and optimize energy efficiency in commercial kitchens through real-time environmental monitoring, automated occupancy-based lighting, and renewable solar energy integration.',
      processTitle: 'How it was built',
      process: [
        ['Sensing hardware', 'Built around an ESP32 with sensors that track temperature, gas levels and room occupancy (ultrasonic).'],
        ['Device communication', 'Implemented data communication between the hardware devices and the monitoring system over MQTT.'],
        ['Automation', 'Automated LED and buzzer alerts for abnormal temperature and gas levels, plus occupancy-based smart lighting control.'],
        ['Sustainable power', 'Integrated a TP4056 module and solar panels as an eco-friendly energy alternative.'],
        ['Live dashboard', 'A full-stack web dashboard (Node.js) connected via MQTT for real-time data tracking and device control.'],
      ],
      tools: ['ESP32', 'MQTT', 'Node.js', 'Sensors', 'Ultrasonic sensor', 'TP4056', 'Solar panel', 'Web Dashboard'],
      features: [
        'Real-time hazard detection with automated LED and buzzer alerts for abnormal temperature and gas levels.',
        'Energy optimization through smart lighting that uses ultrasonic sensors to monitor room occupancy.',
        'Sustainable power from a TP4056 module and solar panels.',
        'Remote live monitoring on a web dashboard connected via MQTT.',
      ],
      outcomes: [
        'Data communication implemented between the hardware devices and the monitoring system.',
        'A team-built prototype that brings hazard alerts, smart lighting, solar charging and live monitoring together (pictured).',
      ],
      images: [
        { src: IMG + 'smart-kitchen-prototype.webp', w: 908, h: 1210, alt: 'Smart Kitchen prototype: an ESP32 on a breadboard with sensors, wiring and a small solar panel inside a wooden enclosure', caption: 'Hardware prototype: ESP32, sensors, wiring and a solar panel in a wooden enclosure.' },
        { src: IMG + 'smart-kitchen-team.webp', w: 1124, h: 843, alt: 'The Smart Kitchen project team at Institut Teknologi PLN holding the prototype and laptops showing the monitoring dashboard', caption: 'The project team with the prototype and monitoring dashboards at Institut Teknologi PLN.' },
        { src: IMG + 'smart-kitchen-system-architecture.webp', thumb: IMG + 'smart-kitchen-system-architecture-thumb.webp', w: 1173, h: 782, alt: 'System architecture diagram: a solar panel, battery and DC-DC step-down converter supply 5 V; DHT22, MQ gas and two HC-SR04 sensors feed the ESP32, which drives a red LED, a buzzer and an automatic lamp and sends data over Wi-Fi to an MQTT broker, a backend server and the monitoring dashboard', caption: 'System architecture: power supply, sensors, ESP32 and actuators, with data flowing from sensor to ESP32, MQTT broker, backend and dashboard.' },
        { src: IMG + 'smart-kitchen-backend-architecture.webp', thumb: IMG + 'smart-kitchen-backend-architecture-thumb.webp', w: 1058, h: 706, alt: 'Backend architecture diagram: the ESP32 publishes JSON sensor data to HiveMQ Cloud on dapur/sensor/data; a Node.js and Express backend subscribes, marks danger when temperature is above 32 or gas above 2000, stores readings in a MySQL sensor_data table, serves a REST API to the web dashboard and publishes actuator commands on dapur/aktuator/#', caption: 'Backend architecture: ESP32 to HiveMQ Cloud over MQTT, a Node.js + Express backend with a REST API, MySQL storage and control commands sent back to the device.' },
        { src: IMG + 'smart-kitchen-database-table.webp', thumb: IMG + 'smart-kitchen-database-table-thumb.webp', w: 1605, h: 520, alt: 'phpMyAdmin structure of the sensor_data table in the kitchen_iot database, with the columns id, suhu, kelembaban, gas, orang, bahaya and created_at', caption: 'MySQL table sensor_data: temperature, humidity, gas level, people count, danger flag and a timestamp for every reading.' },
        { src: IMG + 'smart-kitchen-dashboard.webp', thumb: IMG + 'smart-kitchen-dashboard-thumb.webp', w: 1280, h: 564, alt: 'Smart Kitchen monitoring dashboard showing temperature 29.1 °C, gas sensor 448, occupancy 2, alarm SAFE, an MQTT Connected badge and a real-time temperature chart', caption: 'Monitoring dashboard: live temperature, gas level, occupancy and alarm status, with the MQTT connection status and a real-time temperature chart.' },
        { src: IMG + 'smart-kitchen-control-panel.webp', thumb: IMG + 'smart-kitchen-control-panel-thumb.webp', w: 1284, h: 443, alt: 'Smart Kitchen Control page with on/off switches for the red LED, white LED, buzzer and LCD display, plus a text field and a Kirim Pesan button for the LCD', caption: 'Control page: switch the red LED, white LED, buzzer and LCD display, and send a custom message to the LCD.' },
        { src: IMG + 'smart-kitchen-frontend-navigation.webp', thumb: IMG + 'smart-kitchen-frontend-navigation-thumb.webp', w: 1600, h: 682, alt: 'Frontend navigation structure from the login page (MQTT broker connection) to the loading page, the monitoring dashboard and the history and settings pages, next to the MQTT Broker Connection login screen of the web app', caption: 'Frontend navigation: login with the MQTT broker connection, loading, dashboard, then history and settings, shown next to the login screen.' },
        { src: IMG + 'smart-kitchen-frontend-workflow.webp', thumb: IMG + 'smart-kitchen-frontend-workflow-thumb.webp', w: 894, h: 596, alt: 'Frontend workflow flowchart: the user opens the website, configures the MQTT connection, sees an error if it fails or moves on to loading and the real-time dashboard, opens history or settings, and requests data or sends commands through the REST API, the Node.js backend, the HiveMQ broker and the ESP32 to the sensors and actuators', caption: 'Frontend workflow: from the MQTT login and connection check to the dashboard, history and settings, with requests passing through the REST API, backend, broker and ESP32.' },
      ],
      links: [{ label: 'Watch on YouTube', href: 'https://www.youtube.com/watch?v=3GzRYDbVpXc&t=51s', icon: 'play' }],
    },
    {
      id: 'sehati',
      title: 'SEHATI — Healthy Food Ordering App',
      category: 'UI/UX & Mobile Product Design',
      meta: [
        ['Type', 'UI/UX & Mobile Product Design'],
        ['Audience', 'Busy, health-conscious professionals'],
        ['Deliverable', 'End-to-end mobile app design in Figma'],
        ['Year', '2026'],
      ],
      summary: 'A mobile application concept designed to simplify healthy meal ordering while helping users monitor daily nutrition and calorie intake.',
      objective: 'Give busy, health-conscious professionals a faster way to order healthy meals, addressing the time constraints of healthy meal preparation while tracking daily nutrition and calories.',
      processTitle: 'Design process',
      process: [
        ['Empathize', 'Human-centered research through empathy mapping to understand the time constraints around healthy meal preparation.'],
        ['Define', 'User personas that frame the needs of busy, health-conscious professionals.'],
        ['Design', 'Unified UI guidelines with a custom logo, vibrant color palette and clear typography, applied across every screen.'],
        ['Flow', 'An intuitive purchasing journey from calorie-filtered menu browsing to transparent checkout and live order tracking.'],
        ['Test', 'Screen-by-screen usability testing to optimize navigation predictability and component placement.'],
      ],
      extra: { title: 'Screens designed', chips: ['Splash & sign-in', 'Home', 'Shop', 'Activity & calories', 'Profile', 'Checkout', 'Order confirmation', 'Order tracking'] },
      tools: ['Figma', 'Design Thinking', 'Empathy Mapping', 'User Personas', 'Usability Testing'],
      features: [
        'Calorie-filtered menu browsing.',
        'Daily nutrition and calorie tracking.',
        'Transparent checkout.',
        'Live order tracking.',
      ],
      outcomes: [
        'An end-to-end mobile app design covering the full ordering journey.',
        'Cohesive UI guidelines with reusable navigation and icon components.',
        'An intuitive purchasing flow validated through usability testing.',
      ],
      images: [
        { src: IMG + 'sehati-ui-screens.webp', w: 987, h: 954, alt: 'SEHATI app screens designed in Figma: splash, home, shop, activity and profile pages, plus checkout, order confirmation and order tracking', caption: 'Figma screens and UI components: from splash screen to live order tracking.' },
      ],
      links: [{ label: 'Watch on YouTube', href: 'https://www.youtube.com/watch?v=UmydesjmxKk', icon: 'play' }],
    },
    {
      id: 'company-profile',
      title: 'Multimedia Company Profile',
      category: 'Interactive Web Design',
      meta: [
        ['Type', 'Interactive Web Design'],
        ['Industry', 'Mining & Community Development'],
        ['Subject', 'PT Pantang Mundur'],
        ['Deliverable', 'Responsive multimedia website'],
        ['Year', '2026'],
      ],
      summary: 'An interactive multimedia company profile website for PT Pantang Mundur, highlighting responsible mining practices and community development.',
      objective: 'Present responsible mining practices and their positive impact on local communities through a clean, engaging, environment-focused storytelling experience.',
      processTitle: 'Approach',
      process: [
        ['Visual identity', 'A clean and professional visual identity for an environmental and community-focused story.'],
        ['Responsive interface', 'A responsive, user-friendly interface for the company profile.'],
        ['Multimedia', 'Integrated video, audio, animation and image galleries into the storytelling experience.'],
        ['Optimization', 'Optimized performance, using secure and licensed media assets.'],
      ],
      extra: { title: 'Site structure', chips: ['About', 'Video profile', 'Benefits', 'Environment', 'Gallery', 'Ethics & safety', 'Contact'], note: 'Navigation as shown in the screenshots, which also include a background-music control.' },
      tools: ['Responsive Web Design', 'Video', 'Audio', 'Animation', 'Image Gallery'],
      features: [
        'Clean and professional visual identity.',
        'Interactive multimedia experience.',
        'Environmental and community-focused storytelling.',
        'Responsive and user-friendly interface.',
        'Integrated video, audio, animation and image gallery.',
      ],
      outcomes: [
        'A responsive company profile that presents responsible mining practices and community impact.',
        'Optimized performance with secure and licensed media assets.',
      ],
      images: [
        { src: IMG + 'company-profile-hero.webp', w: 1421, h: 716, alt: "Hero section of the PT Pantang Mundur company profile website with the headline 'Menambang dengan hati, membangun bersama alam' over a mining landscape", caption: 'Home: "Menambang dengan hati, membangun bersama alam" (Mining with heart, building together with nature).' },
        { src: IMG + 'company-profile-about.webp', w: 1137, h: 572, alt: 'About section of the PT Pantang Mundur website with a quarry photo, the company story and key figures', caption: 'About section with the company story and key figures.' },
      ],
      links: [],
    },
    {
      id: 'customer-activity',
      title: 'Customer Activity Prediction',
      category: 'Machine Learning & Data Analytics',
      meta: [
        ['Type', 'Machine Learning & Data Analytics'],
        ['Industry', 'E-commerce / Online Retail'],
        ['Deliverable', 'Classification model + interactive dashboard'],
        ['Team', 'Group project'],
        ['Year', '2026'],
      ],
      summary: 'A machine learning project analyzing online retail transaction patterns to predict customer activity and support data-driven marketing strategies.',
      objective: 'Predict online retail customer activity with a Decision Tree classifier, analyzing transaction patterns to identify at-risk customers and support data-driven marketing and retention strategies.',
      processTitle: 'Approach',
      process: [
        ['Data processing', 'Processed and analyzed a retail dataset of 541,909 transactions.'],
        ['Feature engineering', 'Engineered RFM (Recency, Frequency, Monetary) features to evaluate customer behavior and purchasing patterns.'],
        ['Modeling', 'Trained a carefully optimized Decision Tree classification model to predict customer activity.'],
        ['Dashboard', 'Designed an interactive web dashboard to visualize model performance, feature importance and customer distribution.'],
        ['Insights', 'Formulated strategic business insights for targeted marketing interventions.'],
      ],
      extra: { title: 'Key figures', figures: [['541,909', 'transactions analyzed'], ['94.47%', 'reported prediction accuracy'], ['3', 'RFM features engineered']] },
      tools: ['Machine Learning', 'Decision Tree', 'RFM Analysis', 'Data Visualization', 'Interactive Dashboard'],
      features: [
        'RFM feature engineering (Recency, Frequency, Monetary).',
        'Decision Tree classification of customer activity.',
        'Dashboard views for a model overview and a customer simulator.',
        'Charts for target class distribution and feature importance.',
      ],
      outcomes: [
        'Reported prediction accuracy of 94.47%.',
        "Identified 'Frequency' as the most dominant factor influencing customer engagement.",
        'Recommended targeted interventions such as cashback and vouchers for inactive customers.',
      ],
      images: [
        { src: IMG + 'customer-activity-dashboard.webp', w: 966, h: 480, alt: 'Retail Analytics dashboard with model accuracy, total customers, RFM features, target class distribution and decision tree feature importance', caption: 'Retail Analytics dashboard: model overview, RFM summary, class distribution and feature importance.' },
      ],
      links: [],
    },
    {
      id: 'ai-copyright',
      title: 'AI Copyright Ethics',
      category: 'Academic Research & Policy Analysis',
      meta: [
        ['Type', 'Academic Research & Policy Analysis'],
        ['Field', 'Artificial Intelligence & Information Systems'],
        ['Publication', 'Open-access article'],
        ['Authorship', 'Co-authored'],
        ['Year', '2026'],
      ],
      summary: 'An academic research project exploring ethical and regulatory issues surrounding generative AI copyright disputes.',
      objective: 'Move beyond legal liability to evaluate the core ethical issues in generative AI copyright disputes: autonomy, distributive justice, transparency and accountability.',
      processTitle: 'Research approach',
      process: [
        ['Case analysis', 'A case-based analysis of major AI copyright lawsuits across the US, UK and EU to identify stakeholder impacts and ethical deficits.'],
        ['Framework review', 'Evaluated AI training practices against legal doctrines and international frameworks, including the EU AI Act, OECD AI Principles and UNESCO recommendations.'],
        ['Ethical lens', 'Examined autonomy, distributive justice, transparency and accountability.'],
        ['Recommendations', 'Concluded with five actionable recommendations for responsible AI development.'],
      ],
      extra: {
        title: 'Publication',
        text: 'Published as an open-access article in the Ethical Recommendation Book: Learning from Real Cases in Information Systems and Digital Technology (Institut Teknologi PLN).',
        chips: ['Authors Guild v. OpenAI', 'The New York Times Co. v. Microsoft Corp.', 'Getty Images v. Stability AI', 'Bartz v. Anthropic'],
        note: 'Cases referenced in the article introduction.',
      },
      tools: ['Case-Based Analysis', 'Policy Analysis', 'AI Ethics', 'EU AI Act', 'OECD AI Principles', 'UNESCO Recommendations'],
      featuresTitle: 'Focus areas',
      features: [
        'AI copyright cases across the US, UK and EU.',
        'Legal and ethical frameworks.',
        'Transparency.',
        'Accountability.',
        'Responsible AI development.',
      ],
      outcomesTitle: 'Selected recommendations',
      outcomes: [
        'Mandatory training-data transparency, so creators can identify whether their work was used by AI developers.',
        'Collective licensing schemes and interoperable rights-reservation systems to secure fair compensation for creators.',
        'Independent third-party audits of AI training datasets and model outputs to enforce accountability.',
      ],
      images: [
        { src: IMG + 'ai-copyright-article.webp', w: 828, h: 1172, alt: "Opening page of the article in ITPLN's Ethical Recommendation Book, introducing generative AI copyright lawsuits", caption: 'Article introduction in the Ethical Recommendation Book (open access).' },
      ],
      links: [{ label: 'View on ResearchGate', href: 'https://www.researchgate.net/publication/410722305_Judul_Artikel_Final', icon: 'file' }],
    },
    {
      id: 'suara-warga',
      title: 'Suara Warga',
      subtitle: 'Web-Based Community Complaint Application',
      category: 'Full-Stack Web Development',
      meta: [
        ['Type', 'Full-Stack Web Development'],
        ['Industry', 'Public Service & Community Development'],
        ['Deliverable', 'Deployed web application'],
        ['Year', '2026'],
      ],
      summary: 'A web-based public complaint application designed to improve public service accessibility and complaint monitoring.',
      objective: 'Facilitate public complaints efficiently and transparently, with real-time complaint status monitoring and a centralized admin dashboard, built to support SDG 1 (No Poverty) and SDG 2 (Zero Hunger) by improving access to essential public services and monitoring food aid distribution.',
      processTitle: 'How it was built',
      process: [
        ['Architecture', 'A client-server architecture with role-based access and dedicated dashboards for citizens and administrators.'],
        ['Front end', 'A responsive UI built with HTML, CSS, JavaScript and Bootstrap.'],
        ['Back end', 'Server-side logic in native PHP, with relational data managed in MySQL.'],
        ['Maps & data', 'Leaflet and OpenStreetMap let users pin accurate coordinates for complaints; Chart.js visualizes complaint statistics, trends and service ratings.'],
        ['Deployment', 'Deployed for online public access via InfinityFree hosting.'],
      ],
      tools: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Native PHP', 'MySQL', 'Leaflet', 'OpenStreetMap', 'Chart.js'],
      features: [
        'Citizen dashboard to create and follow complaints.',
        'Administrator dashboard with complaint statistics.',
        'Role-based access.',
        'GIS mapping with pinned complaint locations.',
        'Complaint status tracking.',
        'Data visualization with Chart.js.',
      ],
      outcomes: [
        'Successfully deployed for online public access.',
        'Real-time monitoring of complaint statuses through a centralized admin dashboard.',
        'Designed to support SDG 1 and SDG 2 by improving access to essential public services.',
      ],
      images: [
        { src: IMG + 'suara-warga-citizen.webp', w: 1220, h: 687, alt: 'Suara Warga citizen dashboard on a laptop and a phone, showing complaint status cards and recent complaints', caption: 'Citizen dashboard on desktop and mobile.' },
        { src: IMG + 'suara-warga-admin.webp', w: 1214, h: 629, alt: 'Suara Warga admin dashboard on a laptop and a phone, showing complaint totals, categories, status and service rating', caption: 'Administrator dashboard on desktop and mobile.' },
      ],
      // The portfolio mockup shows https://suarawarga.site.je — it did not respond when checked
      // on 6 Dec 2026. Once it is online again, enable the button with:
      // links: [{ label: 'Visit live site', href: 'https://suarawarga.site.je' }],
      links: [],
    },
  ];

  /* ------------------------------------------------------------------------
     Motion preference (pause button in the marquee band)
     ------------------------------------------------------------------------ */
  const motionHooks = [];
  const motionBtn = $('[data-motion-toggle]');
  function setMotionPaused(paused, persist = true) {
    root.classList.toggle('motion-paused', paused);
    if (motionBtn) {
      motionBtn.setAttribute('aria-pressed', String(paused));
      $('[data-icon-pause]', motionBtn).hidden = paused;
      $('[data-icon-play]', motionBtn).hidden = !paused;
    }
    motionHooks.forEach((hook) => (paused ? hook.stop() : hook.start()));
    if (persist) {
      try { localStorage.setItem('ah-motion', paused ? 'paused' : 'on'); } catch (e) { /* storage unavailable */ }
    }
  }
  try { if (localStorage.getItem('ah-motion') === 'paused') setMotionPaused(true, false); } catch (e) { /* ignore */ }
  motionBtn?.addEventListener('click', () => setMotionPaused(!root.classList.contains('motion-paused')));

  /* ------------------------------------------------------------------------
     Hero entrance — wait for fonts so lines don't jump
     ------------------------------------------------------------------------ */
  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise((resolve) => setTimeout(resolve, 900))])
    .then(() => requestAnimationFrame(() => root.classList.add('is-loaded')));

  /* ------------------------------------------------------------------------
     Header: scrolled state, hide on scroll down, active section
     ------------------------------------------------------------------------ */
  const header = $('[data-header]');
  const navLinks = $$('[data-nav-link]');
  const sections = $$('[data-section]');
  const toTop = $('[data-to-top]');
  const toTopRing = toTop ? $('.to-top__progress', toTop) : null;
  const RING = 2 * Math.PI * 24;
  if (toTopRing) toTopRing.style.strokeDasharray = String(RING);

  let lastY = window.scrollY;
  let ticking = false;

  function updateActiveNav() {
    const probe = window.innerHeight * 0.38;
    let current = 'home';
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= probe) current = section.dataset.section;
    });
    if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) current = 'contact';
    navLinks.forEach((link) => {
      const active = link.dataset.navLink === current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  function updateToTop(y) {
    if (!toTop) return;
    const max = root.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(y / max, 1) : 0;
    toTopRing.style.strokeDashoffset = String(RING * (1 - progress));
    toTop.classList.toggle('is-visible', y > 700);
  }

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 12);
    if (!root.classList.contains('menu-open') && !header.contains(document.activeElement)) {
      if (y > lastY + 6 && y > 520) root.classList.add('header-hidden');
      else if (y < lastY - 6 || y <= 520) root.classList.remove('header-hidden');
    }
    lastY = y;
    updateActiveNav();
    updateToTop(y);
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', () => requestAnimationFrame(onScroll));
  header.addEventListener('focusin', () => root.classList.remove('header-hidden'));
  onScroll();

  toTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: motionOK() ? 'smooth' : 'auto' });
    $('.brand')?.focus({ preventScroll: true });
  });

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  const menuBtn = $('.menu-toggle');
  const menu = $('#mobile-menu');
  const menuLabel = $('[data-menu-label]');
  const inertTargets = [$('main'), $('footer')];
  let menuTimer;

  function setMenu(open) {
    if (!menu || !menuBtn) return;
    clearTimeout(menuTimer);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuLabel.textContent = open ? 'Close menu' : 'Open menu';
    root.classList.toggle('menu-open', open);
    inertTargets.forEach((el) => { if (el) el.inert = open; });
    if (open) {
      root.classList.remove('header-hidden');
      menu.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
    } else {
      menu.classList.remove('is-open');
      menuTimer = setTimeout(() => { menu.hidden = true; }, motionOK() ? 450 : 0);
    }
  }
  menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  menu?.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (event) => { if (event.matches) setMenu(false); });

  /* ------------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------------ */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !mqReduce.matches) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     Rotating focus text
     ------------------------------------------------------------------------ */
  const rotator = $('[data-rotator]');
  if (rotator) {
    const items = $$('.rotator__item', rotator);
    let index = 0;
    let timer = null;
    const step = () => {
      const prev = items[index];
      index = (index + 1) % items.length;
      const next = items[index];
      prev.classList.remove('is-active');
      prev.classList.add('is-leaving');
      next.classList.remove('is-leaving');
      next.classList.add('is-active');
      setTimeout(() => prev.classList.remove('is-leaving'), 750);
    };
    const start = () => { if (!timer && motionOK() && !document.hidden) timer = setInterval(step, 2800); };
    const stop = () => { clearInterval(timer); timer = null; };
    motionHooks.push({ start, stop });
    const focusLine = rotator.closest('.hero__focus');
    focusLine?.addEventListener('mouseenter', stop);
    focusLine?.addEventListener('mouseleave', start);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
  }

  /* ------------------------------------------------------------------------
     Count-up highlights
     ------------------------------------------------------------------------ */
  const counters = $$('[data-count]');
  function runCounter(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const padding = parseInt(el.dataset.pad || '0', 10);
    const format = (value) => {
      const text = value.toFixed(decimals);
      return padding ? text.padStart(padding, '0') : text;
    };
    if (!motionOK()) { el.textContent = format(target); return; }
    const duration = 1500;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = format(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  if (counters.length && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        counterObserver.unobserve(entry.target);
        setTimeout(() => runCounter(entry.target), 900);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Portrait: colour spotlight follows the cursor
     ------------------------------------------------------------------------ */
  const portrait = $('[data-portrait]');
  if (portrait && mqHover.matches) {
    const colour = $('.portrait__color', portrait);
    portrait.addEventListener('pointerenter', () => {
      if (!colour.getAttribute('src')) colour.src = colour.dataset.src;
      portrait.classList.add('is-lit');
    });
    portrait.addEventListener('pointermove', (event) => {
      const rect = portrait.getBoundingClientRect();
      portrait.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`);
      portrait.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`);
    });
    portrait.addEventListener('pointerleave', () => portrait.classList.remove('is-lit'));
  }

  /* ------------------------------------------------------------------------
     Spotlight cards
     ------------------------------------------------------------------------ */
  if (mqHover.matches) {
    $$('.spotlight').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--y', `${event.clientY - rect.top}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Project filters
     ------------------------------------------------------------------------ */
  const filterButtons = $$('[data-filter]');
  const projectList = $('[data-project-list]');
  const projectEls = projectList ? $$(':scope > .project', projectList) : [];
  const filterStatus = $('[data-filter-status]');
  const FILTER_LABELS = { all: 'All', uiux: 'UI/UX Design', web: 'Web Development', data: 'Data & AI', iot: 'IoT', research: 'Research' };

  projectEls.forEach((el, i) => { el.style.viewTransitionName = `project-${i + 1}`; });

  function applyFilter(key) {
    let visible = 0;
    let flip = false;
    projectEls.forEach((el) => {
      const categories = (el.dataset.category || '').split(/\s+/);
      const show = key === 'all' || categories.includes(key);
      el.hidden = !show;
      if (!show) return;
      visible += 1;
      el.classList.add('is-visible');
      $$('[data-reveal]', el).forEach((child) => child.classList.add('is-visible'));
      if (!el.classList.contains('project--featured')) {
        el.classList.toggle('is-flipped', flip);
        flip = !flip;
      }
    });
    if (filterStatus) {
      filterStatus.textContent = key === 'all'
        ? `Showing all ${visible} projects`
        : `Showing ${visible} of ${projectEls.length} · ${FILTER_LABELS[key]}`;
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      const run = () => applyFilter(button.dataset.filter);
      if (document.startViewTransition && motionOK()) document.startViewTransition(run);
      else run();
      const listTop = projectList.getBoundingClientRect().top;
      if (listTop < 0) {
        window.scrollTo({ top: window.scrollY + listTop - 170, behavior: motionOK() ? 'smooth' : 'auto' });
      }
    });
  });

  /* Citizen / admin view switch (Suara Warga) */
  $$('.media-switch').forEach((group) => {
    const figure = group.closest('figure');
    const buttons = $$('[data-switch]', group);
    const panels = $$('[data-switch-panel]', figure);
    buttons.forEach((button) => {
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
        panels.forEach((panel) => panel.classList.toggle('is-active', panel.dataset.switchPanel === button.dataset.switch));
      });
    });
  });

  /* ------------------------------------------------------------------------
     Case study dialog
     ------------------------------------------------------------------------ */
  const dialog = $('[data-case-dialog]');
  const caseContent = dialog ? $('[data-case-content]', dialog) : null;
  const caseScroll = dialog ? $('[data-case-scroll]', dialog) : null;
  const caseCounter = dialog ? $('[data-case-counter]', dialog) : null;
  let currentIndex = 0;
  let lastTrigger = null;
  let closing = false;

  const list = (items = []) => items.map((item) => `<li>${escapeHTML(item)}</li>`).join('');
  const tags = (items = []) => items.map((item) => `<li class="tag">${escapeHTML(item)}</li>`).join('');

  function renderExtra(extra) {
    if (!extra) return '';
    let body = '';
    if (extra.text) body += `<p>${escapeHTML(extra.text)}</p>`;
    if (extra.figures) {
      body += `<div class="case__figures">${extra.figures.map(([value, label]) => `<div><b>${escapeHTML(value)}</b><span>${escapeHTML(label)}</span></div>`).join('')}</div>`;
    }
    if (extra.chips) body += `<ul class="tags case__chips"${extra.text ? ' style="margin-top:1rem"' : ''}>${tags(extra.chips)}</ul>`;
    if (extra.note) body += `<p class="case__note">${escapeHTML(extra.note)}</p>`;
    return `<section class="case__block"><h3 class="case__h">${escapeHTML(extra.title)}</h3>${body}</section>`;
  }

  function renderCase(project, index) {
    const total = PROJECTS.length;
    const next = PROJECTS[(index + 1) % total];
    const first = project.images[0];
    const thumbs = project.images.length > 1
      ? `<div class="case__thumbs" role="group" aria-label="Project images">${project.images.map((image, i) => `
          <button class="case__thumb" type="button" data-thumb="${i}" aria-pressed="${i === 0}" aria-label="Show image ${i + 1} of ${project.images.length}">
            <img src="${image.thumb || image.src}" alt="" width="${image.thumb ? 320 : image.w}" height="${image.thumb ? 240 : image.h}" loading="lazy" decoding="async">
          </button>`).join('')}</div>`
      : '';
    const linkIcon = (name) => `<svg class="icon${name === 'play' ? ' icon--fill' : ''}" aria-hidden="true"><use href="#i-${escapeHTML(name)}"/></svg>`;
    const links = project.links && project.links.length
      ? `<div class="case__links">${project.links.map((link) => `<a class="btn btn--primary" href="${escapeHTML(link.href)}" target="_blank" rel="noopener">${link.icon ? linkIcon(link.icon) : ''}${escapeHTML(link.label)}${link.icon ? '' : linkIcon('arrow-up-right')}<span class="visually-hidden"> (opens in a new tab)</span></a>`).join('')}</div>`
      : '';

    return `
      <header class="case__hero">
        <p class="case__eyebrow"><span class="accent">${pad2(index + 1)}</span><span>${escapeHTML(project.category)}</span></p>
        <h2 class="case__title" id="case-title" tabindex="-1">${escapeHTML(project.title)}</h2>
        ${project.subtitle ? `<p class="case__subtitle">${escapeHTML(project.subtitle)}</p>` : ''}
        <p class="case__summary">${escapeHTML(project.summary)}</p>
        ${links}
        <dl class="case__meta">${project.meta.map(([label, value]) => `<div><dt>${escapeHTML(label)}</dt><dd>${escapeHTML(value)}</dd></div>`).join('')}</dl>
      </header>

      <div class="case__gallery">
        <figure class="case__figure">
          <img data-case-image src="${first.src}" alt="${escapeHTML(first.alt)}" width="${first.w}" height="${first.h}" decoding="async">
          <figcaption><span data-case-caption>${escapeHTML(first.caption)}</span><a class="case__full" data-case-full href="${first.src}" target="_blank" rel="noopener">Full size<svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"/></svg><span class="visually-hidden"> image (opens in a new tab)</span></a></figcaption>
        </figure>
        ${thumbs}
      </div>

      <div class="case__body">
        <div class="case__main">
          <section class="case__block">
            <h3 class="case__h">Objective</h3>
            <p>${escapeHTML(project.objective)}</p>
          </section>
          <section class="case__block">
            <h3 class="case__h">${escapeHTML(project.processTitle || 'Process')}</h3>
            <ol class="case__steps">${project.process.map(([title, text], i) => `
              <li><span class="case__step-num" aria-hidden="true">${pad2(i + 1)}</span><div><h4>${escapeHTML(title)}</h4><p>${escapeHTML(text)}</p></div></li>`).join('')}
            </ol>
          </section>
          ${renderExtra(project.extra)}
        </div>

        <aside class="case__aside" aria-label="Project details">
          <section class="case__card">
            <h3 class="case__h">Tools &amp; technologies</h3>
            <ul class="tags">${tags(project.tools)}</ul>
          </section>
          <section class="case__card">
            <h3 class="case__h">${escapeHTML(project.featuresTitle || 'Key features')}</h3>
            <ul class="case__list">${list(project.features)}</ul>
          </section>
          <section class="case__card case__card--accent">
            <h3 class="case__h">${escapeHTML(project.outcomesTitle || 'Outcomes')}</h3>
            <ul class="case__list">${list(project.outcomes)}</ul>
          </section>
        </aside>
      </div>

      <footer class="case__next">
        <button class="case__next-btn" type="button" data-case-goto="${next.id}">
          <span class="case__next-label">Next case study · ${pad2(((index + 1) % total) + 1)}</span>
          <span class="case__next-title">${escapeHTML(next.title)}</span>
          <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>
        </button>
      </footer>`;
  }

  function showCase(index, { focusTitle = false } = {}) {
    const total = PROJECTS.length;
    currentIndex = (index + total) % total;
    const project = PROJECTS[currentIndex];
    caseContent.innerHTML = renderCase(project, currentIndex);
    caseCounter.textContent = `${pad2(currentIndex + 1)} / ${pad2(total)}`;
    caseScroll.scrollTop = 0;
    try { history.replaceState(null, '', `#case-${project.id}`); } catch (e) { /* file:// or sandboxed */ }
    if (focusTitle) $('#case-title', caseContent)?.focus({ preventScroll: true });
  }

  function openCase(id, trigger) {
    if (!dialog) return;
    const index = PROJECTS.findIndex((p) => p.id === id);
    if (index < 0) return;
    if (!dialog.open) {
      lastTrigger = trigger || document.activeElement;
      showCase(index);
      dialog.classList.remove('is-closing');
      dialog.showModal();
      root.classList.add('modal-open');
      $('.cursor-bubble')?.classList.remove('is-active');
    } else {
      showCase(index, { focusTitle: true });
    }
  }

  function closeCase() {
    if (!dialog || !dialog.open || closing) return;
    if (!motionOK()) { dialog.close(); return; }
    closing = true;
    dialog.classList.add('is-closing');
    setTimeout(() => { dialog.close(); }, 300);
  }

  if (dialog) {
    dialog.addEventListener('close', () => {
      closing = false;
      dialog.classList.remove('is-closing');
      root.classList.remove('modal-open');
      try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) { /* ignore */ }
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
    });
    dialog.addEventListener('cancel', (event) => { event.preventDefault(); closeCase(); });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) { closeCase(); return; }
      const thumb = event.target.closest('[data-thumb]');
      if (thumb) {
        const image = PROJECTS[currentIndex].images[Number(thumb.dataset.thumb)];
        const img = $('[data-case-image]', dialog);
        img.src = image.src; img.alt = image.alt; img.width = image.w; img.height = image.h;
        img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
        $('[data-case-caption]', dialog).textContent = image.caption;
        $('[data-case-full]', dialog).href = image.src;
        $$('[data-thumb]', dialog).forEach((b) => b.setAttribute('aria-pressed', String(b === thumb)));
        thumb.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: motionOK() ? 'smooth' : 'auto' });
        return;
      }
      const goto = event.target.closest('[data-case-goto]');
      if (goto) openCase(goto.dataset.caseGoto);
    });
    $('[data-case-close]', dialog).addEventListener('click', closeCase);
    $('[data-case-prev]', dialog).addEventListener('click', () => showCase(currentIndex - 1));
    $('[data-case-next]', dialog).addEventListener('click', () => showCase(currentIndex + 1));
    dialog.addEventListener('keydown', (event) => {
      if (event.target.closest('input, textarea, select')) return;
      if (event.key === 'ArrowRight') showCase(currentIndex + 1);
      if (event.key === 'ArrowLeft') showCase(currentIndex - 1);
    });
  }

  // Open from any "View Case Study" button or by clicking a project image
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-case]');
    if (trigger) { event.preventDefault(); openCase(trigger.dataset.case, trigger); return; }
    if (event.target.closest('.media-switch')) return;
    const media = event.target.closest('[data-case-media]');
    if (media) {
      const button = $(`[data-case="${media.dataset.caseMedia}"]`, media.closest('.project'));
      openCase(media.dataset.caseMedia, button || media);
    }
  });

  // Deep link: #case-<id>
  const hashMatch = window.location.hash.match(/^#case-([\w-]+)$/);
  if (hashMatch) {
    document.getElementById(`work-${hashMatch[1]}`)?.scrollIntoView({ block: 'center' });
    openCase(hashMatch[1], $(`[data-case="${hashMatch[1]}"]`));
  }

  /* ------------------------------------------------------------------------
     Certificate viewer
     Each certificate links to its PDF; with JavaScript the link opens this
     viewer instead (modified clicks still open the PDF in a new tab).
     ------------------------------------------------------------------------ */
  const CERT_IMG = 'assets/images/certificates/';
  const CERT_PDF = 'assets/documents/certificates/';
  const IC_LAB = 'Intelligent Computing Laboratory, Fakultas Telematika Energi, Institut Teknologi PLN';
  const CERTS = [
    {
      id: 'mos-word', type: 'Certification', file: 'mos-word-2019-associate',
      title: 'Microsoft Office Specialist: Word 2019 Associate', issuer: 'Microsoft · Certiport',
      pages: [{ w: 1600, h: 1237 }],
      meta: [['Date of achievement', '26 February 2025'], ['Verification code', 'wLEhz-Fasd']],
      note: 'Enter the verification code at verify.certiport.com to check this certification.',
      verify: { label: 'Verify on Certiport', href: 'https://verify.certiport.com' },
    },
    {
      id: 'karirnex-bootcamp', type: 'Bootcamp', file: 'karirnex-bootcamp-data-analyst',
      title: 'Bootcamp Data Analyst', issuer: 'KarirNex by PT Ebiz Karisma Internasional',
      pages: [{ w: 1600, h: 1133 }, { w: 1600, h: 1133, suffix: '-p2', caption: 'Page 2 · Training materials' }],
      meta: [
        ['Sessions', '2, 4, 7 & 9 September 2026'],
        ['Format', 'Online (Zoom)'],
        ['Predicate', 'Expert'],
        ['Duration', '15 hours: 12 hours of training and a 3-hour mini project'],
        ['Certificate no.', '136/B-7/26DA7/KRX/IX/2026'],
        ['Valid until', '9 September 2027'],
      ],
      topics: ['Intro to data analytics', 'Data formatting & cleansing', 'Systematic data analysis', 'Google BigQuery & SQL', 'Google Colab & Python', 'Power BI dashboards'],
      verify: { label: 'Verify on KarirNex', href: 'https://karirnex.com/c/unUAn45' },
    },
    {
      id: 'ic-vision-workshop', type: 'Workshop', file: 'itpln-ic-workshop-ai-vision-apps',
      title: 'Real-Time Visual Intelligence Systems: Building AI-Powered Vision Apps with Python & Streamlit', issuer: IC_LAB,
      pages: [{ w: 1600, h: 1132 }],
      meta: [['Role', 'Participant'], ['Workshop date', '17 May 2026'], ['Certificate no.', '064/WS/IC.FTEN/V/2026']],
    },
    {
      id: 'ic-chatbot-workshop', type: 'Workshop', file: 'itpln-ic-workshop-ai-chatbots',
      title: 'AI for the Future: Crafting Smart Chatbots for Your Digital Partner', issuer: IC_LAB,
      pages: [{ w: 1600, h: 1131 }],
      meta: [['Role', 'Participant'], ['Date', '1 June 2025'], ['Certificate no.', '076/HS/IC.FTEN/V/2025']],
    },
    {
      id: 'uniten-summer-camp', type: 'International Programme', file: 'uniten-energy-adventure-summer-camp',
      title: 'UNITEN Energy Adventure Summer Camp', issuer: 'Universiti Tenaga Nasional (UNITEN), Malaysia',
      pages: [{ w: 1100, h: 1556 }],
      meta: [['Certificate', 'Certificate of Participation'], ['Programme dates', '21 July – 6 August 2026'], ['Serial no.', '26/08/0003']],
    },
    {
      id: 'myskill-excel', type: 'Short Class', file: 'myskill-excel-lookup-functions',
      title: 'Index Match, VLOOKUP and HLOOKUP in MS Excel', issuer: 'MySkill · Microsoft Excel short class',
      pages: [{ w: 1600, h: 900 }],
      meta: [['Completed', '12 August 2026'], ['Certificate no.', '337027/EXL/LM/8/2026']],
    },
    {
      id: 'myskill-ux', type: 'Short Class', file: 'myskill-intro-to-ux-research',
      title: 'Introduction to UX Research', issuer: 'MySkill · UI/UX Research and Design short class',
      pages: [{ w: 1600, h: 900 }],
      meta: [['Completed', '9 September 2026'], ['Certificate no.', '341492/UIX/LM/09/2026']],
    },
    {
      id: 'myskill-ielts', type: 'Short Class', file: 'myskill-ielts-test-preparation',
      title: 'IELTS Test Preparation', issuer: 'MySkill · Scholarship short class',
      pages: [{ w: 1600, h: 900 }],
      meta: [['Completed', '15 September 2026'], ['Certificate no.', '343774/TFL/LM/9/2026']],
    },
  ];

  const certDialog = $('[data-cert-dialog]');
  const certContent = certDialog ? $('[data-cert-content]', certDialog) : null;
  const certScroll = certDialog ? $('[data-cert-scroll]', certDialog) : null;
  const certCounter = certDialog ? $('[data-cert-counter]', certDialog) : null;
  let certIndex = 0;
  let certTrigger = null;
  let certClosing = false;

  function renderCert(cert) {
    const pages = cert.pages.map((page, i) => `
      <figure class="cert-viewer__page">
        <img src="${CERT_IMG}${cert.file}${page.suffix || ''}.webp" width="${page.w}" height="${page.h}" decoding="async"
             alt="${escapeHTML(i === 0 ? `Certificate: ${cert.title}` : `${cert.title}, ${page.caption}`)}">
        ${page.caption ? `<figcaption>${escapeHTML(page.caption)}</figcaption>` : ''}
      </figure>`).join('');
    const topics = cert.topics
      ? `<div class="cert-viewer__block"><h3 class="case__h">Training materials</h3><ul class="tags">${tags(cert.topics)}</ul></div>`
      : '';
    const verify = cert.verify
      ? `<a class="btn btn--outline" href="${escapeHTML(cert.verify.href)}" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-shield"/></svg>${escapeHTML(cert.verify.label)}<span class="visually-hidden"> (opens in a new tab)</span></a>`
      : '';
    return `
      <div class="cert-viewer__layout">
        <div class="cert-viewer__pages">${pages}</div>
        <div class="cert-viewer__info">
          <span class="cert__type">${escapeHTML(cert.type)}</span>
          <h2 class="cert-viewer__title" id="cert-title" tabindex="-1">${escapeHTML(cert.title)}</h2>
          <p class="cert-viewer__issuer">${escapeHTML(cert.issuer)}</p>
          <dl class="cert-viewer__meta">${cert.meta.map(([label, value]) => `<div><dt>${escapeHTML(label)}</dt><dd>${escapeHTML(value)}</dd></div>`).join('')}</dl>
          ${topics}
          ${cert.note ? `<p class="cert-viewer__note">${escapeHTML(cert.note)}</p>` : ''}
          <div class="cert-viewer__actions">
            <a class="btn btn--primary" href="${CERT_PDF}${cert.file}.pdf" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-file"/></svg>Open PDF<span class="visually-hidden"> (opens in a new tab)</span></a>
            ${verify}
          </div>
        </div>
      </div>`;
  }

  function showCert(index, { focusTitle = false } = {}) {
    const total = CERTS.length;
    certIndex = (index + total) % total;
    certContent.innerHTML = renderCert(CERTS[certIndex]);
    certCounter.textContent = `${pad2(certIndex + 1)} / ${pad2(total)}`;
    certScroll.scrollTop = 0;
    if (focusTitle) $('#cert-title', certContent)?.focus({ preventScroll: true });
  }

  function openCert(id, trigger) {
    if (!certDialog) return false;
    const index = CERTS.findIndex((c) => c.id === id);
    if (index < 0) return false;
    if (!certDialog.open) {
      certTrigger = trigger || document.activeElement;
      showCert(index);
      certDialog.classList.remove('is-closing');
      certDialog.showModal();
      root.classList.add('modal-open');
    } else {
      showCert(index, { focusTitle: true });
    }
    return true;
  }

  function closeCert() {
    if (!certDialog || !certDialog.open || certClosing) return;
    if (!motionOK()) { certDialog.close(); return; }
    certClosing = true;
    certDialog.classList.add('is-closing');
    setTimeout(() => { certDialog.close(); }, 300);
  }

  if (certDialog) {
    $$('a[data-cert]').forEach((link) => link.setAttribute('aria-haspopup', 'dialog'));
    certDialog.addEventListener('close', () => {
      certClosing = false;
      certDialog.classList.remove('is-closing');
      root.classList.remove('modal-open');
      // Thumbnails are not focusable: return focus to the matching link in the same card
      let target = certTrigger;
      if (target && !target.matches('a[href], button')) {
        target = (target.closest('.cert') || document).querySelector(`a[data-cert="${target.dataset.cert}"]`);
      }
      if (target && document.contains(target)) target.focus({ preventScroll: true });
    });
    certDialog.addEventListener('cancel', (event) => { event.preventDefault(); closeCert(); });
    certDialog.addEventListener('click', (event) => { if (event.target === certDialog) closeCert(); });
    $('[data-cert-close]', certDialog).addEventListener('click', closeCert);
    $('[data-cert-prev]', certDialog).addEventListener('click', () => showCert(certIndex - 1));
    $('[data-cert-next]', certDialog).addEventListener('click', () => showCert(certIndex + 1));
    certDialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') showCert(certIndex + 1);
      if (event.key === 'ArrowLeft') showCert(certIndex - 1);
    });

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-cert]');
      if (!trigger || event.defaultPrevented) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (openCert(trigger.dataset.cert, trigger)) event.preventDefault();
    });
  }

  /* ------------------------------------------------------------------------
     Cursor bubble over project media (fine pointers only)
     ------------------------------------------------------------------------ */
  const bubble = $('.cursor-bubble');
  if (bubble && mqHover.matches) {
    const label = $('[data-cursor-label]', bubble);
    let x = window.innerWidth / 2; let y = window.innerHeight / 2;
    let tx = x; let ty = y;
    let raf = null;
    let active = false;
    const loop = () => {
      const ease = motionOK() ? 0.2 : 1;
      x += (tx - x) * ease; y += (ty - y) * ease;
      bubble.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (active || Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) raf = requestAnimationFrame(loop);
      else raf = null;
    };
    window.addEventListener('pointermove', (event) => {
      tx = event.clientX; ty = event.clientY;
      if (!active && !raf) { x = tx; y = ty; }
      if (active && !raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    $$('[data-cursor]').forEach((el) => {
      el.addEventListener('pointerenter', (event) => {
        if (event.target.closest && event.target.closest('.media-switch')) return;
        label.textContent = el.dataset.cursor || 'View';
        active = true;
        bubble.classList.add('is-active');
        if (!raf) raf = requestAnimationFrame(loop);
      });
      el.addEventListener('pointerleave', () => { active = false; bubble.classList.remove('is-active'); });
      el.addEventListener('pointerover', (event) => {
        const overSwitch = !!event.target.closest('.media-switch');
        bubble.classList.toggle('is-active', !overSwitch && active);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Copy email + toast
     ------------------------------------------------------------------------ */
  const toast = $('[data-toast]');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }
  $$('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const text = button.dataset.copy;
      let copied = false;
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (e) {
        const field = document.createElement('textarea');
        field.value = text;
        field.setAttribute('readonly', '');
        field.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
        document.body.appendChild(field);
        field.select();
        try { copied = document.execCommand('copy'); } catch (err) { copied = false; }
        field.remove();
      }
      showToast(copied ? 'Email address copied to clipboard' : `Email: ${text}`);
    });
  });

  /* ------------------------------------------------------------------------
     Local time in Jakarta
     ------------------------------------------------------------------------ */
  const timeEls = $$('[data-local-time]');
  if (timeEls.length) {
    const formatter = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Jakarta' });
    const tick = () => {
      const value = formatter.format(new Date());
      timeEls.forEach((el) => { el.textContent = value; el.setAttribute('datetime', value); });
    };
    tick();
    setInterval(tick, 20000);
  }
})();
