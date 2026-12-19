import { ArrowRight } from "lucide-react";
import { DoorShowcase } from "@/components/door-showcase";
import { SITE } from "@/lib/site";

const STATS = [
  { label: "Material", value: "Acero 100%", note: "Puertas importadas" },
  { label: "Garantía", value: "Incluida", note: "En todas nuestras puertas" },
];

const FINISHES = ["Acero 100%", "Importadas", "Negro mate", "Gris grafito", "Repuestos para todo"];

/**
 * Estructura adaptada de "Monochrome Stats Hero" (21st.dev/@shadcn/components/hero-15)
 * y la composición a pantalla completa de "Hero 12" (21st.dev/@felipemenezes098/components/hero-12).
 */
export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,#1e3a5f_0%,#0b1f3a_60%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-[minmax(0,1fr)] items-center gap-14 px-5 pb-12 pt-28 md:px-8 md:pt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
        <div className="relative z-40 max-w-2xl">
          <p className="eyebrow !text-bronze-light">{SITE.tagline}</p>
          <h1 className="mt-5 font-serif text-[2.6rem] font-medium leading-[1.05] sm:text-6xl lg:text-7xl">
            Protege lo que amas.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Puertas de seguridad de acero 100% importadas, sencillas y de puerta y media, para
            casas y negocios en todo el valle de Sula.
          </p>

          <ul aria-label="Características destacadas" className="mt-7 flex flex-wrap gap-2">
            {FINISHES.map((f) => (
              <li
                key={f}
                className="rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-slate-200"
              >
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#cotizar"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-bronze px-6 font-semibold text-white transition-colors hover:bg-bronze-dark"
            >
              Solicitar cotización
              <ArrowRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>

        <DoorShowcase />
      </div>

      <div className="relative border-t border-white/10 bg-ink/60 backdrop-blur-sm">
        <dl className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 md:px-8">
          {STATS.map((s, i) => (
            <div key={s.label} className="flex items-baseline justify-between gap-4 py-5 sm:block sm:px-6 sm:first:pl-0">
              <dt className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                {s.label}
                <span className="hidden font-mono text-[10px] text-slate-500 sm:inline">0{i + 1}</span>
              </dt>
              <dd className="sm:mt-2">
                <span className="block text-right font-serif text-2xl sm:text-left sm:text-3xl">{s.value}</span>
                <span className="mt-1 hidden text-sm text-slate-400 sm:block">{s.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
