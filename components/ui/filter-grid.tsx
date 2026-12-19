"use client";

/**
 * Adaptado de "Filter Grid" — 21st.dev/@ddoemonn/components/filter-grid
 * Se conservan: radiogroup con navegación por flechas, conteos por filtro,
 * reacomodo animado (motion) y anuncio aria-live.
 * Cambios: tokens del proyecto, retícula responsiva por clases (sin alto fijo),
 * textos en español y estado vacío configurable.
 */

import {
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const CELL = { type: "spring", stiffness: 520, damping: 34, mass: 0.45 } as const;
const MOVE = { type: "spring", stiffness: 260, damping: 34, mass: 0.8 } as const;
const EASE = [0.23, 1, 0.32, 1] as const;
const LEAVE = { duration: 0.14, ease: [0.4, 0, 1, 1] } as const;
const INSTANT = { duration: 0 } as const;

export type FilterDefinition<T> = {
  id: string;
  label: string;
  match: (item: T) => boolean;
};

export type FilterGridProps<T> = {
  items: readonly T[];
  filters: readonly FilterDefinition<T>[];
  getKey: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  label: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Clases de la retícula (columnas responsivas). */
  gridClassName?: string;
  empty?: ReactNode;
  className?: string;
};

export function FilterGrid<T>({
  items,
  filters,
  getKey,
  renderItem,
  label,
  value,
  defaultValue,
  onValueChange,
  gridClassName = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  empty = "No hay resultados para este filtro.",
  className = "",
}: FilterGridProps<T>) {
  const uid = useId();
  const gridId = `${uid}-grid`;
  const reduced = useReducedMotion();

  const fallback = filters[0]?.id ?? "";
  const [internal, setInternal] = useState(() => defaultValue ?? fallback);
  const requested = value ?? internal;
  const current = filters.find((f) => f.id === requested) ?? filters[0];
  const active = current?.id ?? fallback;

  const counts = useMemo(() => {
    const next: Record<string, number> = {};
    for (const f of filters) next[f.id] = items.filter(f.match).length;
    return next;
  }, [filters, items]);

  const visible = useMemo(() => {
    const f = filters.find((x) => x.id === active);
    return f ? items.filter(f.match) : [...items];
  }, [filters, items, active]);

  const chips = useRef<(HTMLButtonElement | null)[]>([]);

  const select = useCallback(
    (id: string) => {
      if (value === undefined) setInternal(id);
      if (id !== active) onValueChange?.(id);
    },
    [value, active, onValueChange],
  );

  const go = (i: number) => {
    const n = filters.length;
    const idx = (i + n) % n;
    chips.current[idx]?.focus();
    select(filters[idx].id);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const map: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: filters.length - 1,
    };
    if (e.key in map) {
      e.preventDefault();
      go(map[e.key]);
    }
  };

  const swap = reduced ? INSTANT : CELL;
  const step = reduced ? INSTANT : { layout: MOVE, duration: 0.2, ease: EASE };
  const leave = reduced ? INSTANT : LEAVE;
  const index = Math.max(0, filters.findIndex((f) => f.id === active));

  return (
    <div className={`w-full ${className}`}>
      <div
        role="radiogroup"
        aria-label={label}
        aria-controls={gridId}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {filters.map((filter, i) => {
          const on = i === index;
          return (
            <button
              key={filter.id}
              ref={(node) => {
                chips.current[i] = node;
              }}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              onClick={() => select(filter.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className="group relative inline-grid h-11 shrink-0 select-none place-items-center rounded-md px-4"
              style={{ touchAction: "manipulation" }}
            >
              {on ? (
                <motion.span
                  aria-hidden
                  layoutId={reduced ? undefined : `${uid}-thumb`}
                  transition={CELL}
                  className="absolute inset-0 rounded-md bg-ink"
                />
              ) : null}
              <span
                aria-hidden
                className={`pointer-events-none absolute inset-0 rounded-md border ${
                  on ? "border-transparent" : "border-line group-hover:border-muted"
                }`}
              />
              <span className="relative col-start-1 row-start-1 inline-grid">
                <motion.span
                  aria-hidden
                  initial={false}
                  animate={{ opacity: on ? 0 : 1 }}
                  transition={swap}
                  className="col-start-1 row-start-1 inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-ink"
                >
                  {filter.label}
                  <span className="text-xs tabular-nums text-muted">{counts[filter.id]}</span>
                </motion.span>
                <motion.span
                  aria-hidden
                  initial={false}
                  animate={{ opacity: on ? 1 : 0 }}
                  transition={swap}
                  className="col-start-1 row-start-1 inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-white"
                >
                  {filter.label}
                  <span className="text-xs tabular-nums text-bronze-light">{counts[filter.id]}</span>
                </motion.span>
                <span className="sr-only">
                  {filter.label}, {counts[filter.id]} de {items.length}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative mt-8">
        <ul id={gridId} tabIndex={-1} className={`grid gap-5 outline-none ${gridClassName}`}>
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((item) => (
              <motion.li
                key={getKey(item)}
                layout={reduced ? false : "position"}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98, transition: leave }}
                transition={step}
                className="min-w-0"
              >
                {renderItem(item)}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {visible.length === 0 ? (
          <div className="grid min-h-60 place-items-center rounded-lg border border-dashed border-line p-8 text-center text-muted">
            {empty}
          </div>
        ) : null}
      </div>

      <p aria-live="polite" className="sr-only">
        {current?.label}: se muestran {visible.length} de {items.length} modelos
      </p>
    </div>
  );
}

export default FilterGrid;
