// ── Canvas Particles ──
function initParticles() {
  const canvas = document.getElementById('canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], mouse = { x: 0, y: 0 };

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.size = Math.random() * 1.5 + 0.3;
      this.baseSpeedX = (Math.random() - 0.5) * 0.35;
      this.baseSpeedY = (Math.random() - 0.5) * 0.35;
      this.vx = this.baseSpeedX;
      this.vy = this.baseSpeedY;
      const r = Math.random();
      this.color = r < 0.5
        ? `rgba(124,58,237,${Math.random() * 0.6 + 0.2})`
        : `rgba(34,211,238,${Math.random() * 0.5 + 0.15})`;
      this.life = 0;
      this.maxLife = Math.random() * 400 + 200;
    }
    update() {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const force = (120 - dist) / 120 * 0.015;
        this.vx -= dx * force;
        this.vy -= dy * force;
      }
      this.vx += (this.baseSpeedX - this.vx) * 0.03;
      this.vy += (this.baseSpeedY - this.vy) * 0.03;
      this.x += this.vx;
      this.y += this.vy;
      this.life++;
      if (this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10 || this.life > this.maxLife) {
        this.reset();
      }
    }
    draw() {
      const progress = this.life / this.maxLife;
      const alpha = progress < 0.1 ? progress / 0.1 : progress > 0.85 ? (1 - progress) / 0.15 : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 100) {
          ctx.save();
          ctx.globalAlpha = (1 - d / 100) * 0.12;
          ctx.strokeStyle = '#7c3aed';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function init() {
    resize();
    const count = Math.min(Math.floor(W * H / 9000), 120);
    particles = Array.from({ length: count }, () => new Particle());
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', () => { resize(); });
  document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  init();
  loop();
}

// ── Navbar ──
function initNavbar() {
  const page = document.body.dataset.page;
  const nav = document.querySelector('.navbar');
  if (!nav) return;

  const pages = [
    { href: 'index.html', label: 'Ana Sayfa', id: 'home' },
    { href: 'about.html', label: 'Hakkımda', id: 'about' },
    { href: 'skills.html', label: 'Beceriler', id: 'skills' },
    { href: 'projects.html', label: 'Projeler', id: 'projects' },
    { href: 'contact.html', label: 'İletişim', id: 'contact' }
  ];

  const ul = nav.querySelector('.nav-links');
  if (ul) {
    ul.innerHTML = pages.map(p =>
      `<li><a href="${p.href}" class="${page === p.id ? 'active' : ''}">${p.label}</a></li>`
    ).join('');
  }

  const hamburger = nav.querySelector('.hamburger');
  if (hamburger && ul) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      ul.classList.toggle('open');
    });
    document.addEventListener('click', e => {
      if (!nav.contains(e.target)) {
        hamburger.classList.remove('open');
        ul.classList.remove('open');
      }
    });
  }

  // Scroll shrink
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      nav.style.padding = '0 2.5rem';
      nav.style.height = '60px';
    } else {
      nav.style.height = '68px';
    }
  });
}

// ── Scroll Animations ──
function initScrollAnimations() {
  const els = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => observer.observe(el));
}

// ── Toast ──
function showToast(message, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = `toast toast-${type} show`;
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── Typewriter ──
function typewriter(el, texts, speed = 80) {
  if (!el) return;
  let textIdx = 0, charIdx = 0, deleting = false;
  function tick() {
    const current = texts[textIdx];
    if (!deleting) {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) { deleting = true; setTimeout(tick, 2200); return; }
    } else {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) { deleting = false; textIdx = (textIdx + 1) % texts.length; }
    }
    setTimeout(tick, deleting ? speed / 2 : speed);
  }
  tick();
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initNavbar();
  initScrollAnimations();
});
