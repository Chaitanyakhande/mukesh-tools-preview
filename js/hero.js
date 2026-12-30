// Scroll-Scrubbed Studio Canvas Hero + Client-Side MP4 Frame Extractor
import { HERO_STILL_1, HERO_STILL_2, CHAPTERS } from './data.js';
import { store } from './state.js';
import { closeDrawers, showToast } from './ui.js';

const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');
const still1 = new Image();
const still2 = new Image();
still1.src = HERO_STILL_1;
still2.src = HERO_STILL_2;

let videoFrames = [];

export function resizeHeroCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
}

function drawCover(img, scale, panX, panY, alpha = 1) {
  if (!img || !img.width || !img.height) return;
  const cw = canvas.width;
  const ch = canvas.height;
  const ir = img.width / img.height;
  const cr = cw / ch;
  let dw, dh;
  if (cr > ir) {
    dw = cw * scale;
    dh = (cw / ir) * scale;
  } else {
    dh = ch * scale;
    dw = (ch * ir) * scale;
  }
  const dx = (cw - dw) / 2 + panX * cw;
  const dy = (ch - dh) / 2 + panY * ch;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

export function renderHeroCanvas() {
  const cw = canvas.width;
  const ch = canvas.height;
  ctx.clearRect(0, 0, cw, ch);

  const p = store.heroProgress;
  if (videoFrames.length > 0) {
    const idx = Math.min(videoFrames.length - 1, Math.max(0, Math.round(p * (videoFrames.length - 1))));
    drawCover(videoFrames[idx], 1.03, 0, 0, 1);
  } else {
    const scale1 = 1.04 + p * 0.18;
    const panX1 = 0.08 - p * 0.06;
    const panY1 = -0.02 + p * 0.04;
    drawCover(still1, scale1, panX1, panY1, 1);

    const blend = Math.min(1, Math.max(0, (p - 0.44) / 0.28));
    if (blend > 0.005) {
      const scale2 = 1.18 - blend * 0.12;
      const panX2 = 0.05 - (p - 0.44) * 0.05;
      drawCover(still2, scale2, panX2, 0, blend);
    }
  }

  document.getElementById('heroPct').textContent = `${String(Math.round(p * 100)).padStart(2, '0')}%`;
  document.getElementById('heroFill').style.width = `${p * 100}%`;
  const chIdx = p < 0.25 ? 0 : p < 0.52 ? 1 : p < 0.78 ? 2 : 3;
  document.getElementById('chapterStep').textContent = CHAPTERS[chIdx].step;
  document.getElementById('chapterText').textContent = CHAPTERS[chIdx].text;
}

export function initHero() {
  window.addEventListener('resize', resizeHeroCanvas);
  resizeHeroCanvas();

  const heroVideoInput = document.getElementById('heroVideoInput');
  const loadVideoBtn = document.getElementById('loadVideoBtn');
  const videoStatus = document.getElementById('videoStatus');

  loadVideoBtn.addEventListener('click', () => heroVideoInput.click());
  heroVideoInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    videoStatus.textContent = 'Extracting frames (0%)...';
    const url = URL.createObjectURL(file);
    const vid = document.createElement('video');
    vid.src = url;
    vid.muted = true;
    vid.playsInline = true;

    await new Promise((res) => { vid.onloadedmetadata = res; });
    const frameCount = 72;
    const duration = Math.max(0.5, vid.duration || 5);
    const extracted = [];
    const off = document.createElement('canvas');
    const tw = Math.min(1280, vid.videoWidth || 1280);
    const th = Math.round(tw * ((vid.videoHeight || 720) / (vid.videoWidth || 1280)));
    off.width = tw;
    off.height = th;
    const octx = off.getContext('2d');

    for (let i = 0; i < frameCount; i++) {
      vid.currentTime = (i / (frameCount - 1)) * (duration - 0.05);
      await new Promise((res) => { vid.onseeked = res; });
      octx.drawImage(vid, 0, 0, tw, th);
      const bmp = await createImageBitmap(off);
      extracted.push(bmp);
      videoStatus.textContent = `Extracting frames (${Math.round(((i + 1) / frameCount) * 100)}%)...`;
    }
    URL.revokeObjectURL(url);
    videoFrames = extracted;
    videoStatus.textContent = `Active: ${file.name} (${frameCount} scrubbed frames)`;
    document.getElementById('heroModeLabel').textContent = 'MP4 SCRUBBED SEQUENCE · SCROLL';
    closeDrawers();
    showToast(`Loaded ${frameCount} scroll-scrubbed frames from ${file.name}`);
  });
}
