import { CAT_MAP } from '../data/cafeData';
import type { Lang, TreeState } from '../types';

function loadSvgElementToImage(
  svgEl: SVGSVGElement,
  width: number,
  height: number,
): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', String(width));
    clone.setAttribute('height', String(height));
    const serialized = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function exportTreeAsPng(
  treeSvgEl: SVGSVGElement,
  catSvgEl: SVGSVGElement | null,
  treeState: TreeState,
  nightMode: boolean,
  lang: Lang,
): Promise<void> {
  const W = 1080;
  const H = 1350;

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable');

  // 1. Sky Background (Pastel Day vs Starry Winter Night)
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  if (nightMode) {
    sky.addColorStop(0, '#221738');
    sky.addColorStop(0.55, '#352452');
    sky.addColorStop(1, '#4a315e');
  } else {
    sky.addColorStop(0, '#fff1f8');
    sky.addColorStop(0.55, '#f2ebff');
    sky.addColorStop(1, '#e6faf4');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // 2. Twinkling stars / snowflakes in backdrop
  for (let i = 0; i < 48; i += 1) {
    const sx = ((i * 197 + 63) % (W - 120)) + 60;
    const sy = ((i * 139 + 80) % (H - 340)) + 60;
    const r = (i % 3) * 2.2 + 2;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fillStyle = nightMode
      ? i % 3 === 0
        ? 'rgba(255, 232, 148, 0.85)'
        : 'rgba(255, 255, 255, 0.65)'
      : 'rgba(255, 255, 255, 0.85)';
    ctx.fill();
  }

  // 3. Outer Pastel Stationery Frame
  drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 52);
  ctx.lineWidth = 8;
  ctx.strokeStyle = nightMode ? '#c8a8f0' : '#f5b8d4';
  ctx.stroke();

  drawRoundedRect(ctx, 70, 70, W - 140, H - 140, 38);
  ctx.save();
  ctx.setLineDash([14, 14]);
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = nightMode ? 'rgba(255, 224, 152, 0.5)' : 'rgba(242, 166, 203, 0.75)';
  ctx.stroke();
  ctx.restore();

  // 4. Title Ribbon
  drawRoundedRect(ctx, W / 2 - 300, 102, 600, 68, 34);
  ctx.fillStyle = nightMode ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.92)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = nightMode ? '#d8b8ff' : '#f5c2da';
  ctx.stroke();

  ctx.fillStyle = nightMode ? '#ffe9f4' : '#c95085';
  ctx.font = '800 32px "Baloo 2", "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    lang === 'vi'
      ? '🎄 CÂY THÔNG GIÁNG SINH MEW MEW 🐱'
      : '🎄 MEW MEW CHRISTMAS CAT TREE 🐱',
    W / 2,
    138,
  );

  // 5. Render Tree SVG cleanly centered
  const treeImg = await loadSvgElementToImage(treeSvgEl, 860, 1003);
  ctx.drawImage(treeImg, (W - 860) / 2, 188, 860, 1003);

  // 6. Render Dressed-Up Café Cat beside the presents!
  if (catSvgEl) {
    const catImg = await loadSvgElementToImage(catSvgEl, 340, 340);
    ctx.drawImage(catImg, W - 404, 848, 340, 340);
  }

  // 7. Footer Signature
  const catName = CAT_MAP[treeState.catId]?.name[lang] ?? 'Mew Mew';
  ctx.fillStyle = nightMode ? '#f2d9ff' : '#855a6f';
  ctx.font = '700 28px "Nunito", sans-serif';
  ctx.fillText(
    lang === 'vi'
      ? `Trang trí cùng ${catName} • Mew Mew Cat Café 2026 ✨`
      : `Decorated with ${catName} • Mew Mew Cat Café 2026 ✨`,
    W / 2,
    1240,
  );

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = `mew-mew-christmas-tree-${treeState.style}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
