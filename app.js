// ==========================================================
// M.JANAKIRAMAN — Immersive Animated Data Analyst Portfolio
// ==========================================================

const PROJECT_DETAILS = {
  'ai-trade-analysis': {
    title: 'Apex AI Trade Analysis',
    repo: 'janakiraman-arch/ai-trade-analysis',
    url: 'https://github.com/janakiraman-arch/ai-trade-analysis',
    category: 'Quantitative & Financial Data Analytics',
    overview:
      'A full-stack real-time crypto and equity market analytics dashboard powered by FastAPI (Python) and a Neon Glassmorphism Progressive Web App (PWA) frontend.',
    pipeline: [
      'Ingests live cryptocurrency pairs (BTC/USDT, ETH/USDT) via the CoinGecko REST API and equity market data via Yahoo Finance v8 without requiring API keys.',
      'Processes raw OHLC/price time-series inside analysis_engine.py to compute quantitative technical indicators: Relative Strength Index (RSI) and Moving Averages.',
      'Generates automated buy/sell/hold trade signals and serves JSON telemetry through FastAPI endpoints with GZipMiddleware and route-specific Cache-Control (no-store for /api/).',
      'Renders live market graphs, signal views, analytics views, and an AI Voice Assistant waveform UI on the client.'
    ],
    analystValue:
      'Demonstrates real-time API ETL, time-series feature engineering (RSI & Moving Averages), signal classification logic, and low-latency BI dashboard design.',
    files: 'main.py, analysis_engine.py, requirements.txt (FastAPI, Uvicorn, Requests), static/dashboard.html, static/sw.js, Dockerfile, render.yaml'
  },
  'attendance-app-render': {
    title: 'Smart Attendance System (Cloud & PWA)',
    repo: 'janakiraman-arch/attendance-app-render',
    url: 'https://github.com/janakiraman-arch/attendance-app-render',
    category: 'Computer Vision, SQLite & KPI Dashboard',
    overview:
      'Cloud-ready and PWA-enabled evolution of the AI Smart Attendance System combining automated face recognition, geolocation tracking, and a real-time analytics dashboard.',
    pipeline: [
      'Captures live camera frames and performs facial encoding/matching using OpenCV, face_recognition, and dlib (detectors.py).',
      'Captures browser/device latitude and longitude coordinates on every check-in via location_utils.py and the Geolocation API.',
      'Persists structured enrollment and check-in event records in SQLite (attendance.db) and aggregates real-time KPIs (total enrollments & daily check-in counts) for the dashboard.',
      'Includes Web Speech API Text-to-Speech feedback, PWA offline/install support, and multi-cloud configs for Render, Docker, Fly.io, Koyeb, and Railway.'
    ],
    analystValue:
      'Showcases automated event data collection, relational SQLite persistence, geospatial tagging, and operational KPI reporting in a production-ready web app.',
    files: 'attendance_app.py, main.py, detectors.py, location_utils.py, templates/, static/, Dockerfile, render.yaml, fly.toml, railway.toml'
  },
  'guardangel-safety-app': {
    title: 'GUARDANGEL Safety & SOS System',
    repo: 'janakiraman-arch/guardangel-safety-app',
    url: 'https://github.com/janakiraman-arch/guardangel-safety-app',
    category: 'Geospatial Telemetry & Automated Alerting',
    overview:
      'A full-stack Women Safety & Emergency SOS web application built with Node.js/Express and vanilla JavaScript, configured for Render deployment.',
    pipeline: [
      'Captures live GPS coordinates in the browser and plots real-time user location on an interactive Leaflet map.',
      'Exposes POST /api/send-sos on the Express backend (server.js) accepting user name, emergency message, GPS coordinates, and recipient emails.',
      'Dispatches emergency alert emails via Nodemailer/SMTP and logs alert timestamps and delivery status telemetry.',
      'Integrates Web Audio API emergency siren synthesis and voice recording for immediate situational response.'
    ],
    analystValue:
      'Highlights event-driven telemetry capture, geospatial coordinate visualization (Leaflet), structured payload validation, and automated notification logging.',
    files: 'server.js, package.json (express, cors, dotenv, nodemailer), public/index.html, public/app.js, public/style.css, render.yaml'
  },
  'smart-attendence': {
    title: 'Smart Attendance System (Core & Desktop Prototype)',
    repo: 'janakiraman-arch/smart-attendence',
    url: 'https://github.com/janakiraman-arch/smart-attendence',
    category: 'Foundational SQLite & Python Analytics Prototype',
    overview:
      'The original local/desktop Python, Flask, and SQLite implementation of the Smart Attendance System prior to cloud/PWA containerization.',
    pipeline: [
      'Establishes the core SQLite database (attendance.db) and Flask routes for face-recognition check-ins and real-time analytics views.',
      'Modularizes computer-vision detection (detectors.py), geolocation utilities (location_utils.py), and app configuration (config.py).',
      'Packages the web analytics interface into a native macOS desktop application using pywebview (desktop_app.py), with Nginx reverse-proxy readiness.'
    ],
    analystValue:
      'Demonstrates iterative engineering—building a clean local SQLite + Flask analytics core first, then scaling it into the cloud-native PWA in attendance-app-render.',
    files: 'attendance_app.py, main.py, desktop_app.py, detectors.py, location_utils.py, attendance.db, documentation.md'
  },
  'nexus-assistant': {
    title: 'Nexus – AI Personal Assistant',
    repo: 'Resume Featured Project (2026)',
    url: 'https://github.com/janakiraman-arch',
    category: 'AI Voice Interaction & Latency Telemetry',
    overview:
      'A full-stack AI personal assistant with real-time voice interaction and open-source LLM integration using Ollama and Flask.',
    pipeline: [
      'Integrates open-source LLMs via Ollama with a Python/Flask backend and real-time Voice API interaction.',
      'Implements live session tracking (time, date, response latency) to monitor and benchmark assistant performance.',
      'Adds local device-control capabilities for context-aware task execution beyond standard chatbot functionality.'
    ],
    analystValue:
      'Demonstrates operational telemetry logging (session timestamps and response latency tracking) alongside applied AI engineering.',
    files: 'Python, Flask, Ollama, Voice API'
  }
};

