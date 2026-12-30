// Animated Circular Light <-> Dark Mode Toggle (View Transitions API + Fallback)

export function initTheme() {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeRipple = document.getElementById('themeRipple');
  let currentTheme = 'light';
  let themeBusy = false;

  try {
    const saved = localStorage.getItem('mtc_v6_theme');
    if (saved === 'dark' || saved === 'light') currentTheme = saved;
  } catch (e) {}

  function applyTheme(t) {
    currentTheme = t;
    htmlEl.setAttribute('data-theme', t);
    try { localStorage.setItem('mtc_v6_theme', t); } catch (e) {}
  }

  applyTheme(currentTheme);

  const vtStyle = document.createElement('style');
  vtStyle.textContent = '::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal;}::view-transition-new(root){z-index:9999;}';
  document.head.appendChild(vtStyle);

  themeToggle.addEventListener('click', () => {
    if (themeBusy) return;
    const next = currentTheme === 'light' ? 'dark' : 'light';
    const r = themeToggle.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const maxR = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));

    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      themeBusy = true;
      const tr = document.startViewTransition(() => applyTheme(next));
      tr.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${cx}px ${cy}px)`, `circle(${maxR}px at ${cx}px ${cy}px)`] },
          { duration: 660, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(() => {});
      tr.finished.finally(() => { themeBusy = false; });
    } else {
      themeBusy = true;
      themeRipple.style.background = next === 'dark' ? '#0E1013' : '#F5F4F0';
      themeRipple.style.opacity = '0.92';
      themeRipple.style.transition = 'none';
      themeRipple.style.clipPath = `circle(0px at ${cx}px ${cy}px)`;
      void themeRipple.offsetWidth;
      themeRipple.style.transition = 'clip-path 0.6s cubic-bezier(0.22,1,0.36,1), opacity 0.4s ease';
      themeRipple.style.clipPath = `circle(${maxR}px at ${cx}px ${cy}px)`;
      setTimeout(() => { applyTheme(next); themeRipple.style.opacity = '0'; }, 280);
      setTimeout(() => { themeBusy = false; themeRipple.style.clipPath = 'none'; }, 700);
    }
  });
}
