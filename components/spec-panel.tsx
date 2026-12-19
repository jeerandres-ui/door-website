"use client";

/**
 * Panel lateral de especificaciones. Patrón tomado de "Sheet"/"Adaptive Sheet"
 * (21st.dev/@shadcnspace/components/sheet-01, 21st.dev/@adit-firdaus/components/sheet):
 * hoja inferior en móvil, lateral derecha en escritorio, Escape y clic fuera cierran.
 */

import { useEffect, useRef, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, MessageCircle } from "lucide-react";
import Image from "next/image";
import { DoorArt } from "@/components/door-art";
import { CATEGORY_LABEL, type Door } from "@/lib/doors";

export function SpecPanel({ door, onClose }: { door: Door | null; onClose: () => void }) {
  const reduced = useReducedMotion();
  const desktop = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(min-width: 768px)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(min-width: 768px)").matches,
    () => false,
  );
  const hidden = desktop ? { x: "100%", y: 0 } : { x: 0, y: "100%" };
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!door) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocus.current?.focus({ preventScroll: true });
    };
  }, [door, onClose]);

  const rows: [string, string | undefined][] = door
    ? [
        ["Modelo", door.code],
        ["Categoría", CATEGORY_LABEL[door.category]],
        ["Material", door.material],
        ["Medidas", door.size],
        ["Espesor", door.thickness],
        ["Seguridad", door.security],
        ["Herrajes", door.hardware],
        ["Aislamiento", door.insulation],
        ["Resistencia al fuego", door.fireRating],
        ["Precio", door.price],
      ]
    : [];

  return (
    <AnimatePresence>
      {door ? (
        <div className="fixed inset-0 z-50">
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-ink/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            onClick={onClose}
          />
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="spec-title"
            className="absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col rounded-t-xl bg-paper shadow-2xl md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[480px] md:rounded-none"
            initial={reduced ? { opacity: 0 } : hidden}
            animate={reduced ? { opacity: 1 } : { x: 0, y: 0 }}
            exit={reduced ? { opacity: 0 } : hidden}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
              <div>
                <p className="eyebrow">{CATEGORY_LABEL[door.category]}</p>
                <h3 id="spec-title" className="mt-1 font-serif text-2xl">
                  {door.name}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar especificaciones"
                className="inline-grid size-11 shrink-0 place-items-center rounded-md border border-line hover:bg-white"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-6">
              <div className="grid h-72 place-items-center rounded-lg bg-slate-200">
                {door.image ? (
                  <Image
                    src={door.image}
                    alt={`Puerta ${door.name}`}
                    sizes="200px"
                    className="h-64 w-auto drop-shadow-xl"
                  />
                ) : (
                  <DoorArt variant={door.art} className="h-48 w-auto" />
                )}
              </div>
              <p className="mt-5 leading-relaxed text-muted">{door.summary}</p>

              <h4 className="mt-7 text-sm font-semibold">Especificaciones técnicas</h4>
              <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
                {rows
                  .filter(([, v]) => Boolean(v))
                  .map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 py-3">
                      <dt className="text-muted">{k}</dt>
                      <dd className="font-medium">{v}</dd>
                    </div>
                  ))}
              </dl>

              <h4 className="mt-7 text-sm font-semibold">Acabados disponibles</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {door.finishes.map((f) => (
                  <li key={f} className="rounded-full border border-line bg-white px-3 py-1 text-sm">
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-muted">
                Los datos entre [corchetes] son referenciales y se confirman en la cotización.
              </p>
            </div>

            <div className="grid gap-2 border-t border-line px-6 py-4 sm:grid-cols-2">
              <a
                href="#cotizar"
                onClick={(e) => {
                  e.preventDefault();
                  const url = new URL(window.location.href);
                  url.searchParams.set("modelo", door.name);
                  url.hash = "cotizar";
                  window.history.pushState(null, "", url);
                  window.dispatchEvent(new PopStateEvent("popstate"));
                  onClose();
                  setTimeout(() => document.getElementById("cotizar")?.scrollIntoView(), 0);
                }}
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-ink px-5 font-semibold text-white hover:bg-ink-soft"
              >
                Cotizar este modelo
              </a>
              <a
                href="#contacto"
                onClick={onClose}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-line px-5 font-semibold hover:bg-white"
              >
                <MessageCircle className="size-4" aria-hidden />
                Verlo en sala
              </a>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
