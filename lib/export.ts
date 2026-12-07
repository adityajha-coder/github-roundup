import type { Wrap } from "./types";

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
    values: DEFAULT_DARK_VALUES,
  };
}

function resolveFonts(): { mono: string; wide: string } {
  const cs = getComputedStyle(document.body);
  const mono = cs.getPropertyValue("--font-mono").trim() || "monospace";
  const wide = cs.getPropertyValue("--font-wide").trim() || "system-ui, -apple-system, sans-serif";
  return { mono, wide };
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
  ctx.fillText("GitHub-RoundUp", 76, 280);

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
  drawTile(ctx, gx + colW + 22, y, colW, 190, "Streak", `${wrap.streak.longest} days`, theme.values.streak, theme, fonts);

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
    `${dateLabel(wrap.busiest.date)} · ${wrap.busiest.count} contributions`,
    theme.values.busiest,
    theme,
    fonts,
    true,
  );

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
}
