/* ==========================================================================
   INTERACTIVE CANVAS BACKGROUND - DYNAMIC CONSTELLATION & 3D WAVE EFFECT
   ========================================================================== */

(function () {
  let canvas = document.getElementById('bg-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'bg-canvas';
    document.body.prepend(canvas);
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let width, height;
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };
  let cachedRGB = '40, 233, 140';

  // Read CSS variable only when theme changes rather than 60x/sec
  function refreshPrimaryColorRGB() {
    const style = getComputedStyle(document.documentElement);
    const rgb = style.getPropertyValue('--primary-rgb').trim();
    cachedRGB = rgb || '40, 233, 140';
  }

  const themeObserver = new MutationObserver(refreshPrimaryColorRGB);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['style', 'data-theme']
  });

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.radius = Math.random() * 2 + 1;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse repulsion/interaction effect
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 0 && dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 3;
          this.y -= (dy / dist) * force * 3;
        }
      }
    }

    draw(rgb) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${this.alpha})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = `rgba(${rgb}, 0.5)`;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function init() {
    resize();
    const count = Math.min(Math.floor((width * height) / 12000), 100);
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function connectParticles(rgb) {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          const opacity = (1 - dist / maxDist) * 0.25;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${rgb}, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isReducedMotion = motionQuery.matches;

  motionQuery.addEventListener('change', (e) => {
    isReducedMotion = e.matches;
    if (!isReducedMotion) {
      animate();
    }
  });

  function animate() {
    if (isReducedMotion) {
      // Draw a subtle static constellation once without looping
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => p.draw(cachedRGB));
      connectParticles(cachedRGB);
      return;
    }

    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.update();
      p.draw(cachedRGB);
    });

    connectParticles(cachedRGB);
    requestAnimationFrame(animate);
  }

  refreshPrimaryColorRGB();
  init();
  animate();
})();
