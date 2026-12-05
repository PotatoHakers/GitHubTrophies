import { Resvg } from "@resvg/resvg-js";
import { PNG } from "pngjs";
import * as gifenc from "gifenc";

type GifencExports = {
  GIFEncoder?: typeof gifenc.GIFEncoder;
  applyPalette?: typeof gifenc.applyPalette;
  quantize?: typeof gifenc.quantize;
};

const gifencRuntime = gifenc as unknown as GifencExports & { default?: unknown };
const gifencDefault = gifencRuntime.default;
const gifencFallback = gifencDefault as GifencExports | undefined;

const createGifEncoder = gifencRuntime.GIFEncoder
  ?? gifencFallback?.GIFEncoder
  ?? (typeof gifencDefault === "function"
    ? gifencDefault as typeof gifenc.GIFEncoder
    : undefined);
const applyColorPalette = gifencRuntime.applyPalette ?? gifencFallback?.applyPalette;
const quantizeColors = gifencRuntime.quantize ?? gifencFallback?.quantize;
import type { AchievementState } from "../types.js";
import { TOKYO_NIGHT as C } from "../config/theme.js";

function easeOutBack(value: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(value - 1, 3) + c1 * Math.pow(value - 1, 2);
}

function makeFrameSvg(progress: number, color: string, title: string): string {
  const eased = easeOutBack(progress);
  const scale = Math.max(0.05, Math.min(1.12, eased));
  const translateY = 13 * (1 - progress);
  const ringProgress = Math.min(1, progress * 1.25);
  const dashOffset = 201 * (1 - ringProgress);
  const opacity = Math.min(1, progress * 3.2);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="0 0 112 112">
    <rect width="112" height="112" rx="20" fill="${C.background}"/>
    <circle cx="56" cy="56" r="43" fill="${C.surface}" stroke="${C.border}" stroke-width="1.5"/>
    <circle cx="56" cy="56" r="32" fill="none" stroke="${C.muted}" stroke-opacity=".35" stroke-width="3"/>
    <circle cx="56" cy="56" r="32" fill="none" stroke="${color}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="201" stroke-dashoffset="${dashOffset}" transform="rotate(-90 56 56)"/>
    <g transform="translate(56 ${52 + translateY}) scale(${scale})" opacity="${opacity}">
      <path d="M-13 -17h26v11c0 11-5 18-13 18S-13 5-13-6v-11Z" fill="${color}" fill-opacity=".18" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M-13 -12h-7v6c0 7 4 11 11 12M13 -12h7v6c0 7-4 11-11 12M-7 15h14M-4 10v5M4 10v5M-9 21h18" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="m0-14 2.5 5 5 .7-3.7 3.6.9 5.1L0-2l-4.7 2.4.9-5.1-3.7-3.6 5-.7L0-14Z" fill="${color}" opacity=".95"/>
    </g>
    <path d="M22 23l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5ZM88 70l1.5 3.5 3.5 1.5-3.5 1.5L88 80l-1.5-3.5L83 75l3.5-1.5L88 70Z" fill="${C.yellow}" opacity="${Math.max(0, (progress - .55) * 2.2)}"/>
    <text x="56" y="101" text-anchor="middle" fill="${C.textMuted}" font-family="Arial,sans-serif" font-size="7" letter-spacing="1.1">${title.toUpperCase().slice(0, 18)}</text>
  </svg>`;
}

export async function renderIntroGif(achievement: AchievementState): Promise<Uint8Array> {
  const frameCount = 16;
  const width = 112;
  const height = 112;
  if (!createGifEncoder || !applyColorPalette || !quantizeColors) {
    throw new Error("The installed gifenc package does not expose the required encoder and palette functions.");
  }

  const encoder = createGifEncoder();
  let globalPalette: ReturnType<typeof gifenc.quantize> | undefined;

  for (let frame = 0; frame < frameCount; frame += 1) {
    const progress = frame / (frameCount - 1);
    const color = achievement.unlockedTier?.color ?? C.blue;
    const svg = makeFrameSvg(progress, color, achievement.definition.title);
    const pngBuffer = new Resvg(svg, { fitTo: { mode: "width", value: width } }).render().asPng();
    const decoded = PNG.sync.read(Buffer.from(pngBuffer));
    const rgba = new Uint8Array(decoded.data);

    if (!globalPalette) globalPalette = quantizeColors(rgba, 256);
    const indexed = applyColorPalette(rgba, globalPalette);
    const delay = frame === frameCount - 1 ? 1_000 : 65;
    const frameOptions = frame === 0
      ? { palette: globalPalette, delay, repeat: -1, dispose: 1 }
      : { delay, dispose: 1 };
    encoder.writeFrame(indexed, width, height, frameOptions);
  }

  encoder.finish();
  return encoder.bytes();
}
