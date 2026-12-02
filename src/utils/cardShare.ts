import { CARD_THEMES, CAT_MAP, DEFAULT_OUTFITS, STICKERS } from '../data/cafeData';
import type { CardThemeId, CatExpression, CatId, SharedCardPayload } from '../types';

function utf8ToBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToUtf8(b64url: string): string {
  const base64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = base64.length % 4 === 0 ? '' : '='.repeat(4 - (base64.length % 4));
  const binary = atob(base64 + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeSharedCard(payload: SharedCardPayload): string {
  const compact = {
    c: payload.catId,
    o: [
      payload.outfit.hat,
      payload.outfit.scarf,
      payload.outfit.face,
      payload.outfit.prop,
      payload.outfit.aura,
    ],
    e: payload.expression,
    th: payload.theme,
    s: payload.stickers.slice(0, 4),
    to: payload.to.slice(0, 60),
    fr: payload.from.slice(0, 60),
    m: payload.message.slice(0, 260),
    l: payload.lang,
  };
  return utf8ToBase64Url(JSON.stringify(compact));
}

export function decodeSharedCard(encoded: string): SharedCardPayload | null {
  try {
    const raw = JSON.parse(base64UrlToUtf8(encoded)) as {
      c?: string;
      o?: string[];
      e?: string;
      th?: string;
      s?: string[];
      to?: string;
      fr?: string;
      m?: string;
      l?: string;
    };

    const catId = (raw.c && raw.c in CAT_MAP ? raw.c : 'mochi') as CatId;
    const def = DEFAULT_OUTFITS[catId];
    const outfitArr = Array.isArray(raw.o) ? raw.o : [];
    const validExpressions: CatExpression[] = ['happy', 'blush', 'wink', 'sparkle', 'cozy'];
    const expression = (
      raw.e && validExpressions.includes(raw.e as CatExpression) ? raw.e : 'happy'
    ) as CatExpression;
    const validThemes: CardThemeId[] = ['cotton', 'lavender', 'mint', 'cocoa'];
    const theme = (
      raw.th && validThemes.includes(raw.th as CardThemeId) ? raw.th : 'cotton'
    ) as CardThemeId;

    return {
      catId,
      outfit: {
        hat: outfitArr[0] ?? def.hat,
        scarf: outfitArr[1] ?? def.scarf,
        face: outfitArr[2] ?? def.face,
        prop: outfitArr[3] ?? def.prop,
        aura: outfitArr[4] ?? def.aura,
      },
      expression,
      theme,
      stickers: Array.isArray(raw.s) ? raw.s.slice(0, 4) : ['tree', 'star'],
      to: typeof raw.to === 'string' ? raw.to : '',
      from: typeof raw.fr === 'string' ? raw.fr : '',
      message: typeof raw.m === 'string' ? raw.m : '',
      lang: raw.l === 'vi' ? 'vi' : 'en',
    };
  } catch {
    return null;
  }
}

export function buildCardShareUrl(payload: SharedCardPayload): string {
  const token = encodeSharedCard(payload);
  const url = new URL(window.location.href);
  url.hash = `card=${token}`;
  return url.toString();
}

export function readCardFromHash(): SharedCardPayload | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (!hash.startsWith('#card=')) return null;
  return decodeSharedCard(hash.slice('#card='.length));
}

// High-resolution 1080x1350 Canvas 2D PNG Postcard Exporter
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

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function loadSvgToImage(svgEl: SVGSVGElement): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', '560');
    clone.setAttribute('height', '560');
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

export async function exportCardAsPng(
  payload: SharedCardPayload,
  svgEl: SVGSVGElement,
): Promise<void> {
  const theme = CARD_THEMES.find((th) => th.id === payload.theme) ?? CARD_THEMES[0];
  const W = 1080;
  const H = 1350;

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // 1. Pastel Gradient Stationery Backdrop
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, theme.bgStart);
  grad.addColorStop(1, theme.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // 2. Soft dot-grid & decorative snowflakes
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  for (let gx = 48; gx < W; gx += 64) {
    for (let gy = 48; gy < H; gy += 64) {
      ctx.beginPath();
      ctx.arc(gx, gy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 3. Inner Rounded White Stationery Sheet
  drawRoundedRect(ctx, 56, 56, W - 112, H - 112, 54);
  ctx.fillStyle = 'rgba(255, 253, 254, 0.92)';
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = theme.border;
  ctx.stroke();

  // Dashed inner stitching border
  drawRoundedRect(ctx, 84, 84, W - 168, H - 168, 40);
  ctx.save();
  ctx.setLineDash([14, 14]);
  ctx.lineWidth = 4;
  ctx.strokeStyle = theme.border;
  ctx.globalAlpha = 0.7;
  ctx.stroke();
  ctx.restore();

  // 4. Header Ribbon Pill
  drawRoundedRect(ctx, W / 2 - 260, 118, 520, 68, 34);
  ctx.fillStyle = theme.bgStart;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = theme.border;
  ctx.stroke();

  ctx.fillStyle = theme.accent;
  ctx.font = '800 32px "Baloo 2", "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    payload.lang === 'vi' ? '🎄 MERRY CHRISTMAS • MEW MEW 🐱' : '🎄 MERRY CHRISTMAS • MEW MEW 🐱',
    W / 2,
    154,
  );

  // 5. Soft halo circle behind chibi cat
  ctx.beginPath();
  ctx.arc(W / 2, 470, 238, 0, Math.PI * 2);
  ctx.fillStyle = theme.bgStart;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();

  // 6. Render live vector SVG Chibi Cat cleanly
  const catImg = await loadSvgToImage(svgEl);
  ctx.drawImage(catImg, W / 2 - 235, 232, 470, 470);

  // 7. Render Corner Stickers (up to 4)
  const stickerCoords: [number, number][] = [
    [184, 300],
    [W - 184, 300],
    [194, 628],
    [W - 194, 628],
  ];
  payload.stickers.slice(0, 4).forEach((sid, idx) => {
    const st = STICKERS.find((item) => item.id === sid);
    if (!st) return;
    const [sx, sy] = stickerCoords[idx];
    ctx.beginPath();
    ctx.arc(sx, sy, 54, 0, Math.PI * 2);
    ctx.fillStyle = st.color;
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    ctx.font = '56px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(st.emoji, sx, sy + 4);
  });

  // 8. "To:" Greeting Line
  const toPrefix = payload.lang === 'vi' ? 'Gửi đến:' : 'Dear';
  const toName = payload.to.trim() || (payload.lang === 'vi' ? 'Người Thương' : 'Sweet Friend');
  ctx.fillStyle = theme.accent;
  ctx.font = '800 44px "Baloo 2", "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${toPrefix} ${toName} ✨`, W / 2, 775);

  // 9. Message Box
  drawRoundedRect(ctx, 130, 824, W - 260, 278, 32);
  ctx.fillStyle = theme.bgStart;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = theme.border;
  ctx.stroke();

  ctx.fillStyle = theme.ink;
  ctx.font = '700 35px "Nunito", system-ui, sans-serif';
  const lines = wrapTextLines(ctx, payload.message, W - 340, 5);
  const lineHeight = 50;
  const startY = 964 - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, i) => {
    ctx.fillText(line, W / 2, startY + i * lineHeight);
  });

  // 10. "From:" Signature & Footer Stamp
  const fromPrefix = payload.lang === 'vi' ? 'Yêu thương từ:' : 'With cozy purrs,';
  const fromName = payload.from.trim() || 'Mew Mew Cat Café';
  ctx.fillStyle = theme.ink;
  ctx.font = '800 36px "Baloo 2", "Nunito", sans-serif';
  ctx.fillText(`${fromPrefix} ${fromName} 💗`, W / 2, 1164);

  ctx.fillStyle = theme.accent;
  ctx.globalAlpha = 0.85;
  ctx.font = '700 24px "Nunito", sans-serif';
  ctx.fillText('Mew Mew Christmas Cat Café • Winter 2026', W / 2, 1230);
  ctx.globalAlpha = 1;

  // Trigger download
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = `mew-mew-christmas-card-${payload.catId}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
