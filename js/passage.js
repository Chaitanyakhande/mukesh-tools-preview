// Photorealistic 6-Tool Studio Passage (Scroll, Drag & Pointer-Reactive 3D Tilt)
import { PASSAGE_TOOLS } from './data.js';
import { store } from './state.js';

const studioRail = document.getElementById('studioRail');
const studioViewport = document.getElementById('studioViewport');
const passageSelector = document.getElementById('passageSelector');

export function syncPassageUI() {
  const items = studioRail.querySelectorAll('.studio-item');
  items.forEach((el, i) => el.classList.toggle('active', i === store.selectedToolIdx));

  const itemW = items[0]?.offsetWidth || 320;
  const centerOffset = (PASSAGE_TOOLS.length - 1) / 2 - store.selectedToolIdx;
  studioRail.style.transform = `translateX(${centerOffset * itemW}px)`;

  const t = PASSAGE_TOOLS[store.selectedToolIdx];
  document.getElementById('inspectorName').textContent = t.name;
  document.getElementById('inspectorDesc').textContent = t.desc;

  passageSelector.innerHTML = PASSAGE_TOOLS.map((item, i) => `
    <button type="button" class="tool-tab ${i === store.selectedToolIdx ? 'active' : ''}" data-ti="${i}">${item.name.split(' ').slice(-2).join(' ')}</button>
  `).join('');

  passageSelector.querySelectorAll('.tool-tab').forEach((b) => {
    b.addEventListener('click', () => {
      store.selectedToolIdx = Number(b.getAttribute('data-ti'));
      store.manualLock = true;
      syncPassageUI();
    });
  });
}

export function initPassage(onExploreDivision) {
  studioRail.innerHTML = PASSAGE_TOOLS.map((t, i) => `
    <div class="studio-item ${i === store.selectedToolIdx ? 'active' : ''}" data-idx="${i}">
      <img src="${t.img}" alt="${t.name}" />
      <div class="tool-callout top-right"><span class="callout-dot"></span><span class="callout-rule"></span><span class="callout-text">${t.c1}</span></div>
      <div class="tool-callout bottom-left"><span class="callout-dot"></span><span class="callout-rule"></span><span class="callout-text">${t.c2}</span></div>
    </div>
  `).join('');

  studioRail.querySelectorAll('.studio-item').forEach((el) => {
    el.addEventListener('click', () => {
      store.selectedToolIdx = Number(el.getAttribute('data-idx'));
      store.manualLock = true;
      syncPassageUI();
    });
  });

  studioViewport.addEventListener('pointermove', (e) => {
    const activeImg = studioRail.querySelector('.studio-item.active img');
    if (!activeImg) return;
    const rect = studioViewport.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    activeImg.style.transform = `rotateY(${nx * 14}deg) rotateX(${-ny * 10}deg)`;
  });

  studioViewport.addEventListener('pointerleave', () => {
    const activeImg = studioRail.querySelector('.studio-item.active img');
    if (activeImg) activeImg.style.transform = '';
  });

  let dragStartX = null;
  studioViewport.addEventListener('pointerdown', (e) => { dragStartX = e.clientX; });
  window.addEventListener('pointerup', (e) => {
    if (dragStartX === null) return;
    const dx = e.clientX - dragStartX;
    dragStartX = null;
    if (Math.abs(dx) > 45) {
      store.selectedToolIdx = Math.max(0, Math.min(PASSAGE_TOOLS.length - 1, store.selectedToolIdx + (dx < 0 ? 1 : -1)));
      store.manualLock = true;
      syncPassageUI();
    }
  });

  document.getElementById('inspectorExploreBtn').addEventListener('click', () => {
    onExploreDivision(PASSAGE_TOOLS[store.selectedToolIdx].id);
  });

  syncPassageUI();
  window.addEventListener('resize', syncPassageUI);
}
