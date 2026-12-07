import type { Wrap } from "./types";
import { SITE_URL } from "./site";

const SITE_LABEL = (() => {
  try {
    return new URL(SITE_URL).hostname;
  } catch {
    return "git-roundup.vercel.app";
  }
})();

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmt = (n: number) => n.toLocaleString("en-US");
const hour = (h: number) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;
const dateLabel = (s: string) => `${MON[+s.slice(5, 7) - 1]} ${+s.slice(8, 10)}`;

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export type SummaryTheme = {
  darkInk: boolean;
  pill: string;
  sub: string;
  holoTitle: boolean;
  titleColor: string;
  tileBg: string;
  labelColor: string;
  heatmap: readonly [string, string, string, string, string];
  values: {
    contributions: string;
    peakHour: string;
    streak: string;
    topLang: string;
    topRepo: string;
    busiest: string;
    busiestSub: string;
  };
};

const DEFAULT_DARK_VALUES = {
  contributions: "#c6ff3a",
  peakHour: "#ff4fa3",
  streak: "#c6ff3a",
  topLang: "#ff8a6b",
  topRepo: "#5ff0d0",
  busiest: "#ffc24a",
  busiestSub: "#ffffff",
};

const LIGHT_INK_VALUES = {
  contributions: "#111111",
  peakHour: "#111111",
  streak: "#111111",
  topLang: "#111111",
  topRepo: "#111111",
  busiest: "#111111",
  busiestSub: "rgba(17, 17, 17, 0.78)",
};

export function getSummaryTheme(bg: string): SummaryTheme {
  const key = bg.toLowerCase();
  if (key === "#f5f2eb") {
    return {
      darkInk: true,
      pill: "#111111",
      sub: "rgba(17, 17, 17, 0.75)",
      holoTitle: true,
      titleColor: "#111111",
      tileBg: "rgba(255, 255, 255, 0.48)",
      labelColor: "rgba(17, 17, 17, 0.65)",
      heatmap: ["#e6e1d2", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
      values: LIGHT_INK_VALUES,
    };
  }
  if (key === "#323efe") {
    return {
      darkInk: false,
      pill: "#ffffff",
      sub: "rgba(255, 255, 255, 0.9)",
      holoTitle: false,
      titleColor: "#ffffff",
      tileBg: "rgba(255, 255, 255, 0.14)",
      labelColor: "rgba(255, 255, 255, 0.85)",
      heatmap: [
        "rgba(255, 255, 255, 0.14)",
        "rgba(255, 255, 255, 0.34)",
        "rgba(255, 255, 255, 0.56)",
        "rgba(255, 255, 255, 0.78)",
        "#ffffff",
      ],
      values: {
        contributions: "#ffffff",
        peakHour: "#ffffff",
        streak: "#ffffff",
        topLang: "#ffffff",
        topRepo: "#ffffff",
        busiest: "#ffffff",
        busiestSub: "rgba(255, 255, 255, 0.85)",
      },
    };
  }
  if (key === "#fe51ad" || key === "#3cd155" || key === "#e63946") {
    return {
      darkInk: true,
      pill: "#111111",
      sub: "rgba(17, 17, 17, 0.78)",
      holoTitle: false,
      titleColor: "#111111",
      tileBg: "rgba(255, 255, 255, 0.22)",
      labelColor: "rgba(17, 17, 17, 0.72)",
      heatmap: [
        "rgba(17, 17, 17, 0.10)",
        "rgba(17, 17, 17, 0.28)",
        "rgba(17, 17, 17, 0.50)",
        "rgba(17, 17, 17, 0.74)",
        "#111111",
      ],
      values: LIGHT_INK_VALUES,
    };
  }
  return {
    darkInk: false,
    pill: "#ffffff",
    sub: "rgba(255, 255, 255, 0.85)",
    holoTitle: true,
    titleColor: "#ffffff",
    tileBg: "rgba(255, 255, 255, 0.14)",
    labelColor: "rgba(255, 255, 255, 0.8)",
    heatmap: ["rgba(255, 255, 255, 0.08)", "#0e4429", "#006d32", "#26a641", "#39d353"],
    values: DEFAULT_DARK_VALUES,
  };
}

function resolveFonts(): { mono: string; wide: string } {
  const cs = getComputedStyle(document.body);
  const mono = cs.getPropertyValue("--font-mono").trim() || "monospace";
  const wide = cs.getPropertyValue("--font-wide").trim() || "system-ui, -apple-system, sans-serif";
  return { mono, wide };
}

function drawLogo(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  const s = size / 64;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  ctx.beginPath();
  ctx.roundRect(4, 4, 56, 56, 14);
  ctx.fillStyle = "#111111";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#c6ff3a";
  ctx.stroke();

  const sq = (rx: number, ry: number, col: string) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.roundRect(rx, ry, 15, 15, 4);
    ctx.fill();
  };
  sq(14, 14, "#3f8f0f");
  sq(14, 35, "#7fc41f");
  sq(35, 35, "#c6ff3a");

  ctx.strokeStyle = "#c6ff3a";
  ctx.lineWidth = 4.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(36, 27);
  ctx.lineTo(48, 15);
  ctx.moveTo(37, 15);
  ctx.lineTo(48, 15);
  ctx.lineTo(48, 26);
  ctx.stroke();
  ctx.restore();
}

