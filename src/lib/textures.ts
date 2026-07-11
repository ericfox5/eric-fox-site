"use client";

import * as THREE from "three";
import type { Project, Skill } from "./data";
import { getPreloadedImage } from "./logos";

/**
 * Canvas-generated textures — keeps the whole site self-contained
 * (no external images/models/fonts fetched at runtime by the scene).
 * All functions must only be called client-side.
 */

function makeCanvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return { canvas: c, ctx: c.getContext("2d")! };
}

function toTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const DISPLAY_FONT = "'Space Grotesk', 'Arial', sans-serif";
const MONO_FONT = "'JetBrains Mono', 'Menlo', monospace";

/* ------------------------------------------------------------------ */

/** Big glowing label like the "ABOUT ME" floating over the planet. */
export function makeTextTexture(
  text: string,
  opts: {
    size?: number;
    color?: string;
    letterSpacing?: number;
    glow?: string;
  } = {}
): { texture: THREE.CanvasTexture; aspect: number } {
  const size = opts.size ?? 160;
  const color = opts.color ?? "#ffffff";
  const glow = opts.glow ?? "rgba(124,200,255,0.9)";
  const ls = opts.letterSpacing ?? 0.12;

  const probe = makeCanvas(8, 8).ctx;
  probe.font = `700 ${size}px ${DISPLAY_FONT}`;
  const spaced = text.split("").join(" "); // hair-spaces for tracking
  const w = probe.measureText(spaced).width * (1 + ls) + size * 2;
  const h = size * 2.2;

  const { canvas, ctx } = makeCanvas(Math.ceil(w), Math.ceil(h));
  ctx.font = `700 ${size}px ${DISPLAY_FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = glow;
  ctx.shadowBlur = size * 0.14;
  ctx.fillStyle = color;
  ctx.fillText(spaced, canvas.width / 2, canvas.height / 2);
  ctx.shadowBlur = size * 0.05;
  ctx.fillText(spaced, canvas.width / 2, canvas.height / 2);

  return { texture: toTexture(canvas), aspect: canvas.width / canvas.height };
}

/* ------------------------------------------------------------------ */

/** Soft radial glow sprite (nebula puffs, sun halo, engine glow). */
export function makeGlowTexture(
  inner: string,
  outer = "rgba(0,0,0,0)",
  size = 256
): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(size, size);
  const g = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  g.addColorStop(0, inner);
  g.addColorStop(0.4, inner.replace(/[\d.]+\)$/, "0.35)"));
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return toTexture(canvas);
}

/* ------------------------------------------------------------------ */

const OCTOCAT_PATH = new Path2D(
  "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.35.95.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.66.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.66.8.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
);

/** Draws a project's card badge (real logo image, GitHub mark, or emoji glyph). */
function drawCardBadge(
  ctx: CanvasRenderingContext2D,
  logo: string | undefined,
  cx: number,
  cy: number,
  r: number
) {
  if (!logo) return;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  const bg = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  bg.addColorStop(0, "rgba(255,255,255,0.14)");
  bg.addColorStop(1, "rgba(255,255,255,0.04)");
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 3, 0, Math.PI * 2);
  ctx.clip();

  if (logo.startsWith("/")) {
    const img = getPreloadedImage(logo);
    if (img) ctx.drawImage(img, cx - r + 3, cy - r + 3, (r - 3) * 2, (r - 3) * 2);
  } else if (logo === "octocat") {
    ctx.translate(cx - r * 0.72, cy - r * 0.72);
    const s = (r * 1.44) / 24;
    ctx.scale(s, s);
    ctx.fillStyle = "#e6edf3";
    ctx.fill(OCTOCAT_PATH);
  } else {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `${Math.round(r * 1.1)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
    ctx.fillText(logo, cx, cy + 1);
  }

  ctx.restore();
  ctx.restore();
}

/**
 * Orbiting project card — a clean, minimal HUD panel: meta line, big
 * title, tagline, tech tags, and a thin brand-color accent. Matches the
 * skill-module styling so the whole scene reads as one system.
 */
