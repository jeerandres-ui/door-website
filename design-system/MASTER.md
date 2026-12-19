# Sistema de diseño — Sitio de puertas (San Pedro Sula)

Fuente: datos de la skill **ui-ux-pro-max** (`products.csv` #84 Architecture/Interior,
#51 Construction/Architecture; `colors.csv` #33 Luxury/Premium; `typography.csv` #1 Classic Elegant).
El script `search.py` no se pudo ejecutar (no hay Python instalado); se leyeron los CSV directamente.

## Dirección visual
- **Estilo:** Minimalismo suizo + imagen de alto impacto ("Exaggerated Minimalism", fila #84).
  Mucho espacio, retícula clara, fotografía/ilustración protagonista, acento metálico mínimo.
- **Patrón de landing:** Hero-centric + catálogo rico en especificaciones (fila #51: "Material specs").
- **Tono:** arquitectónico, sobrio, confiable. Nada de gradientes de colores ni emojis como iconos.

## Paleta (tokens en `app/globals.css`)
| Token | Hex | Uso |
|---|---|---|
| `ink` | #0B1F3A (azul marino) | Texto principal, botones primarios, fondos oscuros |
| `ink-soft` | #1E3A5F | Superficies oscuras secundarias |
| `bronze` | #1E40AF | Acento azul: CTAs destacados, indicadores, foco |
| `bronze-light` | #93C5FD | Acento sobre fondo oscuro (contraste ≥ 4.5:1 sobre ink) |
| `paper` | #F8FAFC | Fondo general |
| `card` | #FFFFFF | Tarjetas |
| `line` | #CBD5E1 | Bordes |
| `muted` | #475569 | Texto secundario (contraste 7:1 sobre paper) |
| `danger` | #B91C1C | Errores de formulario |

## Tipografía
- **Títulos:** Playfair Display (serif, 500–600) — sensación de carpintería fina/arquitectura.
- **Texto e interfaz:** Inter (400–600).
- Escala: 12 / 14 / 16 (base) / 18 / 24 / 32 / 48 / 64–72 (hero). Interlineado 1.5 en texto, 1.1 en titulares.
- Etiquetas de sección en mayúsculas, 12px, tracking 0.18em, color bronze.

## Espaciado y retícula
- Escala de 4px; secciones `py-20 md:py-28`; contenedor `max-w-7xl px-5 md:px-8`.
- Radios pequeños (4–8px): las puertas son rectilíneas; evitar formas muy redondeadas.

## Jerarquía visual
1. Titular serif grande → 2. Subtítulo muted → 3. CTA primario (ink) + secundario (contorno).
Un solo acento bronce por bloque. Datos técnicos en tablas con números tabulares.

## Reglas responsivas
- Mobile-first; breakpoints `sm 640 / md 768 / lg 1024 / xl 1280`.
- Navegación colapsa a menú a pantalla completa < `lg`; CTA "Solicitar cotización" siempre visible.
- Catálogo: 1 → 2 → 3 columnas. Panel de especificaciones: hoja inferior a ancho completo en móvil, lateral 480px en escritorio.
- Tabla comparativa con scroll horizontal propio (nunca de la página) y primera columna fija.
- Áreas táctiles ≥ 44×44px. Sin scroll horizontal del documento.

## Accesibilidad e interacción
- Contraste ≥ 4.5:1; anillos de foco visibles (bronze).
- `prefers-reduced-motion` respetado (animaciones de motion se desactivan).
- Formularios con etiqueta visible, error junto al campo, estado de envío.
- Diálogos con `role="dialog"`, `aria-modal`, cierre con Escape y retorno de foco.