function drawTile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  value: string,
  color: string,
  theme: SummaryTheme,
  fonts: { mono: string; wide: string },
  small = false,
) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 32);
  ctx.fillStyle = theme.tileBg;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#111111";
  ctx.stroke();

  ctx.fillStyle = theme.labelColor;
  ctx.font = `700 24px ${fonts.mono}`;
  ctx.fillText(label.toUpperCase(), x + 32, y + 48);

  ctx.fillStyle = color;
  ctx.font = `900 ${small ? 42 : 70}px ${fonts.wide}`;
  ctx.fillText(value, x + 32, y + (small ? 116 : 136), w - 64);
  ctx.restore();
}

export async function renderSummaryPng(wrap: Wrap, bg: string): Promise<Blob | null> {
  if (document.fonts?.ready) {
    await document.fonts.ready.catch(() => undefined);
  }
  const fonts = resolveFonts();
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const theme = getSummaryTheme(bg);

  // Background
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Top-left website logo
  drawLogo(ctx, 76, 106, 72);

  // Top pill
  const pillText = `@${wrap.login} / ${wrap.year}`.toUpperCase();
  ctx.font = `700 28px ${fonts.mono}`;
  const pillW = ctx.measureText(pillText).width + 76;
  const pillX = (W - pillW) / 2;
  ctx.beginPath();
  ctx.roundRect(pillX, 110, pillW, 64, 32);
  ctx.lineWidth = 4;
  ctx.strokeStyle = theme.pill;
  ctx.stroke();
  ctx.fillStyle = theme.pill;
  ctx.textAlign = "center";
  ctx.fillText(pillText, W / 2, 152);
  ctx.textAlign = "left";

  // Header + Avatar
  ctx.fillStyle = theme.sub;
  ctx.font = `500 34px ${fonts.mono}`;
  ctx.fillText(SITE_LABEL, 76, 280);

  if (theme.holoTitle) {
    const grad = ctx.createLinearGradient(76, 300, 720, 460);
    grad.addColorStop(0, "#ff3d9a");
    grad.addColorStop(0.35, "#ffb400");
    grad.addColorStop(0.7, "#c6ff3a");
    grad.addColorStop(1, "#19e6c1");
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = theme.titleColor;
  }
  ctx.font = `900 78px ${fonts.wide}`;
  const words = wrap.persona.type.split(" ");
  let line = "";
  let ty = 370;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 640 && line) {
      ctx.fillText(line, 76, ty);
      line = w;
      ty += 86;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 76, ty);

  const avatar = await loadImage(wrap.avatarUrl);
  if (avatar) {
    const ax = W - 76 - 250;
    const ay = 230;
    ctx.save();
    ctx.beginPath();
    ctx.arc(ax + 125, ay + 125, 125, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(avatar, ax, ay, 250, 250);
    ctx.restore();
    ctx.beginPath();
    ctx.arc(ax + 125, ay + 125, 125, 0, Math.PI * 2);
    ctx.lineWidth = 5;
    ctx.strokeStyle = theme.darkInk ? "rgba(17,17,17,0.25)" : "rgba(255,255,255,0.35)";
    ctx.stroke();
  }

  // Tiles grid
  const gx = 76;
  const gw = W - 152;
  const colW = (gw - 22) / 2;
  let y = 560;

  // Contributions tile + monthly bars
  drawTile(ctx, gx, y, gw, 210, "Contributions", fmt(wrap.totals.contributions), theme.values.contributions, theme, fonts);
  const mxM = Math.max(1, ...wrap.months);
  const bx0 = gx + gw - 32 - 380;
  const by0 = y + 184;
  wrap.months.forEach((v, k) => {
    const bh = Math.max(10, (v / mxM) * 120);
    ctx.fillStyle = `hsl(${k * 28 + 330} 95% 62%)`;
    ctx.beginPath();
    ctx.roundRect(bx0 + k * 32, by0 - bh, 24, bh, [6, 6, 0, 0]);
    ctx.fill();
  });

  y += 232;
  drawTile(ctx, gx, y, colW, 190, "Peak hour (UTC)", wrap.hasHours ? hour(wrap.peakHour) : "n/a", theme.values.peakHour, theme, fonts);
  drawTile(ctx, gx + colW + 22, y, colW, 190, "Streak", `${wrap.streak.longest} ${wrap.streak.longest === 1 ? "day" : "days"}`, theme.values.streak, theme, fonts);

  y += 212;
  const topLang = wrap.languages[0]?.name ?? "n/a";
  const topRepo = wrap.repos[0]?.name.split("/")[1] ?? "n/a";
  drawTile(ctx, gx, y, colW, 170, "Top language", topLang, theme.values.topLang, theme, fonts, true);
  drawTile(ctx, gx + colW + 22, y, colW, 170, "Top repo", topRepo, theme.values.topRepo, theme, fonts, true);

  y += 192;
  drawTile(
    ctx,
    gx,
    y,
    gw,
    190,
    "Busiest day",
    `${dateLabel(wrap.busiest.date)} · ${wrap.busiest.count} ${wrap.busiest.count === 1 ? "contribution" : "contributions"}`,
    theme.values.busiest,
    theme,
    fonts,
    true,
  );
  // Github head
  y += 236;
  ctx.save();
  const activeDays = wrap.calendar.filter((d) => d.count > 0).length;
  ctx.fillStyle = theme.labelColor;
  ctx.font = `700 24px ${fonts.mono}`;
  ctx.fillText("CONTRIBUTION HEATMAP", gx, y + 24);
  ctx.textAlign = "right";
  ctx.fillText(`${fmt(activeDays)} ACTIVE DAYS`, gx + gw, y + 24);
  ctx.textAlign = "left";

  const days = wrap.calendar;
  if (days.length > 0) {
    const startPad = days[0].weekday;
    const cols = Math.max(1, Math.floor((startPad + days.length - 1) / 7) + 1);
    const gap = 4;
    const cell = Math.min(14, (gw - (cols - 1) * gap) / cols);
    const gridW = cols * cell + (cols - 1) * gap;
    const startX = gx + (gw - gridW) / 2;
    const startY = y + 52;
    const mx = Math.max(1, ...days.map((d) => d.count));

    days.forEach((d, i) => {
      const slot = startPad + i;
      const col = Math.floor(slot / 7);
      const row = d.weekday;
      const level = d.count === 0 ? 0 : Math.min(4, Math.ceil((d.count / mx) * 4));
      ctx.fillStyle = theme.heatmap[level];
      ctx.beginPath();
      ctx.roundRect(startX + col * (cell + gap), startY + row * (cell + gap), cell, cell, 3);
      ctx.fill();
    });
  }
  ctx.restore();

  // Export-only bottom box: "GitHub Wrapped 2026" in theme green with bold black borders & random floating lines
  const bx = gx;
  const by = 1672;
  const bw = gw;
  const bh = 136;
  const br = 28;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(bx + 10, by + 10, bw, bh, br);
  ctx.fillStyle = "#111111";
  ctx.fill();

  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, br);
  ctx.fillStyle = "#c6ff3a";
  ctx.fill();

  ctx.save();
  ctx.clip();
  for (let i = 0; i < 16; i++) {
    const lx = bx + Math.random() * bw;
    const ly = by + Math.random() * bh;
    const len = 36 + Math.random() * 88;
    const ang = (Math.random() - 0.5) * 0.7;
    ctx.strokeStyle = i % 2 === 0 ? "rgba(17, 17, 17, 0.14)" : "rgba(17, 17, 17, 0.24)";
    ctx.lineWidth = 3 + Math.random() * 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(lx - (Math.cos(ang) * len) / 2, ly - (Math.sin(ang) * len) / 2);
    ctx.lineTo(lx + (Math.cos(ang) * len) / 2, ly + (Math.sin(ang) * len) / 2);
    ctx.stroke();
  }
  ctx.restore();

  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, br);
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#111111";
  ctx.stroke();

  const footerText = `GitHub Wrapped ${wrap.year}`;
  ctx.font = `italic 700 58px "Brush Script MT", "Segoe Script", "Snell Roundhand", "Apple Chancery", cursive`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#c6ff3a";
  ctx.strokeText(footerText, W / 2, by + bh / 2 + 2);
  ctx.fillStyle = "#111111";
  ctx.fillText(footerText, W / 2, by + bh / 2 + 2);
  ctx.restore();

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
}