export function makeProjectCardTexture(project: Project): THREE.CanvasTexture {
  // Drawn in 640x400 logical space at 2x physical resolution so titles
  // stay crisp when the cards are viewed from orbit distance.
  const W = 640;
  const H = 400;
  const { canvas, ctx } = makeCanvas(W * 2, H * 2);
  ctx.scale(2, 2);

  // Panel — near-opaque so it never fights the ring glow behind it
  ctx.beginPath();
  ctx.roundRect(5, 5, W - 10, H - 10, 26);
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "rgba(16,22,44,0.97)");
  bg.addColorStop(1, "rgba(7,10,22,0.97)");
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = "rgba(154,220,255,0.55)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Brand accent — a slim gradient bar along the top edge
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(5, 5, W - 10, H - 10, 26);
  ctx.clip();
  const accent = ctx.createLinearGradient(0, 0, W, 0);
  accent.addColorStop(0, project.colorA);
  accent.addColorStop(1, project.colorB);
  ctx.fillStyle = accent;
  ctx.fillRect(5, 5, W - 10, 10);
  ctx.restore();

  // Corner accent
  ctx.strokeStyle = "#7df9ff";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(5, 56);
  ctx.lineTo(5, 40);
  ctx.quadraticCurveTo(5, 17, 28, 17);
  ctx.stroke();

  // Logo badge, top-left
  drawCardBadge(ctx, project.logo, 76, 46, 26);

  // Meta line
  ctx.textAlign = "left";
  ctx.fillStyle = "rgba(154,220,255,0.9)";
  ctx.font = `500 20px ${MONO_FONT}`;
  ctx.fillText(project.meta.toUpperCase(), project.logo ? 118 : 40, 76);

  // Featured star, top-right
  if (project.featured) {
    ctx.textAlign = "right";
    ctx.fillStyle = "#ffd166";
    ctx.font = `600 22px ${MONO_FONT}`;
    ctx.fillText("★ FEATURED", W - 40, 76);
    ctx.textAlign = "left";
  }

  // Title — the hero of the card, up to two lines
  ctx.fillStyle = "#ffffff";
  ctx.shadowColor = "rgba(76,201,240,0.3)";
  ctx.shadowBlur = 8;
  ctx.font = `700 54px ${DISPLAY_FONT}`;
  wrapText(ctx, project.title, 40, 156, W - 90, 62);
  ctx.shadowBlur = 0;

  // Tagline
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = `400 26px ${DISPLAY_FONT}`;
  wrapText(ctx, project.tagline, 40, 268, W - 90, 34);

  // Tech tags — simple mono row in brand color
  const tagGrad = ctx.createLinearGradient(0, 0, W, 0);
  tagGrad.addColorStop(0, project.colorB);
  tagGrad.addColorStop(1, "#7df9ff");
  ctx.fillStyle = tagGrad;
  ctx.font = `600 21px ${MONO_FONT}`;
  wrapText(ctx, project.tags.join(" · ").toUpperCase(), 40, 344, W - 90, 30);

  return toTexture(canvas);
}

/* ------------------------------------------------------------------ */

/** Holographic skill module — bold, high-contrast, readable at distance. */
export function makeSkillCardTexture(skill: Skill): THREE.CanvasTexture {
  // 512x288 logical space at 2x physical resolution
  const W = 512;
  const H = 288;
  const { canvas, ctx } = makeCanvas(W * 2, H * 2);
  ctx.scale(2, 2);

  // Panel — near-opaque so text never fights the starfield behind it
  ctx.beginPath();
  ctx.roundRect(5, 5, W - 10, H - 10, 22);
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "rgba(16,22,44,0.97)");
  bg.addColorStop(1, "rgba(7,10,22,0.97)");
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = "rgba(154,220,255,0.8)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Corner accents
  ctx.strokeStyle = "#7df9ff";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(5, 44);
  ctx.lineTo(5, 28);
  ctx.quadraticCurveTo(5, 5, 28, 5);
  ctx.lineTo(44, 5);
  ctx.stroke();

  // Module ring with the HUD number inside
  const cx = W - 88;
  const cy = 84;
  const R = 46;
  ctx.lineWidth = 9;
  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();
  const grad = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
  grad.addColorStop(0, "#4cc9f0");
  grad.addColorStop(1, "#a78bfa");
  ctx.strokeStyle = grad;
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(76,201,240,0.7)";
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, R, -Math.PI / 2, Math.PI * 1.32);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 32px ${DISPLAY_FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(skill.num, cx, cy + 2);

  // Name — big and bold, up to two lines
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#ffffff";
  ctx.shadowColor = "rgba(76,201,240,0.35)";
  ctx.shadowBlur = 6;
  ctx.font = `700 52px ${DISPLAY_FONT}`;
  wrapText(ctx, skill.name, 36, 106, W - 190, 58);
  ctx.shadowBlur = 0;

  // Items — bright cyan, large
  ctx.fillStyle = "#7df9ff";
  ctx.font = `600 26px ${MONO_FONT}`;
  wrapText(ctx, skill.items.toUpperCase(), 36, 216, W - 80, 36);

  return toTexture(canvas);
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxW: number,
  lineH: number
) {
  const words = text.split(" ");
  let line = "";
  let yy = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = w;
      yy += lineH;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, yy);
}
