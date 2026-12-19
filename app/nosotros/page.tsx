import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SITE } from "@/lib/site";
import contenedor from "@/public/images/nosotros/contenedor.webp";
import carga from "@/public/images/nosotros/carga.webp";
import descarga from "@/public/images/nosotros/descarga.webp";
import bodega from "@/public/images/nosotros/bodega.webp";

export const metadata: Metadata = {
  title: `Nosotros | ${SITE.name}`,
  description:
    "Durante dos años hemos ayudado a propietarios, constructores y diseñadores con puertas de acero importadas, asesoría clara e instalación.",
};

const PHOTOS: { src: StaticImageData; alt: string; caption: string }[] = [
  {
    src: contenedor,
    alt: "Contenedor marítimo azul estacionado en la calle por la noche, recién llegado con un embarque de puertas",
    caption: "Llega el contenedor",
  },
  {
    src: carga,
    alt: "Contenedor abierto lleno de cajas de puertas acomodadas en fila",
    caption: "Puertas listas para descargar",
  },
  {
    src: descarga,
    alt: "Equipo de carga y descarga bajando las cajas de puertas del contenedor",
    caption: "Descarga del embarque",
  },
  {
    src: bodega,
    alt: "Bodega con cajas de puertas SOCOOL apiladas sobre tarimas",
    caption: "Inventario en bodega",
  },
];

export default function NosotrosPage() {
  return (
    <>
      <Header />
      <main id="contenido">
        <section className="bg-ink pb-16 pt-32 text-white md:pb-20 md:pt-40">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <p className="eyebrow !text-bronze-light">Nosotros</p>
            <h1 className="mt-4 max-w-3xl font-serif text-[2.6rem] font-medium leading-[1.05] sm:text-6xl">
              Puertas importadas, hechas para durar.
            </h1>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div data-reveal className="max-w-xl space-y-6 text-lg leading-relaxed text-ink-soft">
              <p>
                Durante dos años hemos ayudado a propietarios, constructores y diseñadores a
                transformar sus espacios con puertas importadas seleccionadas por su durabilidad,
                acabados y diseño atemporal. Cada modelo de nuestro catálogo busca equilibrar el
                rendimiento diario con una presencia arquitectónica cuidada, tanto para renovar una
                entrada como para equipar un proyecto completo.
              </p>
              <p>
                Nos enfocamos en ofrecer asesoría clara desde la elección hasta la instalación,
                trabajando con fabricantes confiables y respaldando la calidad de lo que
                suministramos. A medida que seguimos creciendo, nuestro compromiso se mantiene
                directo: materiales confiables, atención honesta y puertas hechas para durar.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href="/#catalogo"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-bronze px-6 font-semibold text-white transition-colors hover:bg-bronze-dark"
                >
                  Ver catálogo
                  <ArrowRight className="size-4" aria-hidden />
                </a>
                <a
                  href="/#cotizar"
                  className="inline-flex min-h-12 items-center justify-center rounded-md border border-line px-6 font-semibold text-ink transition-colors hover:bg-white"
                >
                  Solicitar cotización
                </a>
              </div>
            </div>

            <ul className="grid grid-cols-2 gap-3 sm:gap-4">
              {PHOTOS.map((p, i) => (
                <li key={p.caption} className={i % 2 === 1 ? "sm:translate-y-8" : ""}>
                  <figure data-reveal data-reveal-delay={String(i + 1)}>
                    <Image
                      src={p.src}
                      alt={p.alt}
                      placeholder="blur"
                      sizes="(min-width: 1024px) 18rem, 50vw"
                      className="aspect-[3/4] w-full rounded-lg object-cover"
                    />
                    <figcaption className="mt-2 text-sm text-muted">{p.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