// 0. Boot Preloader
const preloader = document.getElementById('preloader');
if (preloader) {
  setTimeout(() => preloader.classList.add('done'), 750);
}

// 1. Scroll Progress & Cursor Glow
const scrollProgress = document.getElementById('scrollProgress');
const cursorGlow = document.getElementById('cursorGlow');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = `${pct}%`;
});

window.addEventListener('mousemove', (e) => {
  if (cursorGlow) {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  }
});

// 2. Spotlight & 3D Tilt & Magnetic Buttons (Desktop fine pointer)
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// 3. Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// 4. Role Typing Rotator
const roles = [
  'Entry-Level Data Analyst',
  'BCA Data Science (CGPA 7.64)',
  'Python · SQL · Power BI',
  'Machine Learning & BI Builder'
];
const roleTyped = document.getElementById('roleTyped');
let roleIdx = 0;
let charIdx = 0;
let deleting = false;

function tickRole() {
  if (!roleTyped) return;
  const current = roles[roleIdx];
  if (!deleting) {
    charIdx++;
    roleTyped.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(tickRole, 1800);
      return;
    }
    setTimeout(tickRole, 60);
  } else {
    charIdx--;
    roleTyped.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      setTimeout(tickRole, 300);
      return;
    }
    setTimeout(tickRole, 32);
  }
}
tickRole();

// 5. IntersectionObserver for Reveal, Counters, and Skill Bars
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');

      entry.target.querySelectorAll('.skill-fill').forEach((bar) => {
        const w = bar.getAttribute('data-width');
        if (w) bar.style.width = `${w}%`;
      });

      entry.target.querySelectorAll('.kpi-value[data-target]').forEach((el) => {
        if (el.dataset.animated) return;
        el.dataset.animated = 'true';
        const target = Number(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const duration = 1100;
        const start = performance.now();

        function step(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });

      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
document.querySelectorAll('.hero .kpi-value[data-target]').forEach((el) => {
  const target = Number(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / 1200, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = `${Math.round(target * eased)}${suffix}`;
    if (progress < 1) requestAnimationFrame(step);
  }
  setTimeout(() => requestAnimationFrame(step), 750);
});

// 6. Background Interactive Data Constellation Canvas
const bgCanvas = document.getElementById('bgCanvas');
const bgCtx = bgCanvas ? bgCanvas.getContext('2d') : null;
let nodes = [];
const mouse = { x: -9999, y: -9999 };

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

function resizeBg() {
  if (!bgCanvas) return;
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
  const count = Math.min(75, Math.floor((bgCanvas.width * bgCanvas.height) / 20000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    r: Math.random() * 2 + 1
  }));
}

function drawBg() {
  if (!bgCtx || !bgCanvas) return;
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    n.x += n.vx;
    n.y += n.vy;

    if (n.x < 0 || n.x > bgCanvas.width) n.vx *= -1;
    if (n.y < 0 || n.y > bgCanvas.height) n.vy *= -1;

    const dxM = mouse.x - n.x;
    const dyM = mouse.y - n.y;
    const distM = Math.hypot(dxM, dyM);
    if (distM < 160 && distM > 0) {
      n.x += dxM * 0.0045;
      n.y += dyM * 0.0045;
    }

    bgCtx.beginPath();
    bgCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    bgCtx.fillStyle = 'rgba(0, 240, 255, 0.58)';
    bgCtx.fill();

    for (let j = i + 1; j < nodes.length; j++) {
      const m = nodes[j];
      const dist = Math.hypot(n.x - m.x, n.y - m.y);
      if (dist < 135) {
        bgCtx.beginPath();
        bgCtx.moveTo(n.x, n.y);
        bgCtx.lineTo(m.x, m.y);
        bgCtx.strokeStyle = `rgba(0, 240, 255, ${(1 - dist / 135) * 0.17})`;
        bgCtx.lineWidth = 1;
        bgCtx.stroke();
      }
    }
  }
  requestAnimationFrame(drawBg);
}

