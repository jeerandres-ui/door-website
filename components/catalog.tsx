"use client";

import { useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { DoorArt } from "@/components/door-art";
import { FilterGrid, type FilterDefinition } from "@/components/ui/filter-grid";
import { SpecPanel } from "@/components/spec-panel";
import { CATEGORY_LABEL, DOORS, type Door } from "@/lib/doors";

const FILTERS: FilterDefinition<Door>[] = [
  { id: "todas", label: "Todas", match: () => true },
  { id: "exterior", label: CATEGORY_LABEL.exterior, match: (d) => d.category === "exterior" },
  { id: "doble", label: CATEGORY_LABEL.doble, match: (d) => d.category === "doble" },
];

export function Catalog() {
  const [selected, setSelected] = useState<Door | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section id="catalogo" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Catálogo</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
              Una puerta para cada entrada, cada ambiente y cada normativa.
            </h2>
          </div>
          <p className="max-w-sm text-muted">
            Toca un modelo para ver medidas, herrajes y aislamiento. Todas son de acero e
            importadas en medidas fijas.
          </p>
        </div>

        <div data-reveal data-reveal-delay="1">
          <FilterGrid
            className="mt-10"
            label="Filtrar puertas por categoría"
            items={DOORS}
            filters={FILTERS}
            getKey={(d) => d.id}
            empty={
              <div>
                <p className="font-medium text-ink">Aún no tenemos modelos publicados en esta categoría.</p>
                <p className="mt-1 text-sm">Escríbenos y te enviamos opciones disponibles en sala.</p>
              </div>
            }
            renderItem={(door) => (
              <button
                type="button"
                onClick={() => setSelected(door)}
                aria-haspopup="dialog"
                className="group flex h-full w-full flex-col overflow-hidden rounded-lg border border-line bg-card text-left transition-shadow hover:shadow-[0_12px_30px_-18px_rgba(28,25,23,0.5)]"
              >
                <div className="relative grid aspect-[4/3] place-items-center bg-slate-100">
                  {door.image ? (
                    <Image
                      src={door.image}
                      alt={`Puerta ${door.name}`}
                      placeholder="blur"
                      sizes="(min-width: 1024px) 220px, 45vw"
                      className="h-[85%] w-auto drop-shadow-xl transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  ) : (
                    <DoorArt
                      variant={door.art}
                      className="h-[85%] w-auto transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
                        {CATEGORY_LABEL[door.category]}
                        {door.code ? <span className="text-bronze"> · {door.code}</span> : null}
                      </p>
                      <h3 className="mt-1 font-serif text-xl leading-snug">{door.name}</h3>
                    </div>
                    <ArrowUpRight
                      className="mt-1 size-5 shrink-0 text-muted transition-colors group-hover:text-bronze"
                      aria-hidden
                    />
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{door.summary}</p>
                  <div className="mt-auto flex items-center justify-end border-t border-line pt-3 text-sm">
                    <span className="font-medium text-bronze">Ver ficha</span>
                  </div>
                </div>
              </button>
            )}
          />
        </div>
      </div>

      <SpecPanel door={selected} onClose={close} />
    </section>
  );
}
