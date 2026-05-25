/* ─── DETECÇÃO TOUCH ─── */
const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
if (isTouch) {
  document.body.classList.add('touch-device');
}

/* ─── HAMBURGER MENU ─── */
function toggleMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const overlay   = document.getElementById('mobileNavOverlay');
  if (!hamburger || !mobileNav || !overlay) return;

  const isOpen = mobileNav.classList.toggle('open');
  overlay.classList.toggle('open', isOpen);
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  mobileNav.setAttribute('aria-hidden', !isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

/* Fecha menu com tecla Escape */
document.addEventListener('keydown', e => {
  const mobileNav = document.getElementById('mobileNav');
  if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('open')) {
    toggleMenu();
  }
});

/* ─── CURSOR (apenas em dispositivos não-touch) ─── */
const cur  = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

if (!isTouch && cur && ring) {
  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
  });

  (function animCursor() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    cur.style.left  = mx + 'px';
    cur.style.top   = my + 'px';
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animCursor);
  })();

  document.querySelectorAll('a, button, .tech-card, .project-card, .proj-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cur.style.width   = '20px';
      cur.style.height  = '20px';
      ring.style.width  = '56px';
      ring.style.height = '56px';
    });
    el.addEventListener('mouseleave', () => {
      cur.style.width   = '10px';
      cur.style.height  = '10px';
      ring.style.width  = '38px';
      ring.style.height = '38px';
    });
  });
}


