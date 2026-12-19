"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import logoWhite from "@/public/images/logo-escudo-blanco.png";
import logoNavy from "@/public/images/logo-escudo-azul.png";
import { NAV, SITE } from "@/lib/site";

/** Adaptado de "Centered Nav Header" (21st.dev/@olewandowski1/components/centered-nav-header). */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,color] duration-300 ${
        solid
          ? "border-b border-line bg-paper/95 text-ink backdrop-blur"
          : "border-b border-transparent bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
        <a href="/" className="flex min-h-11 items-center gap-2.5" aria-label={`${SITE.name}, ir al inicio`}>
          <Image
            src={solid ? logoNavy : logoWhite}
            alt=""
            preload
            className="h-9 w-auto md:h-10"
          />
          <span className="font-serif text-lg font-semibold leading-none">{SITE.shortName}</span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-medium">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`inline-flex min-h-11 items-center transition-opacity hover:opacity-70`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/#cotizar"
            className="inline-flex min-h-11 items-center rounded-md bg-bronze px-4 text-sm font-semibold text-white transition-colors hover:bg-bronze-dark sm:px-5"
          >
            Solicitar cotización
          </a>
          <button
            type="button"
            className="inline-grid size-11 place-items-center rounded-md lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="menu-movil"
          aria-label="Menú móvil"
          data-lenis-prevent
          className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper px-5 pb-10 pt-6 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.href} className="border-b border-line">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center font-serif text-2xl"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-1 text-sm text-muted">
            {SITE.phones.map((p) => (
              <p key={p.href}>{p.label}</p>
            ))}
            <p>{SITE.email}</p>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