resizeBg();
window.addEventListener('resize', resizeBg);
drawBg();

// 7. Hero Live Telemetry Streaming Chart
const heroCanvas = document.getElementById('heroChart');
const heroCtx = heroCanvas ? heroCanvas.getContext('2d') : null;
let heroPhase = 0;

function drawHeroChart() {
  if (!heroCtx || !heroCanvas) return;
  const w = heroCanvas.width;
  const h = heroCanvas.height;
  heroCtx.clearRect(0, 0, w, h);

  heroCtx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
  heroCtx.lineWidth = 1;
  for (let y = 30; y < h; y += 40) {
    heroCtx.beginPath();
    heroCtx.moveTo(0, y);
    heroCtx.lineTo(w, y);
    heroCtx.stroke();
  }

  heroCtx.beginPath();
  for (let x = 0; x <= w; x += 6) {
    const y = h * 0.52 + Math.sin(x * 0.025 + heroPhase) * 34 + Math.cos(x * 0.055 - heroPhase * 0.7) * 16;
    if (x === 0) heroCtx.moveTo(x, y);
    else heroCtx.lineTo(x, y);
  }
  heroCtx.strokeStyle = '#00f0ff';
  heroCtx.lineWidth = 2.5;
  heroCtx.stroke();

  heroCtx.lineTo(w, h);
  heroCtx.lineTo(0, h);
  heroCtx.closePath();
  const areaGrad = heroCtx.createLinearGradient(0, 0, 0, h);
  areaGrad.addColorStop(0, 'rgba(0, 240, 255, 0.16)');
  areaGrad.addColorStop(1, 'rgba(0, 240, 255, 0)');
  heroCtx.fillStyle = areaGrad;
  heroCtx.fill();

  heroCtx.beginPath();
  heroCtx.setLineDash([5, 5]);
  for (let x = 0; x <= w; x += 8) {
    const y = h * 0.52 + Math.sin(x * 0.02 + heroPhase - 0.6) * 24;
    if (x === 0) heroCtx.moveTo(x, y);
    else heroCtx.lineTo(x, y);
  }
  heroCtx.strokeStyle = '#8b5cf6';
  heroCtx.lineWidth = 2;
  heroCtx.stroke();
  heroCtx.setLineDash([]);

  heroPhase += 0.032;
  requestAnimationFrame(drawHeroChart);
}
drawHeroChart();

// 8. Animated Interactive Analytics Lab Chart
const labCanvas = document.getElementById('labCanvas');
const labCtx = labCanvas ? labCanvas.getContext('2d') : null;
const labStatBadge = document.getElementById('labStatBadge');
const labCaption = document.getElementById('labCaption');
let labMode = 'rsi';
let labAnimId = null;

function animateLabChart(mode) {
  if (!labCtx || !labCanvas) return;
  if (labAnimId) cancelAnimationFrame(labAnimId);
  const start = performance.now();
  const duration = 650;

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    renderLabChart(mode, eased);
    if (progress < 1) labAnimId = requestAnimationFrame(frame);
  }
  labAnimId = requestAnimationFrame(frame);
}

