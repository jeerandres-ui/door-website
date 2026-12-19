import Image from "next/image";
import { NAV, SITE } from "@/lib/site";
import logo from "@/public/images/logo-socool-azul.png";
import { CATEGORY_LABEL } from "@/lib/doors";

/** Estructura adaptada de "Rounded Top Footer" (21st.dev/@mohammadshehadeh/components/footer-02). */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div>
          <Image src={logo} alt="SOCOOL" className="h-16 w-auto" />
          <p className="mt-4 font-serif text-xl font-semibold">{SITE.name}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
            Puertas de acero de seguridad importadas y repuestos para todo, en San Pedro Sula, Honduras.
          </p>
        </div>
        <nav aria-label="Secciones">
          <p className="text-sm font-semibold">Sitio</p>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="inline-flex min-h-9 items-center hover:text-ink">{n.label}</a>
              </li>
            ))}
            <li>
              <a href="/#cotizar" className="inline-flex min-h-9 items-center hover:text-ink">Solicitar cotización</a>
            </li>
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold">Líneas</p>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {Object.values(CATEGORY_LABEL).map((c) => (
              <li key={c} className="flex min-h-9 items-center">{c}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Contacto</p>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {SITE.phones.map((p) => (
              <li key={p.href}><a href={p.href} className="inline-flex min-h-9 items-center hover:text-ink">{p.label}</a></li>
            ))}
            <li><a href={`mailto:${SITE.email}`} className="inline-flex min-h-9 items-center break-all hover:text-ink">{SITE.email}</a></li>
            <li><a href={SITE.socials.facebook} className="inline-flex min-h-9 items-center hover:text-ink">Facebook</a></li>
            <li><a href={SITE.socials.instagram} className="inline-flex min-h-9 items-center hover:text-ink">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-6 text-xs text-muted sm:flex-row md:px-8">
          <p>© {year} {SITE.name}. Todos los derechos reservados.</p>
          <p>San Pedro Sula, Cortés, Honduras · RTN [0000-0000-000000]</p>
        </div>
      </div>
    </footer>
  );
}
