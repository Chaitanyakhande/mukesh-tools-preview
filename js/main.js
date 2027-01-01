// Mukesh Tools — Application Entry Point & 60fps Scroll Loop
import { PASSAGE_TOOLS } from './data.js';
import { store, loadState } from './state.js';
import { initDrawers } from './ui.js';
import { initTheme } from './theme.js';
import { initHero, renderHeroCanvas } from './hero.js';
import { initPassage, syncPassageUI } from './passage.js';
import { initCatalog, exploreDivisionInFinder } from './catalog.js';
import { initNavMenu } from './nav-menu.js';

loadState();
initTheme();
initDrawers();
initHero();
initPassage(exploreDivisionInFinder);
initCatalog();
initNavMenu();

const navBar = document.getElementById('navBar');

function onScroll() {
  const y = window.scrollY;
  navBar.classList.toggle('scrolled', y > 20);

  const heroEl = document.getElementById('hero');
  const hMax = Math.max(1, heroEl.offsetHeight - window.innerHeight);
  store.heroProgressTarget = Math.min(1, Math.max(0, (y - heroEl.offsetTop) / hMax));

  const passEl = document.getElementById('passage');
  const pMax = Math.max(1, passEl.offsetHeight - window.innerHeight);
  const rawP = (y - passEl.offsetTop) / pMax;
  if (rawP > 0.02 && rawP < 0.98) {
    const autoIdx = Math.min(PASSAGE_TOOLS.length - 1, Math.max(0, Math.round(rawP * (PASSAGE_TOOLS.length - 1))));
    if (!store.manualLock && autoIdx !== store.selectedToolIdx) {
      store.selectedToolIdx = autoIdx;
      syncPassageUI();
    }
  } else {
    store.manualLock = false;
  }
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

function tick() {
  requestAnimationFrame(tick);
  store.heroProgress += (store.heroProgressTarget - store.heroProgress) * 0.1;
  renderHeroCanvas();
}
requestAnimationFrame(tick);