function renderLabChart(mode, progress = 1) {
  const w = labCanvas.width;
  const h = labCanvas.height;
  labCtx.clearRect(0, 0, w, h);

  labCtx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
  labCtx.lineWidth = 1;
  for (let y = 40; y < h; y += 50) {
    labCtx.beginPath();
    labCtx.moveTo(40, y);
    labCtx.lineTo(w - 20, y);
    labCtx.stroke();
  }

  if (mode === 'rsi') {
    const prices = [120, 128, 124, 136, 145, 140, 152, 164, 159, 174, 188, 183, 198, 210];
    const ma = [122, 125, 126, 130, 136, 139, 144, 150, 154, 161, 169, 174, 182, 191];
    drawLineSeries(prices, '#00f0ff', 110, 220, w, h, progress);
    drawLineSeries(ma, '#10b981', 110, 220, w, h, progress);
    labStatBadge.innerHTML = 'Signal: <strong>BULLISH CROSSOVER (RSI 62.4)</strong>';
    labCaption.innerHTML =
      'Simulating price series (cyan) vs. Moving Average (emerald) from FastAPI <code>analysis_engine.py</code> in <code>ai-trade-analysis</code>.';
  } else if (mode === 'attendance') {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const counts = [42, 48, 45, 51, 49, 34];
    const barW = 70;
    const gap = (w - 140) / days.length;

    days.forEach((day, idx) => {
      const x = 80 + idx * gap;
      const barH = (counts[idx] / 60) * (h - 90) * progress;
      const y = h - 45 - barH;

      const grad = labCtx.createLinearGradient(0, y, 0, h - 45);
      grad.addColorStop(0, '#00f0ff');
      grad.addColorStop(1, '#8b5cf6');
      labCtx.fillStyle = grad;
      labCtx.fillRect(x, y, barW, barH);

      labCtx.fillStyle = '#e2e8f0';
      labCtx.font = '13px JetBrains Mono, monospace';
      labCtx.fillText(Math.round(counts[idx] * progress), x + 24, y - 8);
      labCtx.fillStyle = '#94a3b8';
      labCtx.fillText(day, x + 22, h - 20);
    });

    labStatBadge.innerHTML = 'Avg Attendance: <strong>89.7% Daily Check-In</strong>';
    labCaption.innerHTML =
      'Simulated daily face-recognition check-in KPIs queried from SQLite <code>attendance.db</code> in <code>attendance-app-render</code>.';
  } else if (mode === 'stack') {
    const items = [
      { label: 'Python (Pandas / FastAPI / Flask)', pct: 92, color: '#00f0ff' },
      { label: 'SQL, MySQL & SQLite', pct: 89, color: '#10b981' },
      { label: 'Power BI, Matplotlib & Seaborn', pct: 90, color: '#8b5cf6' },
      { label: 'Scikit-learn, SHAP & OpenCV', pct: 85, color: '#f59e0b' }
    ];
    items.forEach((item, idx) => {
      const y = 48 + idx * 60;
      labCtx.fillStyle = '#e2e8f0';
      labCtx.font = '14px Inter, sans-serif';
      labCtx.fillText(item.label, 50, y);

      labCtx.fillStyle = 'rgba(255,255,255,0.06)';
      labCtx.fillRect(320, y - 14, w - 390, 18);

      labCtx.fillStyle = item.color;
      labCtx.fillRect(320, y - 14, ((w - 390) * item.pct * progress) / 100, 18);

      labCtx.fillStyle = '#cbd5e1';
      labCtx.font = '13px JetBrains Mono, monospace';
      labCtx.fillText(`${Math.round(item.pct * progress)}%`, w - 58, y);
    });

    labStatBadge.innerHTML = 'Profile: <strong>BCA Data Science + Besant Training</strong>';
    labCaption.innerHTML =
      'Core Data Analyst &amp; ML stack across resume training and 4 public repositories on <code>github.com/janakiraman-arch</code>.';
  }
}

function drawLineSeries(data, color, minV, maxV, w, h, progress) {
  const padX = 50;
  const padY = 35;
  const usableW = w - padX * 2;
  const usableH = h - padY * 2;
  const maxIndex = Math.max(1, Math.floor((data.length - 1) * progress));

  labCtx.beginPath();
  for (let i = 0; i <= maxIndex; i++) {
    const x = padX + (i / (data.length - 1)) * usableW;
    const y = padY + usableH - ((data[i] - minV) / (maxV - minV)) * usableH;
    if (i === 0) labCtx.moveTo(x, y);
    else labCtx.lineTo(x, y);
  }
  labCtx.strokeStyle = color;
  labCtx.lineWidth = 3;
  labCtx.stroke();

  for (let i = 0; i <= maxIndex; i++) {
    const x = padX + (i / (data.length - 1)) * usableW;
    const y = padY + usableH - ((data[i] - minV) / (maxV - minV)) * usableH;
    labCtx.beginPath();
    labCtx.arc(x, y, 4, 0, Math.PI * 2);
    labCtx.fillStyle = color;
    labCtx.fill();
  }
}

