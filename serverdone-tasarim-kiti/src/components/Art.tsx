import { motion } from "motion/react";
import markSvg from "../assets/logo_mark.svg?raw";
import wordSvg from "../assets/logo_word.svg?raw";
import { cn } from "../lib/utils";

export function Logo({ className, word = true }: { className?: string; word?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-logo", className)} aria-label="Serverdone">
      <span className="h-8 w-6 [&_svg]:h-full [&_svg]:w-full" dangerouslySetInnerHTML={{ __html: markSvg }} />
      {word && <span className="h-[15px] w-[108px] [&_svg]:h-full [&_svg]:w-full" dangerouslySetInnerHTML={{ __html: wordSvg }} />}
    </span>
  );
}

/* İzometrik sunucu: logodaki üç katlı plaka formundan türetilmiş, özgün çizim.
   built: kaç plakanın yerinde olduğu (0-3). Animasyon plakaları yukarıdan indirir. */
const PLATES = [
  { top: "#4DB0FF", left: "#2780FA", right: "#1F6AE6" },
  { top: "#3A92FC", left: "#1F6AE6", right: "#1956D4" },
  { top: "#2C74F0", left: "#1956D4", right: "#163CC6" },
];

function Plate({ y, i, lights, blink }: { y: number; i: number; lights: boolean; blink: boolean }) {
  const c = PLATES[i];
  const cx = 160, w = 104, d = 52, t = 30;
  const top = `${cx},${y} ${cx + w},${y + d} ${cx},${y + 2 * d} ${cx - w},${y + d}`;
  const left = `${cx - w},${y + d} ${cx},${y + 2 * d} ${cx},${y + 2 * d + t} ${cx - w},${y + d + t}`;
  const right = `${cx},${y + 2 * d} ${cx + w},${y + d} ${cx + w},${y + d + t} ${cx},${y + 2 * d + t}`;
  return (
    <g>
      <polygon points={left} fill={c.left} />
      <polygon points={right} fill={c.right} />
      <polygon points={top} fill={c.top} />
      <polygon points={top} fill="url(#sd-top-sheen)" />
      {/* ön yüzde havalandırma çizgileri */}
      {[0, 1, 2].map((k) => (
        <line key={k} x1={cx - w + 14 + k * 12} y1={y + d + 12 + k * 6} x2={cx - w + 14 + k * 12} y2={y + d + 22 + k * 6} stroke="rgba(255,255,255,.28)" strokeWidth="3" strokeLinecap="round" />
      ))}
      {lights && [0, 1, 2].map((k) => (
        <circle key={k} cx={cx + 22 + k * 16} cy={y + 2 * d + t / 2 - 6 - k * 8} r="3.6" fill={k === 0 ? "#5EF0A0" : "#E8F4FF"} className={blink && k === 0 ? "animate-blink" : undefined} style={{ animationDelay: `${i * 0.3}s` }} />
      ))}
    </g>
  );
}

export function IsoServer({ built = 3, className, lights = true, blink = true, glow = false, badge }: { built?: number; className?: string; lights?: boolean; blink?: boolean; glow?: boolean; badge?: "check" | "plus" | "alert" | null }) {
  const gap = 58;
  const base = 40;
  return (
    <svg viewBox="0 0 320 320" className={cn("overflow-visible", className)} role="img" aria-label="Server illustration">
      <defs>
        <linearGradient id="sd-top-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="sd-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#3AA3FD" stopOpacity=".45" />
          <stop offset="1" stopColor="#3AA3FD" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* zemin gölgesi */}
      <ellipse cx="160" cy={base + 2 * gap + 150} rx="128" ry="34" fill="#0E1A3A" opacity=".10" />
      {glow && <circle cx="160" cy="170" r="150" fill="url(#sd-glow)" />}
      {/* boş yuvalar (henüz gelmemiş plakalar) */}
      {[2, 1, 0].map((i) => {
        const y = base + i * gap;
        const ghost = i >= built;
        return ghost ? (
          <polygon key={`g${i}`} points={`160,${y + 30} 264,${y + 82} 160,${y + 134} 56,${y + 82}`} fill="none" stroke="currentColor" strokeOpacity=".18" strokeDasharray="6 6" strokeWidth="2" />
        ) : null;
      })}
      {[2, 1, 0].map((i) => {
        const idx = 2 - i; // alttan üste kurulur
        const y = base + i * gap;
        const show = idx < built;
        return (
          <motion.g key={i} initial={false} animate={{ opacity: show ? 1 : 0, y: show ? 0 : -60 }} transition={{ type: "spring", stiffness: 160, damping: 18, delay: show ? 0.05 : 0 }}>
            <Plate y={y} i={i} lights={lights && show} blink={blink} />
          </motion.g>
        );
      })}
      {badge && (
        <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: .2 }} style={{ transformOrigin: "262px 60px" }}>
          <circle cx="262" cy="60" r="26" fill={badge === "alert" ? "#D92D20" : badge === "check" ? "#16A34A" : "#F27A1A"} />
          <circle cx="262" cy="60" r="26" fill="none" stroke="#fff" strokeWidth="4" />
          {badge === "check" && <path d="M250 60l8 8 15-16" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          {badge === "plus" && <path d="M262 48v24M250 60h24" stroke="#fff" strokeWidth="5" strokeLinecap="round" />}
          {badge === "alert" && <path d="M262 48v15M262 72v1" stroke="#fff" strokeWidth="5" strokeLinecap="round" />}
        </motion.g>
      )}
    </svg>
  );
}

/* Küçük dekor: dağınık izometrik küpler (kayıt ekranı arka planı) */
export function IsoCube({ x, y, s = 1, o = 1 }: { x: number; y: number; s?: number; o?: number }) {
  const w = 18 * s, d = 9 * s, t = 14 * s;
  return (
    <g opacity={o}>
      <polygon points={`${x - w},${y + d} ${x},${y + 2 * d} ${x},${y + 2 * d + t} ${x - w},${y + d + t}`} fill="#2780FA" />
      <polygon points={`${x},${y + 2 * d} ${x + w},${y + d} ${x + w},${y + d + t} ${x},${y + 2 * d + t}`} fill="#163CC6" />
      <polygon points={`${x},${y} ${x + w},${y + d} ${x},${y + 2 * d} ${x - w},${y + d}`} fill="#3AA3FD" />
    </g>
  );
}
