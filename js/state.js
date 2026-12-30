// Shared Application State & LocalStorage Persistence
import { DIVISIONS, DEFAULT_SKUS, DEFAULT_HERO } from './data.js';

export const store = {
  skus: [...DEFAULT_SKUS],
  heroCopy: { ...DEFAULT_HERO },
  quoteCart: {},
  activeRangeId: DIVISIONS[0].id,
  activeCat: 'all',
  searchQ: '',
  finderMode: 'part',
  activeOp: 'all',
  activeMat: 'all',
  heroProgressTarget: 0,
  heroProgress: 0,
  selectedToolIdx: 0,
  manualLock: false
};

export function loadState() {
  try {
    const s = localStorage.getItem('mtc_v6s_skus');
    if (s) store.skus = JSON.parse(s);
    const h = localStorage.getItem('mtc_v6s_hero');
    if (h) store.heroCopy = JSON.parse(h);
    const q = localStorage.getItem('mtc_v6s_cart');
    if (q) store.quoteCart = JSON.parse(q);
  } catch (e) {}
}

export function saveState() {
  try {
    localStorage.setItem('mtc_v6s_skus', JSON.stringify(store.skus));
    localStorage.setItem('mtc_v6s_hero', JSON.stringify(store.heroCopy));
    localStorage.setItem('mtc_v6s_cart', JSON.stringify(store.quoteCart));
  } catch (e) {}
}
