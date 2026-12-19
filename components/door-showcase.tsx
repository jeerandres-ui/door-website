"use client";

import { useCallback, useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DOORS as CATALOG } from "@/lib/doors";

type Door = { src: StaticImageData; name: string; alt: string };

/** Las mismas fotos recortadas del catálogo, en el mismo orden. */
const DOORS: Door[] = CATALOG.flatMap((d) =>
  d.image ? [{ src: d.image, name: d.name, alt: `Puerta ${d.name}: ${d.summary}` }] : [],
);

const AUTOPLAY_MS = 5000;

/**
 * Posición de cada puerta según su distancia a la activa: al frente, un abanico
 * de dos puertas por lado y el resto escondidas detrás.
 */
function placement(offset: number, total: number) {
  const d = offset <= total / 2 ? offset : offset - total;
  const side = Math.sign(d);
  switch (Math.abs(d)) {
    case 0:
      return { x: 0, scale: 1, rotate: 0, z: 30, opacity: 1, dim: 1, visible: true };
    case 1:
      return { x: 58 * side, scale: 0.76, rotate: -20 * side, z: 20, opacity: 0.75, dim: 0.55, visible: true };
    case 2:
      return { x: 86 * side, scale: 0.58, rotate: -30 * side, z: 10, opacity: 0.4, dim: 0.4, visible: true };
    default:
      return { x: 0, scale: 0.5, rotate: 0, z: 0, opacity: 0, dim: 0.3, visible: false };
  }
}

/**
 * Vitrina giratoria de puertas para la portada: la puerta activa al frente con luz,
 * las demás en abanico detrás. Avanza sola cada pocos segundos (salvo con movimiento
 * reducido) y se detiene al pasar el cursor o enfocar los controles.
 */
export function DoorShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const total = DOORS.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const go = useCallback((i: number) => setActive(((i % total) + total) % total), [total]);

  const autoplay = !paused && !reduced;
  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(() => go(active + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [autoplay, active, go]);

  const current = DOORS[active];

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Modelos de puertas"
      className="relative mx-auto w-full max-w-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative h-[360px] [perspective:1400px] sm:h-[440px] lg:h-[min(62vh,560px)]">
        {/* Luz de fondo y sombra de piso */}
        <div
          aria-hidden
          className="absolute left-1/2 top-[8%] h-[80%] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(147,197,253,0.35),transparent)] blur-2xl"
        />
        <div
          aria-hidden
          className="absolute bottom-0 left-1/2 h-8 w-[60%] -translate-x-1/2 rounded-[100%] bg-black/50 blur-xl"
        />

        {DOORS.map((door, i) => {
          const offset = (i - active + total) % total;
          const p = placement(offset, total);
          const isActive = offset === 0;
          return (
            <button
              key={door.name}
              type="button"
              onClick={() => go(i)}
              tabIndex={isActive || !p.visible ? -1 : 0}
              aria-hidden={isActive || !p.visible || undefined}
              aria-label={isActive ? undefined : `Ver ${door.name}`}
              className="absolute bottom-0 left-1/2 h-full origin-bottom cursor-pointer transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{
                transform: `translateX(calc(-50% + ${p.x}%)) scale(${p.scale}) rotateY(${p.rotate}deg)`,
                zIndex: p.z,
                opacity: p.opacity,
                filter: `brightness(${p.dim})`,
                pointerEvents: isActive || !p.visible ? "none" : "auto",
              }}
            >
              <Image
                src={door.src}
                alt=""
                preload={i === 0}
                loading={i === 0 ? undefined : "eager"}
                sizes="(min-width: 1024px) 300px, 200px"
                className={`h-full w-auto rounded-[3px] ${
                  isActive ? "shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)]" : "shadow-xl"
                }`}
              />
            </button>
          );
        })}

        {/* La puerta activa, descrita para lectores de pantalla */}
        <p className="sr-only" aria-live={autoplay ? "off" : "polite"}>
          {`Modelo ${active + 1} de ${total}: ${current.alt}`}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-xs tracking-[0.2em] text-slate-400">
            {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>
          <p className="mt-1 font-serif text-lg leading-snug text-white sm:text-xl">{current.name}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => go(active - 1)}
            aria-label="Puerta anterior"
            className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            aria-label="Puerta siguiente"
            className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <div className="mt-4 flex gap-2" aria-hidden>
        {DOORS.map((door, i) => (
          <span
            key={door.name}
            className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-white/15"
          >
            <span
              key={`${active}-${autoplay}`}
              className={`absolute inset-y-0 left-0 rounded-full bg-bronze-light ${
                i < active ? "w-full" : i === active ? (autoplay ? "animate-[showcase-progress_5s_linear_forwards]" : "w-full") : "w-0"
              }`}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
