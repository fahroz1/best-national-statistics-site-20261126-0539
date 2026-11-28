// Nusantara Stats — small canvas chart helpers, no libraries.
// Every chart is drawn on a <canvas> with device-pixel-ratio scaling so it
// stays crisp on a phone, and each chart ships with a text table beside it
// so the numbers are readable even where canvas is not.

function setupCanvas(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const widthCss = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(widthCss * dpr);
  canvas.height = Math.round(heightCss * dpr);
  canvas.style.height = heightCss + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  return { ctx, w: widthCss, h: heightCss };
}

function niceMax(v) {
  if (v <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

const INK = "#14332e";
const MUTED = "#5c726c";
const GRID = "#dfe7e2";
const TEAL = "#0f766e";
const AMBER = "#d97706";
const RED = "#b45309";

// Vertical bar chart. pairs: [[label, value], ...]. valueLabel formats a value.
export function drawBarChart(canvas, pairs, valueLabel, opts = {}) {
  const height = opts.height || 240;
  const { ctx, w, h } = setupCanvas(canvas, height);
  const pad = { l: 66, r: 12, t: 14, b: 30 };
  const plotW = w - pad.l - pad.r;
  const plotH = h - pad.t - pad.b;
  const max = niceMax(Math.max(...pairs.map((p) => p[1])) * 1.08);
  const min = opts.min ?? 0;
  const span = max - min;
  const bw = plotW / pairs.length;

  ctx.font = "11px system-ui, sans-serif";
  ctx.fillStyle = MUTED;
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = min + (span * i) / ticks;
    const y = pad.t + plotH - (plotH * i) / ticks;
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.textAlign = "right";
    ctx.fillText(valueLabel(v), pad.l - 6, y + 4);
  }
  pairs.forEach(([label, value], i) => {
    const barH = ((value - min) / span) * plotH;
    const x = pad.l + i * bw + bw * 0.18;
    const barW = bw * 0.64;
    const y = pad.t + plotH - barH;
    ctx.fillStyle = i === pairs.length - 1 ? AMBER : TEAL;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, Math.max(barH, 2), [3, 3, 0, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.fillText(valueLabel(value), x + barW / 2, y - 5);
    ctx.fillStyle = MUTED;
    ctx.fillText(String(label), x + barW / 2, h - 10);
  });
}

// Line chart with markers. pairs: [[label, value], ...].
export function drawLineChart(canvas, pairs, valueLabel, opts = {}) {
  const height = opts.height || 240;
  const { ctx, w, h } = setupCanvas(canvas, height);
  const pad = { l: 66, r: 16, t: 18, b: 30 };
  const plotW = w - pad.l - pad.r;
  const plotH = h - pad.t - pad.b;
  const vals = pairs.map((p) => p[1]);
  let min = Math.min(...vals);
  let max = Math.max(...vals);
  if (opts.min !== undefined) min = opts.min;
  if (opts.max !== undefined) max = opts.max;
  if (max - min < 1e-9) { max = min + 1; }
  const padSpan = (max - min) * 0.15;
  min -= padSpan;
  max += padSpan;
  const span = max - min;
  const xAt = (i) => pad.l + (plotW * i) / (pairs.length - 1);
  const yAt = (v) => pad.t + plotH - ((v - min) / span) * plotH;

  ctx.font = "11px system-ui, sans-serif";
  ctx.fillStyle = MUTED;
  ctx.strokeStyle = GRID;
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = min + (span * i) / ticks;
    const y = yAt(v);
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.textAlign = "right";
    ctx.fillText(valueLabel(v), pad.l - 6, y + 4);
  }
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  pairs.forEach(([, v], i) => {
    if (i === 0) ctx.moveTo(xAt(i), yAt(v));
    else ctx.lineTo(xAt(i), yAt(v));
  });
  ctx.stroke();
  pairs.forEach(([label, v], i) => {
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = TEAL;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(v), 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.fillText(valueLabel(v), xAt(i), yAt(v) - 10);
    ctx.fillStyle = MUTED;
    ctx.fillText(String(label), xAt(i), h - 10);
  });
}

// Horizontal bar list, drawn in plain DOM by views.js; this helper only
// returns the width percentage for a value against the largest one.
export function shareOf(value, max) {
  return Math.max(2, Math.round((value / max) * 100));
}
