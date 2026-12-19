import Image, { type StaticImageData } from "next/image";
import { MapPin } from "lucide-react";
import choloma from "@/public/images/proyectos/choloma-n708.webp";
import roatan from "@/public/images/proyectos/roatan-s067.webp";
import sanPedroSula from "@/public/images/proyectos/san-pedro-sula.webp";
import comayagua from "@/public/images/proyectos/comayagua.webp";

/** Instalaciones reales. Para agregar una, sumar su foto aquí con modelo y lugar. */
const PROJECTS: { image: StaticImageData; model?: string; type: string; place: string; alt: string }[] = [
  {
    image: choloma,
    model: "N-708",
    type: "Acero de seguridad",
    place: "Choloma, Cortés",
    alt: "Puerta de acero negra N-708 con barras metálicas recién instalada en Choloma",
  },
  {
    image: roatan,
    model: "S-067",
    type: "Acero de seguridad",
    place: "Roatán, Islas de la Bahía",
    alt: "Puerta de acero café S-067 con paneles horizontales recién instalada en Roatán",
  },
  {
    image: sanPedroSula,
    type: "Acero de seguridad",
    place: "San Pedro Sula, Cortés",
    alt: "Puerta de acero negra con barras metálicas y tirador vertical largo recién instalada en San Pedro Sula",
  },
  {
    image: comayagua,
    type: "Negra efecto mármol",
    place: "Comayagua",
    alt: "Puerta de acero negra con efecto mármol instalada en Comayagua",
  },
];

export function Gallery() {
  return (
    <section id="instalaciones" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div data-reveal className="max-w-2xl">
          <p className="eyebrow">Instalaciones</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
            Proyectos entregados en Honduras
          </h2>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((p, i) => (
            <li
              key={p.alt}
              data-reveal
              data-reveal-delay={String(i % 4)}
              className="group relative aspect-[2/3] overflow-hidden rounded-lg bg-slate-200"
            >
              <Image
                src={p.image}
                alt={p.alt}
                placeholder="blur"
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5 pt-16 text-white">
                <p className="text-xs uppercase tracking-[0.14em] text-bronze-light">
                  {p.type}
                  {p.model ? ` · ${p.model}` : null}
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 font-serif text-xl">
                  <MapPin className="size-4 shrink-0" aria-hidden />
                  {p.place}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
