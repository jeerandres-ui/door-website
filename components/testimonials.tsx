import { Quote } from "lucide-react";

/**
 * Comentarios reales de clientes en Facebook, tal como los escribieron.
 * Agrega aquí solo comentarios reales, con el nombre y la fecha que aparecen en la publicación.
 */
const COMMENTS = [
  {
    name: "Roxan Dilbert Castro",
    date: "Abril de 2026",
    text: "Compramos 2 y son excelentes, los recomendamos muy responsables y eficientes en su servicio 🤝 Excelentes precios, en comparación a otras empresas!",
  },
  {
    name: "Romero Rivera",
    date: "Abril de 2026",
    text: "Yo tengo de esas puertas esta buenisimas",
  },
  {
    name: "Santos Cerrato",
    date: "Octubre de 2026",
    text: "Yo tengo de esas y si son muy buenas y seguras",
  },
];

export function Testimonials() {
  return (
    <section id="comentarios" className="border-y border-line bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div data-reveal className="max-w-2xl">
          <p className="eyebrow">Comentarios</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {COMMENTS.map((c, i) => (
            <li key={c.name} data-reveal data-reveal-delay={String(i + 1)}>
              <figure className="flex h-full flex-col rounded-lg border border-line bg-paper p-6">
                <Quote className="size-6 text-bronze" aria-hidden />
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink">
                  <p>“{c.text}”</p>
                </blockquote>
                <figcaption className="mt-5 border-t border-line pt-4">
                  <p className="text-sm font-semibold text-ink">{c.name}</p>
                  <p className="mt-0.5 text-xs text-muted">Comentario en Facebook · {c.date}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
