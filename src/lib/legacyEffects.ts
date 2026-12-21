// Lightweight, dependency-free replacements for the legacy jQuery template
// behaviours (WOW.js scroll-reveal + jarallax parallax). These let us drop the
// 1.5MB plugins.js / designesia.js bundle while keeping the exact same markup,
// CSS animation classes (animate.css lives in plugins.css) and visual result.

// Scroll reveal, mirrors `new WOW().init()` (boxClass "wow", animateClass
// "animated", reads data-wow-delay / data-wow-duration). Uses a scroll-based
// check (the same technique WOW.js uses) for robustness.
const revealEls: HTMLElement[] = [];
let revealBound = false;
let revealTicking = false;

function revealCheck() {
  revealTicking = false;
  const vh = window.innerHeight;
  for (let i = revealEls.length - 1; i >= 0; i--) {
    const el = revealEls[i];
    const rect = el.getBoundingClientRect();
    // Reveal once the element's top reaches (slightly before) the viewport
    // bottom. We deliberately do NOT require rect.bottom > 0 so that anything
    // scrolled fully past is still revealed (never left stuck-hidden).
    if (rect.top < vh * 0.95) {
      const delay = el.getAttribute('data-wow-delay');
      const duration = el.getAttribute('data-wow-duration');
      if (delay) el.style.animationDelay = delay;
      if (duration) el.style.animationDuration = duration;
      el.style.visibility = 'visible';
      el.classList.add('animated');
      revealEls.splice(i, 1);
    }
  }
}

function onRevealScroll() {
  if (revealTicking) return;
  revealTicking = true;
  requestAnimationFrame(revealCheck);
}

export function initReveal() {
  if (typeof window === 'undefined') return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll<HTMLElement>('.wow').forEach((el) => {
    if (el.dataset.revealBound) return;
    el.dataset.revealBound = '1';
    if (reduce) {
      el.style.visibility = 'visible';
      return;
    }
    el.style.visibility = 'hidden'; // WOW.js hides until revealed
    revealEls.push(el);
  });
  if (!revealBound) {
    revealBound = true;
    window.addEventListener('scroll', onRevealScroll, { passive: true });
    window.addEventListener('resize', onRevealScroll);
  }
  revealCheck();
}

// Parallax, replacement for jarallax default ("scroll", speed 0.5) on
// `.jarallax` containers holding a `.jarallax-img`.
const parallaxEls: HTMLElement[] = [];
let parallaxBound = false;
let ticking = false;

function renderParallax() {
  ticking = false;
  const vh = window.innerHeight;
  for (const container of parallaxEls) {
    const img = container.querySelector<HTMLElement>('.jarallax-img');
    if (!img) continue;
    const rect = container.getBoundingClientRect();
    if (rect.bottom < -100 || rect.top > vh + 100) continue;
    // 0 as the element enters from the bottom -> 1 as it leaves the top.
    const progress = (vh - rect.top) / (vh + rect.height);
    const ty = (progress - 0.5) * 140; // ±70px, kept gap-free by the sizing below
    img.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
  }
}

function onParallaxScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(renderParallax);
}

export function initParallax() {
  if (typeof window === 'undefined') return;
  document.querySelectorAll<HTMLElement>('.jarallax').forEach((container) => {
    if (container.dataset.parallaxBound) return;
    container.dataset.parallaxBound = '1';
    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }
    container.style.zIndex = '0';
    container.style.overflow = 'hidden';
    const img = container.querySelector<HTMLElement>('.jarallax-img');
    if (img) {
      Object.assign(img.style, {
        position: 'absolute',
        top: '-70px',
        left: '0',
        width: '100%',
        height: 'calc(100% + 140px)',
        objectFit: 'cover',
        zIndex: '-1',
        willChange: 'transform',
      });
    }
    parallaxEls.push(container);
  });
  if (!parallaxBound) {
    parallaxBound = true;
    window.addEventListener('scroll', onParallaxScroll, { passive: true });
    window.addEventListener('resize', onParallaxScroll);
  }
  renderParallax();
}

export function initLegacyEffects() {
  initReveal();
  initParallax();
}