/* ─── LOADER ─── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('gone');
  }, 1800);
});

/* ─── NAV SCROLL ─── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (nav) {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }
});

/* ─── SCROLL REVEAL ─── */
const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ─── PARTICLE CANVAS ─── */
const canvas = document.getElementById('particleCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null, radius: 140 };

  const resizeCanvas = () => {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
    initParticles();
  };

  window.addEventListener('resize', resizeCanvas);
  
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.radius = Math.random() * 1.5 + 1;
      this.color = Math.random() > 0.5 ? '#7c6bf5' : '#22d3ee';
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
      if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          let force = (mouse.radius - dist) / mouse.radius;
          this.x -= dx * force * 0.015;
          this.y -= dy * force * 0.015;
        }
      }
    }
  }

  function initParticles() {
    particles = [];
    const density = Math.min(Math.floor((canvas.width * canvas.height) / 14000), 70);
    for (let i = 0; i < density; i++) {
      particles.push(new Particle());
    }
  }

  function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        let dx = particles[a].x - particles[b].x;
        let dy = particles[a].y - particles[b].y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          let alpha = (110 - dist) / 110 * 0.12;
          ctx.strokeStyle = `rgba(124, 107, 245, ${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    connectParticles();
    requestAnimationFrame(animate);
  }

  // Inicializar
  resizeCanvas();
  animate();
}

/* ─── DADOS DOS PROJETOS ─── */
const projectsData = {
  'novadash': {
    title: 'NovaDash Analytics',
    status: 'live',
    statusLabel: 'Live',
    images: [
      /* Exemplo: 'https://i.imgur.com/SuaImagem1.png' */
    ],
    desc: 'Plataforma SaaS de analytics com dashboard em tempo real construída para e-commerces de médio porte. O maior desafio foi processar e renderizar grandes volumes de dados sem travar a UI — resolvido com virtualização de listas e WebSockets para updates incrementais.',
    challenges: [
      'Renderização de gráficos com +10k pontos de dados sem queda de FPS',
      'Sincronização em tempo real usando WebSocket com fallback para polling',
      'Design system próprio para manter consistência em 30+ componentes',
    ],
    results: [
      { val: '98', label: 'Perf. Score' },
      { val: '2.1s', label: 'LCP médio' },
      { val: '40+', label: 'Componentes' },
    ],
    techs: ['Next.js 14', 'TypeScript', 'Recharts', 'Prisma', 'TailwindCSS', 'WebSocket'],
    siteUrl: '#',
    githubUrl: '#',
    placeholderColor: '#7c6bf5',
  },
  'lumenstore': {
    title: 'LumenStore',
    status: 'live',
    statusLabel: 'Live',
    images: [],
    desc: 'E-commerce premium com foco em conversão e experiência de compra fluida. Checkout em 3 etapas com autopreenchimento, integração com Stripe e painel admin para gestão de pedidos e estoque em tempo real.',
    challenges: [
      'Checkout otimizado: redução de abandono com autofill e validação inline',
      'Integração Stripe com webhooks para atualização automática de pedidos',
      'Página de produto com imagens lazy e zoom sem biblioteca externa',
    ],
    results: [
      { val: '↑28%', label: 'Conversão' },
      { val: '1.8s', label: 'TTFB' },
      { val: '100', label: 'A11y Score' },
    ],
    techs: ['React', 'Node.js', 'Stripe', 'MongoDB', 'Express', 'TailwindCSS'],
    siteUrl: '#',
    githubUrl: '#',
    placeholderColor: '#22d3ee',
  },
  'flowcms': {
    title: 'FlowCMS',
    status: 'wip',
    statusLabel: 'Em desenvolvimento',
    images: [],
    desc: 'CMS headless com editor visual drag-and-drop para times de conteúdo não-técnicos. Interface pensada para reduzir o tempo de publicação de novos conteúdos de horas para minutos, com versionamento e preview em tempo real.',
    challenges: [
      'Editor drag-and-drop performático construído do zero com React DnD',
      'Preview ao vivo sincronizado com o editor via estado compartilhado',
      'Sistema de permissões granular por workspace e tipo de conteúdo',
    ],
    results: [
      { val: '-70%', label: 'Tempo publ.' },
      { val: '3', label: 'Workspaces' },
      { val: 'v0.8', label: 'Versão atual' },
    ],
    techs: ['Next.js', 'GraphQL', 'PostgreSQL', 'TailwindCSS', 'React DnD'],
    siteUrl: '#',
    githubUrl: '#',
    placeholderColor: '#a78bfa',
  },
};

/* Mapa de índice de botão → chave dos dados */
const cardKeys = ['novadash', 'lumenstore', 'flowcms'];

/* Vincula os botões "Ver Projeto" ao abrir o modal correspondente */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.proj-btn.primary').forEach((btn, i) => {
    const key = cardKeys[i];
    if (key) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(key);
      });
    }
  });
});

/* ─── CARROSSEL ─── */
let currentSlide = 0;
let totalSlides = 0;

function buildCarousel(images, placeholderColor) {
  const track = document.getElementById('carouselTrack');
  const dots = document.getElementById('carouselDots');
  track.innerHTML = '';
  dots.innerHTML = '';
  currentSlide = 0;

  const slides = images.length > 0 ? images : [null];
  totalSlides = slides.length;

  slides.forEach((src, i) => {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide';

    if (src) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = `Screenshot ${i + 1}`;
      slide.appendChild(img);
    } else {
      slide.innerHTML = `
        <div class="slide-placeholder">
          <svg viewBox="0 0 480 320" width="480" height="320" xmlns="http://www.w3.org/2000/svg">
            <rect width="480" height="320" fill="#08080f"/>
            <rect x="20" y="20" width="440" height="280" rx="12" fill="#0f0f1e" stroke="#1e1e30" stroke-width="1"/>
            <rect x="36" y="36" width="120" height="10" rx="3" fill="${placeholderColor}" opacity=".4"/>
            <rect x="36" y="56" width="200" height="18" rx="5" fill="#181826"/>
            <rect x="36" y="84" width="160" height="8" rx="2" fill="#141420"/>
            <rect x="36" y="100" width="180" height="8" rx="2" fill="#141420"/>
            <rect x="36" y="116" width="140" height="8" rx="2" fill="#141420"/>
            <rect x="36" y="144" width="240" height="120" rx="8" fill="#0a0a18" stroke="#1a1a2a" stroke-width="1"/>
            <circle cx="156" cy="204" r="30" fill="${placeholderColor}" opacity=".12"/>
            <circle cx="156" cy="204" r="18" fill="${placeholderColor}" opacity=".22"/>
            <text x="156" y="209" text-anchor="middle" fill="${placeholderColor}" font-size="11" font-weight="700" font-family="monospace">UI</text>
            <rect x="296" y="152" width="100" height="8" rx="2" fill="#1e1e2e"/>
            <rect x="296" y="168" width="70" height="6" rx="2" fill="#141420"/>
            <rect x="296" y="182" width="85" height="6" rx="2" fill="#141420"/>
            <rect x="296" y="198" width="60" height="6" rx="2" fill="#141420"/>
            <rect x="296" y="228" width="48" height="18" rx="9" fill="${placeholderColor}" opacity=".7"/>
            <rect x="36" y="278" width="80" height="8" rx="3" fill="${placeholderColor}" opacity=".3"/>
            <rect x="360" y="276" width="60" height="12" rx="6" fill="#1e1e2e" stroke="#2a2a3c" stroke-width="1"/>
          </svg>
        </div>`;
    }

    track.appendChild(slide);

    const dot = document.createElement('div');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dots.appendChild(dot);
  });

  updateCounter();
}

function goToSlide(n) {
  currentSlide = Math.max(0, Math.min(n, totalSlides - 1));
  document.getElementById('carouselTrack').style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.carousel-dot').forEach((d, i) =>
    d.classList.toggle('active', i === currentSlide)
  );
  updateCounter();
}

function slideCarousel(dir) { goToSlide(currentSlide + dir); }

function updateCounter() {
  document.getElementById('carouselCounter').textContent = `${currentSlide + 1} / ${totalSlides}`;
}

/* ─── MODAL OPEN / CLOSE ─── */
function openModal(key) {
  const d = projectsData[key];
  if (!d) return;

  buildCarousel(d.images, d.placeholderColor);

  const badge = document.getElementById('modalBadge');
  badge.className = 'modal-badge ' + d.status;
  document.getElementById('modalStatus').textContent = d.statusLabel;
  document.getElementById('modalTitle').textContent = d.title;
  document.getElementById('modalDesc').textContent = d.desc;

  document.getElementById('modalChallenges').innerHTML = d.challenges
    .map(c => `<div class="modal-challenge-item">${c}</div>`).join('');

  document.getElementById('modalResults').innerHTML = d.results
    .map(r => `
      <div class="modal-result-card">
        <div class="modal-result-val">${r.val}</div>
        <div class="modal-result-label">${r.label}</div>
      </div>`).join('');

  document.getElementById('modalTechs').innerHTML = d.techs
    .map(t => `<span class="modal-tech">${t}</span>`).join('');

  document.getElementById('modalLinkSite').href = d.siteUrl;
  document.getElementById('modalLinkGH').href = d.githubUrl;

  document.getElementById('projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('projectModal').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('projectModal')) closeModal();
}

/* Fechar com Escape + navegar carrossel com setas do teclado */
document.addEventListener('keydown', e => {
  const modalOpen = document.getElementById('projectModal').classList.contains('open');
  if (!modalOpen) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') slideCarousel(-1);
  if (e.key === 'ArrowRight') slideCarousel(1);
});
