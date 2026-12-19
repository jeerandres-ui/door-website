/**
 * Envuelve cada página: al cambiar de página (Inicio ↔ Nosotros) el contenido
 * entra con un fundido suave. Solo opacidad, para no afectar el encabezado fijo.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-[page-in_0.6s_ease-out] motion-reduce:animate-none">{children}</div>;
}
