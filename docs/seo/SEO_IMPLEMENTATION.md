# Implementación SEO

## Lote 1: cambios técnicos (22/12/2026)

Este lote no hace cambios de diseño ni reescribe copy existente. La única copy nueva es la firma del autor en los tips y los títulos para Google.

| # | Cambio | Archivos | Hallazgo |
|---|---|---|---|
| 1 | Se elimina el esqueleto "Cargando…" del grupo `(site)`. Ahora el contenido llega directo en el `<main>` del HTML, sin el bloque oculto que JavaScript tenía que intercambiar | `src/app/(site)/loading.tsx` (borrado) | 3.3 |
| 2 | La portada de cada nota se carga de inmediato y con prioridad alta (`loading="eager"`, `fetchPriority="high"`). En los listados sigue diferida | `src/components/blog/Cover.tsx`, `ArticleShell.tsx` | 3.4 |
| 3 | 301 de `www.vindexlegal.com.ar` a `vindexlegal.com.ar`, conservando la ruta y los parámetros. Solo actúa cuando exista el DNS de `www` (paso manual, abajo) | `src/middleware.ts` | 3.2 |
| 4 | Fechas reales en el sitemap: home, `/direccion` y `/penal-urgente` pasan al 6/12/2026, el día del último cambio de contenido según git | `src/app/sitemap.ts` | 3.8 |
| 5 | Title de la home: "Abogados en La Plata \| VINDEX LEGAL", alineado con el H1 | `src/app/(site)/page.tsx` | 3.6 |
| 6 | Los tips aceptan `titulo_seo`, igual que las notas. Se cargaron 11 títulos de 60 caracteres o menos con el sufijo incluido | `scripts/build-content.mjs`, `src/lib/tips.ts`, `tips/[slug]/page.tsx`, `src/content/tips/*.md` | 3.5 |
| 7 | La descripción del tip de la aseguradora baja de 178 a 151 caracteres | `src/content/tips/aseguradora-ofrece-pago-no-firmes-sin-leer.md` | 3.5 |
| 8 | Title de `/evaluacion`: "Consulta jurídica confidencial en La Plata" (57 caracteres con el sufijo) | `src/app/(site)/evaluacion/page.tsx` | 3.5 |
| 9 | Schema Person con `@id`, `image` (foto real), `worksFor` y `knowsAbout`. La lista de áreas es una sola constante para el estudio y el abogado | `src/lib/schema.ts` | 3.6 |
| 10 | Autor visible en los tips, con el mismo formato que en las notas: "Por Marcelo Fabián Retamal · Abogado (UNLP)" | `src/app/(site)/tips/[slug]/page.tsx` | 3.6 |
| 11 | `llms.txt` deja de mencionar la matrícula, que se quitó del sitio el 6/12 | `public/llms.txt` | 3.7 |

### Decisiones

- **El H1 y el título visible de los tips no cambian.** `titulo_seo` solo afecta al `<title>` y a Open Graph, como en las notas. El `headline` del schema sigue siendo el título editorial.
- **El `manifest` y el `alternateName` quedan como están.** "Estrategia jurídica para conflictos complejos" es la propuesta institucional que fija el propio encargo, así que no hay incoherencia que corregir.
- **Seis títulos de notas siguen por encima de los 60 caracteres** con el sufijo: van de 61 a 72. Sus `titulo_seo` se aprobaron en el PR #38 y no se tocan sin pedido tuyo.

## Preloader solo en la home (22/12/2026, aprobado por el Dr. Retamal)

`src/components/motion/Preloader.tsx` decide una sola vez, al montarse, si la visita entró por `/` (`usePathname`). Como vive en el layout, no se vuelve a montar al navegar.

- Si se entra por otra página, la pantalla no se renderiza, ni en el HTML del servidor ni después.
- La home entra igual que antes: la pantalla de vidrio se ve en la primera visita de la sesión.

## Política de privacidad (22/12/2026, texto aprobado por el Dr. Retamal)

Archivo: `src/app/(site)/politica-de-privacidad/page.tsx`. Hallazgo 3.1 de la auditoría.

- **Errores de texto:** el dominio decía "VINDEX LEGAL.website" y el nombre aparecía duplicado ("VINDEX LEGAL LEGAL").
- **Datos sensibles:** el texto ahora se apoya en la voluntariedad (art. 7, inc. 1, Ley 25.326) y en el secreto profesional.
- **Conservación:** se informa el resguardo temporal en Cloudflare KV, que se borra a los 30 días.
- **Proveedores:** ahora figuran los reales (Google Analytics, Turnstile y el proveedor de correo). Se quitaron las menciones de inteligencia artificial (secciones 03, 04 y 07): el bot de WhatsApp no usa IA; da respuestas automáticas programadas.
- **Derechos:**
  - se quitó la portabilidad, que no está en la Ley 25.326;
  - se agregaron los plazos de los arts. 14 (10 días corridos) y 16 (5 días hábiles);
  - la autoridad de control ahora es la AAIP (Decretos 746/2017 y 899/2017).
- **Contacto:** se agregó info@vindexlegal.com.ar.
- **Encabezado:** versión 2.1, diciembre de 2026. El sitemap toma la misma fecha.

## Página del autor `/direccion` (22/12/2026, texto aprobado por el Dr. Retamal)

Archivo: `src/app/(site)/direccion/page.tsx`. Hallazgo 3.6 de la auditoría.

- **Áreas de actuación:** pasan a ser las siete del sitio, cada una con enlace a su página. Se quitaron Derecho Administrativo, Derecho Ambiental y Daños y Perjuicios, que contradecían la home, `/areas` y el schema.
- **Secciones nuevas:** "Cómo trabaja", "Dónde actúa" y "Guías del blog", esta última con las tres notas más leídas. Todo el texto sale de datos que ya estaban en el sitio, sin antecedentes nuevos.
- **Extensión:** de 104 a 289 palabras.
- **Meta description:** de 97 a 147 caracteres.
- **Sitemap:** fecha actualizada al 22/12/2026.

**Las dos notas sin área ("Estafa virtual / banco" y "Secuestro de autos") quedan como están.** No hay un área que les corresponda: consumidor no es un servicio del sitio, y el secuestro de autos roza el contencioso administrativo excluido. Darles una es una decisión comercial.

### Paso manual pendiente: DNS de `www`

1. En el panel de Cloudflare, entrá a **Workers & Pages → vindex → Settings → Domains & Routes → Add → Custom Domain**.
2. Escribí `www.vindexlegal.com.ar` y confirmá. Cloudflare crea solo el registro DNS y el certificado. Si ya existe un registro `www`, hay que borrarlo antes.
3. Esperá unos minutos a que el certificado figure como activo.
4. Verificá que `https://www.vindexlegal.com.ar/areas` responda `301` con `Location: https://vindexlegal.com.ar/areas`.
