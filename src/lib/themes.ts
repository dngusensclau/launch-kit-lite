// Theme data + build-time token generation. Plain TS with relative .ts imports so `pnpm check:themes` runs it with Node.

export type Texture = "liquid" | "waves" | "horizon";

export type Theme = {
  id: string; // the value for site.theme in src/content/site.ts
  name: string;
  texture: Texture;
  stops: [string, string, string, string]; // hero gradient, top to bottom (180deg, 0/33/67/100%)
  primary: string; // brand color for buttons, links and accents in light mode (darkened until white text passes)
  primaryDark?: string; // brand color in dark mode (defaults to primary)
};

// Add, rename or recolor a theme here; the build checks contrast for every one.
export const themes: Theme[] = [
  { id: "orbit", name: "Orbit", texture: "horizon", stops: ["#070B1F", "#1E2A78", "#5B6CFF", "#D9DEFF"], primary: "#4F5BFF", primaryDark: "#7C86FF" },
  { id: "cinder", name: "Cinder", texture: "liquid", stops: ["#1A0608", "#7F1D1D", "#E0533D", "#FFD8C2"], primary: "#C2412D", primaryDark: "#F06A4F" },
  { id: "matcha", name: "Matcha", texture: "waves", stops: ["#0E1A12", "#1F5135", "#6FBF73", "#E7F5DC"], primary: "#2F7A4A", primaryDark: "#6FBF73" },
];

// ---- color math: sRGB <-> OKLCH, WCAG 2.x contrast ----
type RGB = [number, number, number];
const toRgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as RGB;
const toHex = (c: RGB) => "#" + c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("");
export const mix = (a: string, b: string, t: number) => {
  const x = toRgb(a), y = toRgb(b);
  return toHex([0, 1, 2].map((i) => x[i] + (y[i] - x[i]) * t) as RGB);
};
const lin = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const unlin = (v: number) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const lum = (hex: string) => {
  const [r, g, b] = toRgb(hex).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

type LCH = [number, number, number];
const toOklch = (hex: string): LCH => {
  const [r, g, b] = toRgb(hex).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), Math.atan2(B, A)];
};
const fromOklch = ([L, C, H]: LCH): RGB | null => {
  const A = C * Math.cos(H), B = C * Math.sin(H);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return rgb.every((v) => v >= -0.0005 && v <= 1.0005) ? (rgb.map(unlin) as RGB) : null;
};
// Same hue and chroma at a new lightness; chroma shrinks only as far as needed to stay in sRGB.
const withLightness = (hex: string, L: number) => {
  const [, C, H] = toOklch(hex);
  for (let c = C; c >= 0; c -= 0.005) {
    const rgb = fromOklch([L, c, H]);
    if (rgb) return toHex(rgb);
  }
  return toHex(fromOklch([L, 0, H]) ?? [0, 0, 0]);
};
// Move lightness (OKLCH) up or down until `c` reaches `min` contrast against every color in `bgs`.
const ensure = (c: string, bgs: string[], min: number, dir: "darker" | "lighter") => {
  const ok = (x: string) => bgs.every((bg) => contrast(x, bg) >= min);
  if (ok(c)) return c;
  const [L0] = toOklch(c);
  for (let i = 1; i <= 100; i++) {
    const L = dir === "darker" ? L0 - (L0 * i) / 100 : L0 + ((1 - L0) * i) / 100;
    const x = withLightness(c, L);
    if (ok(x)) return x;
  }
  return dir === "darker" ? "#000000" : "#ffffff";
};
const chroma = (hex: string) => toOklch(hex)[1];

const INK = "#0b0b12";
const NIGHT = "#07070b";
export const GLASS_ALPHA = { light: 0.72, dark: 0.68 };
export const HEADER_ALPHA = 0.9;

// What can sit under the hero glass and the header: the stops plus texture highlights (white; black only in dark mode).
const under = (theme: Theme, dark: boolean) => [...theme.stops, "#ffffff", ...(dark ? ["#000000"] : [])];

