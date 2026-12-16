// Íconos dibujados de la sección Íconos de Figma (234:7189): trazo de tinta, toman el color del texto.
const SVGS = import.meta.glob("../assets/icono-*.svg", { query: "?raw", import: "default", eager: true });
const ICONOS = Object.fromEntries(Object.entries(SVGS).map(([ruta, svg]) => [ruta.match(/icono-(.+)\.svg$/)[1], svg]));

export default function Icono({ nombre, className = "" }) {
  return <span className={`icono ${className}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONOS[nombre] }} />;
}
