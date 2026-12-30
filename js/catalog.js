// 8-Division Product Index, Part & Application Finder, Quote Basket & CMS Studio
import { DIVISIONS, DEFAULT_SKUS, DEFAULT_HERO, OPS, MATS, divMap } from './data.js';
import { store, saveState } from './state.js';
import { openDrawer, showToast } from './ui.js';

const rangeIndex = document.getElementById('rangeIndex');
const norm = (str) => String(str || '').toLowerCase().replace(/[\s\-_\/]+/g, '');

export function renderHeroText() {
  document.getElementById('heroHeadline').textContent = store.heroCopy.headline;
  document.getElementById('heroSubcopy').textContent = store.heroCopy.subcopy;
}

export function selectRange(id) {
  store.activeRangeId = id;
  const d = divMap[id] || DIVISIONS[0];
  document.getElementById('rangePhoto').src = d.img;
  document.getElementById('rangePhoto').alt = d.name;
  document.getElementById('rangeStageTitle').textContent = d.name;
  document.getElementById('rangeStageDesc').textContent = d.desc;
  renderRangeIndex();
}

export function renderRangeIndex() {
  rangeIndex.innerHTML = DIVISIONS.map((d) => {
    const cnt = store.skus.filter((s) => s.category === d.id).length;
    return `<button type="button" class="range-row ${d.id === store.activeRangeId ? 'active' : ''}" data-rid="${d.id}"><span class="range-num">${d.num}</span><span class="range-name">${d.name}</span><span class="range-count">${cnt > 0 ? cnt + ' SKUs' : 'On order'}</span></button>`;
  }).join('');

  rangeIndex.querySelectorAll('.range-row').forEach((r) => {
    const id = r.getAttribute('data-rid');
    r.addEventListener('mouseenter', () => selectRange(id));
    r.addEventListener('focus', () => selectRange(id));
    r.addEventListener('click', () => selectRange(id));
  });
}

export function syncFinderTabs() {
  const isPart = store.finderMode === 'part';
  document.getElementById('tabPartMode').classList.toggle('active', isPart);
  document.getElementById('tabAppMode').classList.toggle('active', !isPart);
  document.getElementById('partControls').style.display = isPart ? 'block' : 'none';
  document.getElementById('appControls').style.display = isPart ? 'none' : 'block';
}

export function renderCatPills() {
  const el = document.getElementById('catPills');
  el.innerHTML = [{ id: 'all', name: 'All Divisions' }, ...DIVISIONS]
    .map((c) => `<button type="button" class="pill ${store.activeCat === c.id ? 'active' : ''}" data-c="${c.id}">${c.name}</button>`)
    .join('');
  el.querySelectorAll('.pill').forEach((b) => {
    b.addEventListener('click', () => {
      store.activeCat = b.getAttribute('data-c');
      renderCatPills();
      renderSkuList();
    });
  });
}

export function renderAppPills() {
  const opEl = document.getElementById('opPills');
  opEl.innerHTML = OPS.map((o) => `<button type="button" class="pill ${store.activeOp === o.id ? 'active' : ''}" data-op="${o.id}">${o.label}</button>`).join('');
  opEl.querySelectorAll('.pill').forEach((b) => {
    b.addEventListener('click', () => {
      store.activeOp = b.getAttribute('data-op');
      renderAppPills();
      renderSkuList();
    });
  });

  const matEl = document.getElementById('matPills');
  matEl.innerHTML = MATS.map((m) => `<button type="button" class="pill ${store.activeMat === m.id ? 'active' : ''}" data-mat="${m.id}">${m.label}</button>`).join('');
  matEl.querySelectorAll('.pill').forEach((b) => {
    b.addEventListener('click', () => {
      store.activeMat = b.getAttribute('data-mat');
      renderAppPills();
      renderSkuList();
    });
  });
}

