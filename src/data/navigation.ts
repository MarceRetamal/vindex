// Menú principal: las áreas de más consulta primero, después contenido útil.
// "Evaluación" no va acá porque ya es el botón destacado del encabezado
// y del menú móvil (ver siteConfig.cta). Sistema, Dirección y Criterio
// siguen existiendo y están en el pie de página.
//
// Para no saturar la barra, las áreas restantes (salud y discapacidad, penal
// y sucesiones) van agrupadas en "Más áreas". En el menú móvil se muestran
// todas. Si se agrega un área, se suma acá y en el pie (Footer.tsx).

export type EnlaceMenu = { label: string; href: string }

export const navigationAreas: EnlaceMenu[] = [
  { label: 'Familia', href: '/derecho-de-familia' },
  { label: 'Tránsito', href: '/accidentes-de-transito' },
  { label: 'Laboral', href: '/derecho-laboral' },
  { label: 'ART', href: '/accidentes-laborales-art' },
]

export const navigationMasAreas: EnlaceMenu[] = [
  { label: 'Salud y discapacidad', href: '/amparos-salud-discapacidad' },
  { label: 'Defensa penal', href: '/penal-urgente' },
  { label: 'Sucesiones', href: '/sucesiones' },
]

export const navigationContenido: EnlaceMenu[] = [
  { label: 'Tips', href: '/tips' },
  { label: 'Blog', href: '/blog' },
]