export function tokens(theme: Theme, dark: boolean) {
  const seed = dark ? (theme.primaryDark ?? theme.primary) : theme.primary;
  const second = [...theme.stops].filter((s) => s.toLowerCase() !== seed.toLowerCase()).sort((a, b) => chroma(b) - chroma(a))[0];
  const dir = dark ? "lighter" : "darker";

  const background = dark ? mix(NIGHT, seed, 0.07) : mix("#ffffff", seed, 0.03);
  const card = dark ? mix(NIGHT, seed, 0.12) : mix("#ffffff", seed, 0.012);
  const soft = mix(background, seed, dark ? 0.18 : 0.12);
  const band = mix(background, soft, 0.45);
  const surfaces = [background, card, band];

  const glassAlpha = dark ? GLASS_ALPHA.dark : GLASS_ALPHA.light;
  const glassUnder = under(theme, dark).map((u) => mix(u, background, glassAlpha));
  const headerUnder = under(theme, dark).map((u) => mix(u, background, HEADER_ALPHA));

  const foreground = ensure(withLightness(seed, dark ? 0.97 : 0.2), [...surfaces, ...headerUnder], 7, dir);
  const mutedForeground = ensure(withLightness(mix(seed, "#71717a", 0.65), dark ? 0.78 : 0.45), [...surfaces, soft, ...headerUnder], 4.6, dir);

  // Buttons. Light mode: white label first, darkening the brand color in OKLCH (keeps hue and saturation).
  // Dark mode: keep the brand color bright, use whichever label reads better.
  let primary: string, primaryForeground: string;
  if (!dark) {
    primary = ensure(ensure(seed, ["#ffffff"], 4.6, "darker"), [background, ...glassUnder], 3, "darker");
    primaryForeground = "#ffffff";
  } else {
    primary = ensure(seed, [background, card, ...glassUnder], 3, "lighter");
    primaryForeground = contrast("#ffffff", primary) >= contrast(INK, primary) ? "#ffffff" : INK;
    if (contrast(primaryForeground, primary) < 4.6) {
      primary = ensure(primary, [INK], 4.6, "lighter");
      primaryForeground = INK;
    }
  }
  const accentText = ensure(seed, [...surfaces, soft], 4.6, dir);
  const softForeground = ensure(accentText, [soft], 4.6, dir);
  const input = ensure(mix(background, foreground, 0.3), [background, card, ...glassUnder], 3, dir);

  // Text on the hero glass card gets its own colors, so the glass can stay see-through.
  const glassForeground = ensure(foreground, glassUnder, 7, dir);
  const glassMuted = ensure(mutedForeground, glassUnder, 4.6, dir);
  const textGradA = ensure(seed, [background, ...glassUnder], 3.2, dir);
  const textGradB = ensure(second, [background, ...glassUnder], 3.2, dir);
  const [r, g, b] = toRgb(background);

  return {
    background,
    foreground,
    card,
    "card-foreground": foreground,
    popover: card,
    "popover-foreground": foreground,
    primary,
    "primary-foreground": primaryForeground,
    secondary: soft,
    "secondary-foreground": softForeground,
    muted: soft,
    "muted-foreground": mutedForeground,
    accent: soft,
    "accent-foreground": softForeground,
    band,
    border: mix(background, foreground, dark ? 0.16 : 0.12),
    input,
    ring: primary,
    "accent-text": accentText,
    "text-grad-a": textGradA,
    "text-grad-b": textGradB,
    glass: `rgba(${r}, ${g}, ${b}, ${glassAlpha})`,
    "glass-foreground": glassForeground,
    "glass-muted": glassMuted,
    "header-bg": `rgba(${r}, ${g}, ${b}, ${HEADER_ALPHA})`,
  };
}

// Every pair the page relies on, with its WCAG AA minimum (4.5 text, 3 large text and UI shapes).
export function contrastChecks(theme: Theme, dark: boolean) {
  const t = tokens(theme, dark);
  const glass = under(theme, dark).map((u) => mix(u, t.background, dark ? GLASS_ALPHA.dark : GLASS_ALPHA.light));
  const header = under(theme, dark).map((u) => mix(u, t.background, HEADER_ALPHA));
  const worst = (fg: string, bgs: string[]) => Math.min(...bgs.map((b) => contrast(fg, b)));
  return [
    ["body text / page, card, band", worst(t.foreground, [t.background, t.card, t.band]), 4.5],
    ["muted text / page, card, band", worst(t["muted-foreground"], [t.background, t.card, t.band]), 4.5],
    ["accent text / page, card, band", worst(t["accent-text"], [t.background, t.card, t.band]), 4.5],
    ["chip text / chip", contrast(t["secondary-foreground"], t.secondary), 4.5],
    ["button label / button", contrast(t["primary-foreground"], t.primary), 4.5],
    ["button / page, card (UI)", worst(t.primary, [t.background, t.card]), 3],
    ["button / hero glass (UI)", worst(t.primary, glass), 3],
    ["input border / page, card, glass (UI)", worst(t.input, [t.background, t.card, ...glass]), 3],
    ["header nav text / header over hero", worst(t["muted-foreground"], header), 4.5],
    ["header title / header over hero", worst(t.foreground, header), 4.5],
    ["hero body text / glass", worst(t["glass-foreground"], glass), 4.5],
    ["hero muted text / glass", worst(t["glass-muted"], glass), 4.5],
    ["heading gradient / page + glass (large)", Math.min(worst(t["text-grad-a"], [t.background, ...glass]), worst(t["text-grad-b"], [t.background, ...glass])), 3],
  ] as const;
}

function block(theme: Theme, dark: boolean) {
  const vars = Object.entries(tokens(theme, dark)).map(([k, v]) => `--${k}:${v}`);
  theme.stops.forEach((s, i) => vars.push(`--g${i}:${s}`));
  vars.push(`--show-${theme.texture}:block`);
  return vars.join(";");
}

export function contrastFailures(list = themes) {
  return list.flatMap((th) =>
    [false, true].flatMap((dark) =>
      contrastChecks(th, dark)
        .filter(([, ratio, min]) => ratio < min)
        .map(([label, ratio, min]) => `${th.id} ${dark ? "dark" : "light"}: ${label} ${ratio.toFixed(2)} < ${min}`),
    ),
  );
}

// CSS for every theme; throws at build time if any misses WCAG AA.
export function themeCss() {
  const failures = contrastFailures(themes);
  if (failures.length) throw new Error("Theme contrast check failed:\n" + failures.join("\n"));
  return themes.map((th) => `:root[data-theme="${th.id}"]{${block(th, false)}}:root.dark[data-theme="${th.id}"]{${block(th, true)}}`).join("\n");
}