export function renderSkuList() {
  const qNorm = norm(store.searchQ);
  const list = store.skus.filter((item) => store.finderMode === 'part'
    ? (store.activeCat === 'all' || item.category === store.activeCat) && (!qNorm || norm(item.code).includes(qNorm) || norm(item.name).includes(qNorm) || norm(item.spec).includes(qNorm))
    : (store.activeOp === 'all' || (item.ops || []).includes(store.activeOp)) && (store.activeMat === 'all' || (item.mats || []).includes(store.activeMat))
  );

  document.getElementById('skuCount').textContent = `${list.length} ${list.length === 1 ? 'SKU' : 'SKUs'}`;
  const host = document.getElementById('skuList');
  if (!list.length) {
    host.innerHTML = `<div style="padding:44px 0; text-align:center; color:var(--ink-muted); font-size:14px;">No exact SKU matches this filter.</div>`;
    return;
  }

  host.innerHTML = list.map((item) => {
    const d = divMap[item.category] || DIVISIONS[0];
    const qty = store.quoteCart[item.id] || 0;
    return `<div class="sku-row"><img class="sku-thumb" src="${d.img}" alt="${item.code}" loading="lazy" /><div class="sku-main"><div class="sku-code">${item.code}</div><div class="sku-name">${item.name}</div></div><div class="sku-cat">${d.name}</div><div class="sku-spec">${item.spec}</div><div class="sku-price">₹${Number(item.price).toLocaleString('en-IN')} <small>/pc</small></div><button type="button" class="sku-btn ${qty > 0 ? 'added' : ''}" data-add="${item.id}">${qty > 0 ? `In Quote (${qty})` : '+ Quote'}</button></div>`;
  }).join('');

  host.querySelectorAll('[data-add]').forEach((b) => {
    b.addEventListener('click', () => {
      const id = b.getAttribute('data-add');
      store.quoteCart[id] = (store.quoteCart[id] || 0) + 1;
      saveState();
      updateQuoteCount();
      renderSkuList();
      showToast(`Added ${store.skus.find((s) => s.id === id)?.code || 'item'} to Quote Basket`);
    });
  });
}

export function updateQuoteCount() {
  document.getElementById('navQuoteCount').textContent = Object.values(store.quoteCart).reduce((a, b) => a + b, 0);
}

function renderQuoteBody() {
  const body = document.getElementById('quoteBody');
  const entries = Object.entries(store.quoteCart).filter(([, q]) => q > 0);
  let total = 0;

  if (!entries.length) {
    body.innerHTML = `<div style="padding:36px 0; text-align:center; color:var(--ink-muted); font-size:14px;">Your quote basket is empty.</div>`;
    document.getElementById('quoteTotal').textContent = '₹0';
    return;
  }

  body.innerHTML = entries.map(([id, qty]) => {
    const item = store.skus.find((s) => s.id === id);
    if (!item) return '';
    total += item.price * qty;
    return `<div class="quote-row"><div><div class="sku-code" style="font-size:13.5px;">${item.code}</div><div class="sku-name" style="font-size:12px;">₹${item.price.toLocaleString('en-IN')}/pc · ₹${(item.price * qty).toLocaleString('en-IN')}</div></div><div class="qty-box"><button type="button" data-dec="${id}">−</button><span>${qty}</span><button type="button" data-inc="${id}">+</button></div></div>`;
  }).join('');

  document.getElementById('quoteTotal').textContent = `₹${total.toLocaleString('en-IN')}`;

  body.querySelectorAll('[data-inc]').forEach((b) => b.addEventListener('click', () => {
    const id = b.getAttribute('data-inc');
    store.quoteCart[id] = (store.quoteCart[id] || 0) + 1;
    saveState(); updateQuoteCount(); renderQuoteBody(); renderSkuList();
  }));

  body.querySelectorAll('[data-dec]').forEach((b) => b.addEventListener('click', () => {
    const id = b.getAttribute('data-dec');
    store.quoteCart[id] = Math.max(0, (store.quoteCart[id] || 0) - 1);
    if (!store.quoteCart[id]) delete store.quoteCart[id];
    saveState(); updateQuoteCount(); renderQuoteBody(); renderSkuList();
  }));
}

function buildDraftText() {
  const company = document.getElementById('qCompany').value.trim();
  const notes = document.getElementById('qNotes').value.trim();
  const lines = Object.entries(store.quoteCart)
    .filter(([, q]) => q > 0)
    .map(([id, q]) => {
      const i = store.skus.find((s) => s.id === id);
      return i ? `- ${i.code} x ${q} pcs (Ref ₹${i.price}/pc)` : '';
    })
    .filter(Boolean);
  return `Mukesh Tools RFQ${company ? ' — ' + company : ''}\n${lines.length ? lines.join('\n') : '(General tooling enquiry)'}${notes ? '\nNotes: ' + notes : ''}`;
}

function fallbackCopy(txt) {
  const ta = document.createElement('textarea');
  ta.value = txt;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); showToast('RFQ draft copied.'); } catch (e) {}
  document.body.removeChild(ta);
}