document.querySelectorAll('.lab-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.lab-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    labMode = tab.dataset.mode;
    animateLabChart(labMode);
  });
});
animateLabChart(labMode);

// 9. Skill & Project Filtering
function setupFilter(containerId, itemSelector) {
  const bar = document.getElementById(containerId);
  if (!bar) return;
  bar.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll(itemSelector).forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !match);
      });
    });
  });
}
setupFilter('skillFilters', '.skill-card');
setupFilter('projectFilters', '.project-card');

// 10. Project Deep-Dive Modal
const projectModal = document.getElementById('projectModal');
const projectModalBody = document.getElementById('projectModalBody');
const closeProjectModal = document.getElementById('closeProjectModal');

document.querySelectorAll('.explain-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.project;
    const data = PROJECT_DETAILS[key];
    if (!data) return;

    projectModalBody.innerHTML = `
      <span class="section-eyebrow">${data.category}</span>
      <h2 style="font-family: var(--font-display); margin: 6px 0;">${data.title}</h2>
      <p style="margin-bottom: 12px;"><code>${data.repo}</code></p>
      <p style="color: #cbd5e1;">${data.overview}</p>

      <div class="modal-section">
        <h4>End-to-End Data &amp; Engineering Pipeline</h4>
        <ul class="modal-list">
          ${data.pipeline.map((step) => `<li>${step}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-section">
        <h4>Data Analyst Perspective</h4>
        <p style="color: #cbd5e1;">${data.analystValue}</p>
      </div>

      <div class="modal-section">
        <h4>Key Repository Files</h4>
        <p style="color: var(--text-muted); font-size: 0.9rem;"><code>${data.files}</code></p>
      </div>

      <div style="margin-top: 22px; display: flex; gap: 12px; flex-wrap: wrap;">
        <a href="${data.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          Open Repository on GitHub &nearr;
        </a>
      </div>
    `;
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
  });
});

if (closeProjectModal) {
  closeProjectModal.addEventListener('click', () => {
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
  });
}

// 11. Resume Modal & Print
const resumeModal = document.getElementById('resumeModal');
const openResumeBtn = document.getElementById('openResumeBtn');
const heroResumeBtn = document.getElementById('heroResumeBtn');
const closeResumeModal = document.getElementById('closeResumeModal');
const printResumeBtn = document.getElementById('printResumeBtn');

function openResume() {
  resumeModal.classList.add('open');
  resumeModal.setAttribute('aria-hidden', 'false');
}

function closeResume() {
  resumeModal.classList.remove('open');
  resumeModal.setAttribute('aria-hidden', 'true');
}

if (openResumeBtn) openResumeBtn.addEventListener('click', openResume);
if (heroResumeBtn) heroResumeBtn.addEventListener('click', openResume);
if (closeResumeModal) closeResumeModal.addEventListener('click', closeResume);
if (printResumeBtn) printResumeBtn.addEventListener('click', () => window.print());

[projectModal, resumeModal].forEach((modal) => {
  if (!modal) return;
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }
  });
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    [projectModal, resumeModal].forEach((m) => {
      if (m) {
        m.classList.remove('open');
        m.setAttribute('aria-hidden', 'true');
      }
    });
  }
});

// 12. Copy GitHub URL & Contact Form
const copyGithubBtn = document.getElementById('copyGithubBtn');
if (copyGithubBtn) {
  copyGithubBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('https://github.com/janakiraman-arch');
      copyGithubBtn.innerHTML = '<strong>Copied!</strong>';
      setTimeout(() => {
        copyGithubBtn.innerHTML = '<span>Copy GitHub URL</span>';
      }, 1800);
    } catch {
      copyGithubBtn.innerHTML = '<strong>github.com/janakiraman-arch</strong>';
    }
  });
}

const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
if (contactForm && formFeedback) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    formFeedback.textContent = `Thank you, ${name}! Your message has been recorded for M.JANAKIRAMAN.`;
    contactForm.reset();
  });
}
