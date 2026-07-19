document.getElementById('year').textContent = new Date().getFullYear();

const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ---- 3D tilt parallax for the hero diagram ----
const heroDiagram = document.getElementById('heroDiagram');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (heroDiagram && !reduceMotion) {
  const heroSection = document.querySelector('.hero');
  let targetX = 0, targetY = 0, currentX = 0, currentY = 0;
  const maxTilt = 9;

  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroDiagram.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    targetY = Math.max(-1, Math.min(1, dx)) * maxTilt;
    targetX = Math.max(-1, Math.min(1, dy)) * -maxTilt;
  });

  heroSection.addEventListener('mouseleave', () => {
    targetX = 0; targetY = 0;
  });

  function tick() {
    currentX += (targetX - currentX) * 0.07;
    currentY += (targetY - currentY) * 0.07;
    heroDiagram.style.transform = `rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg)`;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const copyBtn = document.getElementById('copyEmail');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('mcdaviesakwuebue@gmail.com');
      const original = copyBtn.textContent;
      copyBtn.textContent = 'Copied ✓';
      setTimeout(() => { copyBtn.textContent = original; }, 1800);
    } catch (e) {
      window.location.href = 'mailto:mcdaviesakwuebue@gmail.com';
    }
  });
}
