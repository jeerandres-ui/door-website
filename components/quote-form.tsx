"use client";

/**
 * Estructura adaptada de "Contact 01 - Project Inquiry Form"
 * (21st.dev/@shadcnspace/components/contact-01): columna informativa + tarjeta de formulario.
 *
 * Sin backend: al enviar, arma el mensaje y abre WhatsApp con la solicitud.
 * Para guardar solicitudes en correo/CRM, conecta `onSubmit` a una Server Action o API.
 */

import { useEffect, useId, useState, type FormEvent } from "react";
import { CheckCircle2, Ruler, ShieldCheck } from "lucide-react";
import { CATEGORY_LABEL } from "@/lib/doors";
import { SITE } from "@/lib/site";

type Errors = Partial<Record<"nombre" | "telefono" | "correo" | "zona" | "categoria", string>>;

const inputBase =
  "mt-1.5 block w-full rounded-md border bg-white px-3.5 py-3 text-base text-ink placeholder:text-slate-400 focus:border-bronze focus:outline-none focus:ring-2 focus:ring-bronze/30";

export function QuoteForm() {
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [modelo, setModelo] = useState("");

  useEffect(() => {
    const sync = () => {
      const m = new URLSearchParams(window.location.search).get("modelo");
      if (m) setModelo(m);
    };
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const id = (name: string) => `${uid}-${name}`;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const next: Errors = {};
    if (get("nombre").length < 2) next.nombre = "Escribe tu nombre completo.";
    if (!/^[\d\s+()-]{8,}$/.test(get("telefono"))) next.telefono = "Ingresa un número válido, por ejemplo 9999-9999.";
    if (get("correo") && !/^\S+@\S+\.\S+$/.test(get("correo"))) next.correo = "Revisa el formato del correo.";
    if (!get("categoria")) next.categoria = "Elige el tipo de puerta.";

    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(id(first))?.focus();
      return;
    }

    setStatus("sending");
    const lines = [
      "Hola, quiero solicitar una cotización.",
      `Nombre: ${get("nombre")}`,
      `Teléfono: ${get("telefono")}`,
      get("correo") && `Correo: ${get("correo")}`,
      `Tipo de puerta: ${get("categoria")}`,
      get("modelo") && `Modelo de interés: ${get("modelo")}`,
      `Cantidad: ${get("cantidad") || "1"}`,
      (get("ancho") || get("alto")) && `Medidas aprox.: ${get("ancho") || "?"} × ${get("alto") || "?"} cm`,
      get("zona") && `Zona: ${get("zona")}`,
      get("mensaje") && `Detalles: ${get("mensaje")}`,
    ].filter(Boolean);

    const url = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("sent");
  }

  const field = (name: keyof Errors) =>
    `${inputBase} ${errors[name] ? "border-danger" : "border-line"}`;

  const errorText = (name: keyof Errors) =>
    errors[name] ? (
      <p id={id(`${name}-error`)} className="mt-1.5 text-sm text-danger">
        {errors[name]}
      </p>
    ) : null;

  return (
    <section id="cotizar" className="bg-ink py-20 text-white md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div data-reveal>
          <p className="eyebrow !text-bronze-light">Cotización</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
            Cuéntanos de tu proyecto y te respondemos en menos de [24] horas.
          </h2>
          <p className="mt-5 max-w-md text-slate-300">
            Nuestras puertas son importadas en medidas fijas. Escríbenos el ancho y alto de tu vano
            y te decimos qué modelo le queda.
          </p>
          <ul className="mt-10 space-y-5 text-slate-200">
            <li className="flex gap-3">
              <Ruler className="mt-0.5 size-5 shrink-0 text-bronze-light" aria-hidden />
              <span>Medidas fijas de importación: compara tu vano con la ficha de cada modelo.</span>
            </li>
            <li className="flex gap-3">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-bronze-light" aria-hidden />
              <span>
                Instalación por personal propio: L 1,500 por puerta, o L 2,000 si requiere ajustes
                adicionales. Todas nuestras puertas tienen garantía.
              </span>
            </li>
          </ul>
        </div>

        <div data-reveal data-reveal-delay="2" className="rounded-xl bg-paper p-6 text-ink shadow-2xl sm:p-8">
          {status === "sent" ? (
            <div role="status" className="flex min-h-[28rem] flex-col items-center justify-center text-center">
              <CheckCircle2 className="size-12 text-bronze" aria-hidden />
              <h3 className="mt-4 font-serif text-2xl">¡Gracias! Tu solicitud está lista.</h3>
              <p className="mt-2 max-w-sm text-muted">
                Abrimos WhatsApp con tus datos para que nos envíes el mensaje. Si no se abrió,
                llámanos al {SITE.phones.map((p) => p.label).join(" o al ")}.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 inline-flex min-h-11 items-center rounded-md border border-line px-5 font-semibold hover:bg-white"
              >
                Enviar otra solicitud
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} aria-describedby={id("req")}>
              <p id={id("req")} className="text-xs text-muted">
                Los campos con * son obligatorios.
              </p>

              <div className="mt-3 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor={id("nombre")} className="text-sm font-medium">Nombre completo *</label>
                  <input id={id("nombre")} name="nombre" autoComplete="name" placeholder="Ej. María López"
                    aria-invalid={!!errors.nombre} aria-describedby={errors.nombre ? id("nombre-error") : undefined}
                    className={field("nombre")} />
                  {errorText("nombre")}
                </div>
                <div>
                  <label htmlFor={id("telefono")} className="text-sm font-medium">Teléfono / WhatsApp *</label>
                  <input id={id("telefono")} name="telefono" type="tel" inputMode="tel" autoComplete="tel" placeholder="Ej. 9999-9999"
                    aria-invalid={!!errors.telefono} aria-describedby={errors.telefono ? id("telefono-error") : undefined}
                    className={field("telefono")} />
                  {errorText("telefono")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor={id("correo")} className="text-sm font-medium">Correo electrónico <span className="font-normal text-muted">(opcional)</span></label>
                  <input id={id("correo")} name="correo" type="email" autoComplete="email" placeholder="tucorreo@ejemplo.com"
                    aria-invalid={!!errors.correo} aria-describedby={errors.correo ? id("correo-error") : undefined}
                    className={field("correo")} />
                  {errorText("correo")}
                </div>
                <div>
                  <label htmlFor={id("categoria")} className="text-sm font-medium">Tipo de puerta *</label>
                  <select id={id("categoria")} name="categoria" defaultValue=""
                    aria-invalid={!!errors.categoria} aria-describedby={errors.categoria ? id("categoria-error") : undefined}
                    className={field("categoria")}>
                    <option value="" disabled>Selecciona una opción</option>
                    {Object.values(CATEGORY_LABEL).map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                    <option value="Aún no sé">Aún no sé, necesito asesoría</option>
                  </select>
                  {errorText("categoria")}
                </div>
                <div>
                  <label htmlFor={id("cantidad")} className="text-sm font-medium">Cantidad de puertas</label>
                  <input id={id("cantidad")} name="cantidad" type="number" min={1} inputMode="numeric" placeholder="1"
                    className={`${inputBase} border-line`} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor={id("modelo")} className="text-sm font-medium">Modelo de interés <span className="font-normal text-muted">(opcional)</span></label>
                  <input id={id("modelo")} name="modelo" value={modelo} onChange={(e) => setModelo(e.target.value)}
                    placeholder="Ej. Acero de seguridad" className={`${inputBase} border-line`} />
                </div>

                <fieldset className="sm:col-span-2">
                  <legend className="text-sm font-medium">Medidas aproximadas del vano</legend>
                  <div className="mt-1.5 grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor={id("ancho")} className="sr-only">Ancho en centímetros</label>
                      <input id={id("ancho")} name="ancho" inputMode="decimal" placeholder="Ancho (cm)"
                        className={`${inputBase} mt-0 border-line`} />
                    </div>
                    <div>
                      <label htmlFor={id("alto")} className="sr-only">Alto en centímetros</label>
                      <input id={id("alto")} name="alto" inputMode="decimal" placeholder="Alto (cm)"
                        className={`${inputBase} mt-0 border-line`} />
                    </div>
                  </div>
                </fieldset>

                <div className="sm:col-span-2">
                  <label htmlFor={id("zona")} className="text-sm font-medium">
                    Colonia o zona <span className="font-normal text-muted">(opcional)</span>
                  </label>
                  <input id={id("zona")} name="zona" autoComplete="address-level3" placeholder="Ej. Col. Trejo, SPS"
                    aria-invalid={!!errors.zona} aria-describedby={errors.zona ? id("zona-error") : undefined}
                    className={field("zona")} />
                  {errorText("zona")}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor={id("mensaje")} className="text-sm font-medium">Detalles del proyecto</label>
                  <textarea id={id("mensaje")} name="mensaje" rows={4}
                    placeholder="Ej. Puerta principal para casa nueva, me interesa acabado negro mate y cerradura de seguridad."
                    className={`${inputBase} resize-y border-line`} />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-ink px-6 font-semibold text-white transition-colors hover:bg-ink-soft disabled:opacity-60"
              >
                {status === "sending"
                  ? "Preparando tu solicitud…"
                  : "Solicitar cotización"}
              </button>
              <p className="mt-3 text-center text-xs text-muted">
                Al enviar se abrirá WhatsApp con tu solicitud. No compartimos tus datos con terceros.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
