import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SmoothScroll } from "@/components/smooth-scroll";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Puertas metálicas de seguridad en San Pedro Sula | Comercial Jeer",
  description:
    "Puertas de seguridad de acero 100% importadas, sencillas y de puerta y media, en San Pedro Sula, Honduras. Repuestos para todo. Solicita tu cotización por WhatsApp.",
  openGraph: {
    locale: "es_HN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1f3a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
        >
          Saltar al contenido
        </a>
        {children}
        <ScrollReveal />
        <SmoothScroll />
      </body>
    </html>
  );
}
