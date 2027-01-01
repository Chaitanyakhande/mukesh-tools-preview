// Morphing Product Range Mega Menu & Curtain Footer Scroll
import { DIVISIONS } from './data.js';
import { store } from './state.js';
import { selectRange, exploreDivisionInFinder } from './catalog.js';

export function initNavMenu() {
  const navRangeTrigger = document.getElementById('navRangeTrigger');
  const rangeMegaMenu = document.getElementById('rangeMegaMenu');
  const megaList = document.getElementById('megaList');
  const megaGlide = document.getElementById('megaGlide');
  const megaPreviewInner = document.getElementById('megaPreviewInner');
  let megaActiveIdx = 0;
  let megaCloseTimer = null;
  let megaMorphTimer = null;

  function updateMegaPreview(idx, animate = true) {
    megaActiveIdx = idx;
    const d = DIVISIONS[idx] || DIVISIONS[0];
    const items = megaList.querySelectorAll('.mega-item');
    items.forEach((el, i) => el.classList.toggle('active', i === idx));
    const activeEl = items[idx];
    if (activeEl) {
      megaGlide.style.transform = `translateY(${activeEl.offsetTop}px)`;
      megaGlide.style.height = `${activeEl.offsetHeight}px`;
    }
    const applyContent = () => {
      document.getElementById('megaPhoto').src = d.img;
      document.getElementById('megaPhoto').alt = d.name;
      document.getElementById('megaTitle').textContent = d.name;
      document.getElementById('megaDesc').textContent = d.desc;
    };
    if (!animate) { applyContent(); return; }
    clearTimeout(megaMorphTimer);
    megaPreviewInner.classList.add('morphing');
    megaMorphTimer = setTimeout(() => {
      applyContent();
      megaPreviewInner.classList.remove('morphing');
    }, 120);
  }

  function renderMegaMenu() {
    megaList.querySelectorAll('.mega-item').forEach((n) => n.remove());
    DIVISIONS.forEach((d, idx) => {
      const cnt = store.skus.filter((s) => s.category === d.id).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mega-item ${idx === megaActiveIdx ? 'active' : ''}`;
      btn.innerHTML = `<span class="mega-item-left"><span class="mega-num">${d.num}</span><span>${d.name}</span></span><span class="mega-cnt">${cnt > 0 ? cnt + ' SKUs' : 'On order'}</span>`;
      btn.addEventListener('mouseenter', () => { if (megaActiveIdx !== idx) updateMegaPreview(idx, true); });
      btn.addEventListener('focus', () => { if (megaActiveIdx !== idx) updateMegaPreview(idx, true); });
      btn.addEventListener('click', () => {
        closeMegaMenu();
        selectRange(d.id);
        exploreDivisionInFinder(d.id);
      });
      megaList.appendChild(btn);
    });
    requestAnimationFrame(() => updateMegaPreview(megaActiveIdx, false));
  }

  function openMegaMenu() {
    clearTimeout(megaCloseTimer);
    if (window.innerWidth <= 820) {
      document.getElementById('range').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    renderMegaMenu();
    rangeMegaMenu.classList.add('open');
    navRangeTrigger.setAttribute('aria-expanded', 'true');
  }

  function scheduleCloseMega() {
    clearTimeout(megaCloseTimer);
    megaCloseTimer = setTimeout(closeMegaMenu, 170);
  }

  function closeMegaMenu() {
    clearTimeout(megaCloseTimer);
    rangeMegaMenu.classList.remove('open');
    navRangeTrigger.setAttribute('aria-expanded', 'false');
  }

  navRangeTrigger.addEventListener('mouseenter', openMegaMenu);
  navRangeTrigger.addEventListener('mouseleave', scheduleCloseMega);
  navRangeTrigger.addEventListener('click', () => {
    if (rangeMegaMenu.classList.contains('open')) closeMegaMenu();
    else openMegaMenu();
  });
  rangeMegaMenu.addEventListener('mouseenter', () => clearTimeout(megaCloseTimer));
  rangeMegaMenu.addEventListener('mouseleave', scheduleCloseMega);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMegaMenu(); });
  document.addEventListener('click', (e) => {
    if (rangeMegaMenu.classList.contains('open') && !rangeMegaMenu.contains(e.target) && !navRangeTrigger.contains(e.target)) {
      closeMegaMenu();
    }
  });

  document.getElementById('megaGoBtn').addEventListener('click', () => {
    const d = DIVISIONS[megaActiveIdx] || DIVISIONS[0];
    closeMegaMenu();
    selectRange(d.id);
    exploreDivisionInFinder(d.id);
  });

  document.getElementById('megaAllBtn').addEventListener('click', () => {
    closeMegaMenu();
    document.getElementById('range').scrollIntoView({ behavior: 'smooth' });
  });

  const contactNavLink = document.querySelector('a.nav-link[href="#contact"]');
  if (contactNavLink) {
    contactNavLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
    });
  }
}
