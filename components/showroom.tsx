import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * Tarjetas de contacto inspiradas en "Contact Us Page"
 * (21st.dev/@clevision/components/shadcn-studio-contact-us-page-01).
 */
export function Showroom() {
  return (
    <section id="contacto" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <div data-reveal>
          <p className="eyebrow">Sala de exhibición</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
            Siente el acero, prueba los herrajes, abre las puertas.
          </h2>
          <p className="mt-5 max-w-lg text-muted">
            Visítanos para ver muestras de acabados, comparar cerraduras y recibir asesoría de
            nuestro equipo técnico. Atendemos sin cita; para proyectos grandes te recomendamos
            agendar.
          </p>

          <dl className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-line bg-white p-5">
              <dt className="flex items-center gap-2 text-sm font-semibold">
                <MapPin className="size-4 text-bronze" aria-hidden /> Dirección
              </dt>
              <dd className="mt-2 text-sm text-muted">{SITE.address}</dd>
              <dd className="mt-3">
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-bronze underline-offset-4 hover:underline">
                  Cómo llegar
                </a>
              </dd>
            </div>
            <div className="rounded-lg border border-line bg-white p-5">
              <dt className="flex items-center gap-2 text-sm font-semibold">
                <Clock className="size-4 text-bronze" aria-hidden /> Horario
              </dt>
              {SITE.hours.map((h) => (
                <dd key={h.days} className="mt-2 flex justify-between gap-3 text-sm text-muted">
                  <span>{h.days}</span>
                  <span className="text-right">{h.time}</span>
                </dd>
              ))}
            </div>
            <div className="rounded-lg border border-line bg-white p-5">
              <dt className="flex items-center gap-2 text-sm font-semibold">
                <Phone className="size-4 text-bronze" aria-hidden /> Teléfono y WhatsApp
              </dt>
              {SITE.phones.map((p) => (
                <dd key={p.href} className="mt-1 first-of-type:mt-2">
                  <a href={p.href} className="inline-flex min-h-11 items-center text-sm text-muted hover:text-ink">
                    {p.label}
                  </a>
                </dd>
              ))}
            </div>
            <div className="rounded-lg border border-line bg-white p-5">
              <dt className="flex items-center gap-2 text-sm font-semibold">
                <Mail className="size-4 text-bronze" aria-hidden /> Correo
              </dt>
              <dd className="mt-2">
                <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center break-all text-sm text-muted hover:text-ink">
                  {SITE.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div data-reveal data-reveal-delay="2" className="relative min-h-80 overflow-hidden rounded-xl border border-line bg-slate-200">
          <iframe
            src={SITE.mapsEmbedUrl}
            title={`Mapa de ubicación de ${SITE.name} en el Barrio Paz Barahona, San Pedro Sula`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
