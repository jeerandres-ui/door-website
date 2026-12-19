/**
 * Ilustración vectorial de puerta usada como marcador de imagen
 * mientras no haya fotografías reales del producto.
 */
import { useId } from "react";

export type DoorVariant =
  | "wood"
  | "steel"
  | "fiberglass"
  | "flat"
  | "grooved"
  | "barn"
  | "pivot"
  | "glass"
  | "fire"
  | "commercial";

const PALETTE: Record<DoorVariant, { a: string; b: string; detail: string; handle: string }> = {
  wood: { a: "#7c3f1d", b: "#4a230f", detail: "#3a1b0b", handle: "#d4a24c" },
  steel: { a: "#3f3f46", b: "#1f1f23", detail: "#52525b", handle: "#a1a1aa" },
  fiberglass: { a: "#a1683a", b: "#6b3f1f", detail: "#5a3418", handle: "#d4a24c" },
  flat: { a: "#f5f5f4", b: "#d6d3d1", detail: "#e7e5e4", handle: "#44403c" },
  grooved: { a: "#c99a63", b: "#9c6f3f", detail: "#87592e", handle: "#44403c" },
  barn: { a: "#8b6a4c", b: "#5e4630", detail: "#4a3624", handle: "#1c1917" },
  pivot: { a: "#5b4636", b: "#2f241b", detail: "#4a392c", handle: "#d4a24c" },
  glass: { a: "#d8e3e6", b: "#a9bcc2", detail: "#1c1917", handle: "#e7e5e4" },
  fire: { a: "#9ca3af", b: "#6b7280", detail: "#7b828e", handle: "#1c1917" },
  commercial: { a: "#57534e", b: "#292524", detail: "#78716c", handle: "#d6d3d1" },
};

export function DoorArt({
  variant,
  className = "",
  title,
}: {
  variant: DoorVariant;
  className?: string;
  title?: string;
}) {
  const c = PALETTE[variant];
  const gid = `door-${variant}-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const tall = variant === "pivot";
  const w = tall ? 140 : 110;
  const x = (200 - w) / 2;

  return (
    <svg
      viewBox="0 0 200 300"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c.a} />
          <stop offset="1" stopColor={c.b} />
        </linearGradient>
      </defs>
      {/* Marco */}
      <rect x={x - 8} y={22} width={w + 16} height={266} fill="#1c1917" opacity="0.85" />
      {/* Hoja */}
      <rect x={x} y={30} width={w} height={258} fill={`url(#${gid})`} />

      {variant === "wood" || variant === "fiberglass" ? (
        <g fill="none" stroke={c.detail} strokeWidth="3">
          <rect x={x + 14} y={46} width={w - 28} height={90} />
          <rect x={x + 14} y={150} width={(w - 36) / 2} height={122} />
          <rect x={x + 22 + (w - 36) / 2} y={150} width={(w - 36) / 2} height={122} />
        </g>
      ) : null}
      {variant === "fiberglass" ? (
        <rect x={x + 22} y={54} width={w - 44} height={74} fill="#e7e5e4" opacity="0.55" />
      ) : null}

      {variant === "steel" || variant === "commercial" ? (
        <g stroke={c.detail} strokeWidth="2">
          <line x1={x + 10} y1={110} x2={x + w - 10} y2={110} />
          <line x1={x + 10} y1={210} x2={x + w - 10} y2={210} />
        </g>
      ) : null}
      {variant === "commercial" ? (
        <rect x={x + 30} y={50} width={w - 60} height={44} fill="#e7e5e4" opacity="0.4" />
      ) : null}

      {variant === "grooved" ? (
        <g stroke={c.detail} strokeWidth="2">
          {Array.from({ length: 11 }, (_, i) => (
            <line key={i} x1={x + 8} y1={52 + i * 20} x2={x + w - 8} y2={52 + i * 20} />
          ))}
        </g>
      ) : null}

      {variant === "barn" ? (
        <g>
          <rect x={x - 30} y={14} width={w + 60} height={6} fill="#1c1917" />
          <g fill="none" stroke={c.detail} strokeWidth="5">
            <rect x={x + 6} y={36} width={w - 12} height={246} />
            <line x1={x + 6} y1={36} x2={x + w - 6} y2={282} />
          </g>
        </g>
      ) : null}

      {variant === "pivot" ? (
        <g stroke={c.detail} strokeWidth="1.5" opacity="0.8">
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={x + 14 + i * 14} y1={34} x2={x + 14 + i * 14} y2={284} />
          ))}
        </g>
      ) : null}

      {variant === "glass" ? (
        <g>
          <rect x={x} y={30} width={w} height={258} fill="none" stroke={c.detail} strokeWidth="6" />
          <line x1={x + 20} y1={60} x2={x + 50} y2={30} stroke="#fff" strokeWidth="4" opacity="0.6" />
          <line x1={x + 20} y1={90} x2={x + 80} y2={30} stroke="#fff" strokeWidth="2" opacity="0.5" />
        </g>
      ) : null}

      {variant === "fire" ? (
        <g>
          <rect x={x + 12} y={150} width={w - 24} height={10} fill="#1c1917" />
          <rect x={x + 30} y={56} width={w - 60} height={50} fill="#e7e5e4" opacity="0.5" />
          <circle cx={100} cy={240} r={12} fill="#b91c1c" opacity="0.85" />
        </g>
      ) : null}

      {/* Manija */}
      {variant === "pivot" ? (
        <rect x={x + w - 22} y={110} width={6} height={100} rx={3} fill={c.handle} />
      ) : variant === "glass" ? (
        <rect x={x + w - 20} y={130} width={5} height={60} rx={2.5} fill={c.handle} />
      ) : variant !== "fire" ? (
        <g fill={c.handle}>
          <circle cx={x + w - 16} cy={164} r={5} />
          <rect x={x + w - 30} y={161} width={14} height={5} rx={2.5} />
        </g>
      ) : null}
    </svg>
  );
}
