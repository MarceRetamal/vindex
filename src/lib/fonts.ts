import { Lato, Newsreader } from 'next/font/google'

// Lato: familia de texto (navegación, formularios, botones, cuerpo). Pesos recortados a los que realmente se usan
// (Black para headlines/wordmark, Bold para CTAs y sub-énfasis, Regular
// para cuerpo, Light para taglines) en vez de cargar la familia completa.
// La cursiva solo se usa en el cuerpo de los artículos (peso 400), así que
// va en una instancia aparte, sin precarga: antes se precargaban 4 archivos
// de cursiva en todas las páginas aunque casi ninguna los usa.
export const fontBody = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  style: ['normal'],
  variable: '--font-body',
  display: 'swap',
})

export const fontItalic = Lato({
  subsets: ['latin'],
  weight: ['400'],
  style: ['italic'],
  variable: '--font-body-italic',
  display: 'swap',
  preload: false,
})

// Misma instancia: font-heading (ver @theme en globals.css) reutiliza
// --font-body en vez de pedir la fuente dos veces. Es la del wordmark
// "VINDEX LEGAL", que por manual va siempre en Lato Black/Bold.
export const fontHeading = fontBody

// Serif editorial de los titulares (h1–h3), aprobada en 12/2026 como
// excepción al manual de una sola familia. Fuente variable: un archivo
// cubre los pesos 200–800, y el eje opsz da trazos más finos y contrastados
// a tamaño display (font-optical-sizing: auto, el valor por defecto).
export const fontSerif = Newsreader({
  subsets: ['latin'],
  style: ['normal'],
  axes: ['opsz'],
  variable: '--font-serif',
  display: 'swap',
})
