/**
 * Datos del negocio. Todo lo que está entre [corchetes] es un marcador:
 * reemplázalo con la información real antes de publicar.
 */
export const SITE = {
  name: "Comercial Jeer",
  shortName: "Comercial Jeer",
  tagline: "Puertas metálicas de seguridad",
  // Número principal de teléfono.
  phone: "+504 9501-5035",
  phoneHref: "tel:+50495015035",
  // Número al que escriben el botón flotante y el formulario de cotización, en formato internacional sin "+" ni espacios (ej. 50499998888).
  whatsapp: "50494764325",
  // Todos los números de teléfono y WhatsApp que se muestran en el sitio.
  phones: [
    { label: "+504 9501-5035", href: "tel:+50495015035" },
    { label: "+504 9476-4325", href: "tel:+50494764325" },
  ],
  email: "majdykhair@gmail.com",
  address: "12 calle, entre 1 y 3 avenida, Barrio Paz Barahona, San Pedro Sula",
  mapsUrl: "https://maps.app.goo.gl/H1kPg8ZjcJjWsC1U8",
  // Mapa incrustado de la sala de exhibición (Socool, código FXWG+64M).
  mapsEmbedUrl: "https://maps.google.com/maps?q=Socool,+FXWG%2B64M,+21104,+Chamelecon,+Cort%C3%A9s&z=16&output=embed",
  hours: [
    { days: "Lunes a viernes", time: "9:00 a. m. – 4:30 p. m." },
    { days: "Sábado", time: "9:00 a. m. – 1:00 p. m." },
    { days: "Domingo", time: "Cerrado" },
  ],
  socials: {
    facebook: "#",
    instagram: "#",
  },
} as const;

export const NAV = [
  { href: "/#catalogo", label: "Catálogo" },
  { href: "/#repuestos", label: "Repuestos" },
  { href: "/#instalaciones", label: "Instalaciones" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/#contacto", label: "Sala de exhibición" },
] as const;
