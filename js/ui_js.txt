// Shared Toast & Drawer Helpers
const backdrop = document.getElementById('drawerBackdrop');
const quoteDrawer = document.getElementById('quoteDrawer');
const cmsDrawer = document.getElementById('cmsDrawer');
const toast = document.getElementById('toast');

let toastTimer = null;

export function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

export function closeDrawers() {
  backdrop.classList.remove('open');
  quoteDrawer.classList.remove('open');
  cmsDrawer.classList.remove('open');
}

export function openDrawer(which) {
  backdrop.classList.add('open');
  quoteDrawer.classList.toggle('open', which === 'quote');
  cmsDrawer.classList.toggle('open', which === 'cms');
}

export function initDrawers() {
  backdrop.addEventListener('click', closeDrawers);
  document.getElementById('closeQuoteBtn').addEventListener('click', closeDrawers);
  document.getElementById('closeCmsBtn').addEventListener('click', closeDrawers);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawers();
  });
}