function renderCmsBody() {
  document.getElementById('cmsHeroTitle').value = store.heroCopy.headline;
  document.getElementById('cmsHeroSub').value = store.heroCopy.subcopy;
  document.getElementById('cmsCount').textContent = store.skus.length;
  const list = document.getElementById('cmsList');
  list.innerHTML = store.skus.map((s) => `<div style="display:flex; justify-content:space-between; padding:7px 0; border-bottom:1px solid var(--hairline); font-size:12.5px;"><span><strong>${s.code}</strong> · ₹${s.price}</span><button type="button" data-del="${s.id}" style="background:none; border:none; color:var(--ink-subtle); cursor:pointer;">Remove</button></div>`).join('');
  list.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
    const id = b.getAttribute('data-del');
    store.skus = store.skus.filter((s) => s.id !== id);
    delete store.quoteCart[id];
    saveState(); updateQuoteCount(); renderRangeIndex(); renderSkuList(); renderCmsBody();
    showToast('SKU removed.');
  }));
}

export function exploreDivisionInFinder(catId) {
  store.activeCat = catId;
  store.finderMode = 'part';
  syncFinderTabs();
  renderCatPills();
  renderSkuList();
  document.getElementById('finder').scrollIntoView({ behavior: 'smooth' });
}

export function initCatalog() {
  document.getElementById('rangeViewSkusBtn').addEventListener('click', () => exploreDivisionInFinder(store.activeRangeId));
  document.getElementById('rangeEnquireBtn').addEventListener('click', () => {
    const d = divMap[store.activeRangeId];
    document.getElementById('qNotes').value = `Enquiry for ${d ? d.name : 'tooling'} range`;
    renderQuoteBody();
    openDrawer('quote');
  });

  document.getElementById('tabPartMode').addEventListener('click', () => { store.finderMode = 'part'; syncFinderTabs(); renderSkuList(); });
  document.getElementById('tabAppMode').addEventListener('click', () => { store.finderMode = 'app'; syncFinderTabs(); renderSkuList(); });
  document.getElementById('skuSearch').addEventListener('input', (e) => { store.searchQ = e.target.value; renderSkuList(); });

  document.getElementById('openQuoteBtn').addEventListener('click', () => { renderQuoteBody(); openDrawer('quote'); });
  document.getElementById('footerQuoteBtn').addEventListener('click', () => { renderQuoteBody(); openDrawer('quote'); });
  document.getElementById('openCmsBtn').addEventListener('click', () => { renderCmsBody(); openDrawer('cms'); });

  document.getElementById('copyQuoteBtn').addEventListener('click', () => {
    const txt = buildDraftText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast('RFQ draft copied.')).catch(() => fallbackCopy(txt));
    } else {
      fallbackCopy(txt);
    }
  });

  document.getElementById('waQuoteBtn').addEventListener('click', () => {
    window.open(`https://wa.me/919833030691?text=${encodeURIComponent(buildDraftText())}`, '_blank', 'noopener');
    showToast('Opened WhatsApp quote draft.');
  });

  document.getElementById('cmsCat').innerHTML = DIVISIONS.map((d) => `<option value="${d.id}">${d.name}</option>`).join('');
  document.getElementById('saveHeroBtn').addEventListener('click', () => {
    store.heroCopy.headline = document.getElementById('cmsHeroTitle').value.trim() || DEFAULT_HERO.headline;
    store.heroCopy.subcopy = document.getElementById('cmsHeroSub').value.trim() || DEFAULT_HERO.subcopy;
    saveState(); renderHeroText(); showToast('Hero updated.');
  });

  document.getElementById('cmsAddForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('cmsCode').value.trim();
    const category = document.getElementById('cmsCat').value;
    const spec = document.getElementById('cmsSpec').value.trim();
    const price = Math.max(1, Number(document.getElementById('cmsPrice').value) || 100);
    store.skus.unshift({ id: 'sku-' + Date.now(), code, name: divMap[category]?.name || 'CNC Tool', category, ops: ['turning', 'milling'], mats: ['steel'], spec, price });
    saveState(); e.target.reset(); renderRangeIndex(); renderSkuList(); renderCmsBody();
    showToast(`Added ${code}`);
  });

  document.getElementById('resetCmsBtn').addEventListener('click', () => {
    store.skus = [...DEFAULT_SKUS];
    store.heroCopy = { ...DEFAULT_HERO };
    saveState(); renderHeroText(); renderRangeIndex(); renderSkuList(); renderCmsBody();
    showToast('Restored defaults.');
  });

  document.getElementById('exportCmsBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ hero: store.heroCopy, divisions: DIVISIONS, skus: store.skus }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mukeshtools-v6-content.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Exported JSON.');
  });

  renderHeroText();
  renderRangeIndex();
  renderCatPills();
  renderAppPills();
  renderSkuList();
  updateQuoteCount();
}
