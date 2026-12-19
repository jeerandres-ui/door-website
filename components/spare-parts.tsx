import { ArrowRight, DoorOpen, Eye, KeyRound, Lock, Wrench } from "lucide-react";
import { SITE } from "@/lib/site";

const PARTS = [
  { icon: Lock, label: "Cerraduras" },
  { icon: KeyRound, label: "Llaves y cilindros" },
  { icon: DoorOpen, label: "Manijas y tiradores" },
  { icon: Wrench, label: "Bisagras" },
  { icon: Eye, label: "Mirillas" },
];

const MESSAGE = "Hola, necesito un repuesto para mi puerta.";

/** Aviso de repuestos: tenemos repuestos para todo lo que vendemos. */
export function SpareParts() {
  const href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <section id="repuestos" className="py-4 md:py-8">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div
          data-reveal
          className="grid items-center gap-10 overflow-hidden rounded-2xl bg-ink px-6 py-12 text-white sm:px-10 md:py-14 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:px-14"
        >
          <div>
            <p className="eyebrow !text-bronze-light">Repuestos</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
              Tenemos repuestos para todo.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
              Si a tu puerta se le daña una pieza, no tienes que cambiarla completa. Tenemos
              repuestos para todas nuestras puertas. Escríbenos y te ayudamos a encontrar el
              que necesitas.
            </p>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-6 font-semibold text-ink transition-colors hover:bg-slate-200"
            >
              Consultar un repuesto
              <ArrowRight className="size-4" aria-hidden />
            </a>
          </div>

          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {PARTS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex flex-col gap-3 rounded-lg border border-white/10 bg-white/5 p-4"
              >
                <Icon className="size-6 text-bronze-light" aria-hidden />
                <span className="text-sm font-medium leading-snug">{label}</span>
              </li>
            ))}
            <li className="flex flex-col justify-center rounded-lg border border-dashed border-white/25 p-4 text-sm font-medium text-slate-300">
              …y mucho más
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
