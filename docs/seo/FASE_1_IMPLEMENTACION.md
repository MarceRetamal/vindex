# VINDEX LEGAL: Fase 1, correcciones técnicas SEO

Fecha: 22/12/2026. Base: commit `22d4a89` (mismo contenido que `origin/main`, el auditado en la Fase 0).
Estado: implementado y validado en local; publicación autorizada después de revisar este informe.

## 1. Resumen ejecutivo

Las seis tareas están implementadas y pasan las pruebas en el runtime local de Cloudflare. Título, descripción,
canónica, robots y código de estado de las 41 URLs del sitemap no cambiaron respecto de producción.
La comprobación en producción se hace después de publicar.

## 2. Hallazgos corregidos

| Tarea | Antes | Después |
|---|---|---|
| FAQPage | 5 preguntas marcadas que no se veían en 2 notas | Preguntas visibles como subtítulos; respuestas tomadas del texto visible |
| BreadcrumbList | Faltaba en 6 páginas | Agregado en las 6, con el componente existente |
| Encabezados | Salto H1 a H3 en penal y sucesiones | H1, H2, H3 |
| `lastmod` | 5 áreas y el índice del blog atrasados | Fechas según el historial de Git |
| 404 | Título genérico, sin acceso a áreas | Título propio y botón "Ver áreas de práctica" |
| `llms.txt` | Sin penal ni sucesiones | Ambas, más criterio, sistema y privacidad |

## 3 y 4. Archivos modificados y detalle técnico

| Archivo | Cambio | Justificación |
|---|---|---|
| `src/content/blog/cuota-alimentaria-cuanto-corresponde-hasta-cuando.md` | 2 subtítulos en forma de pregunta y bloque `faq:` | El marcado debe coincidir con lo visible |
| `src/content/blog/amparo-por-mora-andis-pension-no-contributiva.md` | 3 subtítulos en forma de pregunta y bloque `faq:` | Ídem |
| `src/app/(site)/penal-urgente/page.tsx` | `Breadcrumbs` (Inicio, Áreas, Defensa penal urgente); 2 títulos de bloque pasan a H2 | Jerarquía |
| `src/app/(site)/sucesiones/page.tsx` | `Breadcrumbs` (Inicio, Áreas, Sucesiones); 2 títulos de bloque pasan a H2 | Jerarquía |
| `src/app/(site)/{direccion,criterio,sistema,politica-de-privacidad}/page.tsx` | `Breadcrumbs` (Inicio, página) | Sin secciones intermedias inventadas |
| `src/app/sitemap.ts` | Áreas: 07/10 a 22/12. Base del blog: 07/10 a 06/12 | Commits `47f25a2` (contenido nuevo en las 5 áreas) y `c8882cb` (cambio de texto en `/blog`) |
| `src/app/not-found.tsx` | `metadata.title` y un botón | Orientación al visitante |
| `public/llms.txt` | Áreas y páginas faltantes | Inventario completo |

### Cambios de subtítulos

| Antes | Después |
|---|---|
| Qué porcentaje del sueldo es la cuota alimentaria | ¿Qué porcentaje del sueldo es la cuota alimentaria? |
| Hasta cuándo: el mito de los 18 años | ¿Hasta qué edad se paga la cuota alimentaria? |
| Qué es el amparo por mora | ¿Qué es el amparo por mora? |
| ANDIS ya no existe: quién responde hoy por su trámite | ANDIS ya no existe: ¿quién responde hoy por su trámite? |
| Qué vienen resolviendo los jueces federales | ¿Qué vienen resolviendo los jueces federales? |

En la nota de ANDIS se reemplazaron las preguntas "¿Contra quién se presenta ahora que ANDIS cerró?" y "¿Qué
plazo fijan los jueces para que se resuelva la pensión?" por las de los subtítulos. Las respuestas del marcado son
los párrafos visibles; no se redactó contenido jurídico nuevo. La fecha `actualizado` de las notas no se tocó.
Los anclajes del índice de esos subtítulos cambian; no había enlaces internos que los usaran.

### Fechas `lastmod` que se mantienen

`/sucesiones` sigue en 31/07: su texto no cambió desde entonces (solo estilos, lint y componentes).
`/` sigue en 06/12 y `/evaluacion` en 07/10: después solo cambió su título SEO (22/12) y hubo ajustes técnicos.
Los cambios de la Fase 1 en penal, sucesiones y páginas institucionales (migas de pan y niveles de encabezado)
no se consideraron sustanciales.

## 5 y 6. Validaciones y resultados

| Prueba | Resultado |
|---|---|
| `tsc --noEmit` | Correcto |
| `npm run lint` | Correcto |
| `npm run build:cloudflare` | Correcto, con los mismos avisos previos |
| `wrangler deploy --dry-run` | Correcto, 1,5 MB comprimido |
| JSON-LD de las 41 URLs | Se lee sin errores; cambia solo en las 8 páginas previstas |
| Preguntas y respuestas visibles en las 2 notas | 5 de 5 |
| BreadcrumbList | Uno por página, posiciones consecutivas, URLs absolutas y existentes; solo la portada no lo tiene |
| Encabezados | Un H1 por página y sin saltos |
| Sitemap | XML válido, 41 URLs sin duplicados, las mismas que antes |
| 404 (5 rutas) | HTTP 404, `noindex`, sin canónica |
| `llms.txt` | HTTP 200; sus enlaces responden 200 |
| Regresiones | Título, descripción, canónica, robots y estado sin cambios en las 41 |
| Vista en 360 y 1440 px | Sin desborde ni errores de JavaScript (penal, 404, nota de ANDIS, privacidad) |

## 7. Problemas no resueltos

- **`nodemailer` 9.1.1** con avisos de severidad alta. Queda como tarea independiente (actualizar a la 11 y probar
  el formulario).
- 10 de 12 notas sin fuentes enlazadas.
- Evaluador de la home desalineado con las siete áreas.
- Penal y sucesiones sin `Service` y con pocos enlaces internos.
- Imagen genérica en `Article` y en redes.
- LCP de laboratorio por encima de 2,5 s.

## 8. Riesgos detectados

- Las 6 páginas suman una línea visible de migas de pan arriba del título.
- El último elemento de cada BreadcrumbList no lleva `item` (válido para Google, igual que en el resto del sitio).
- Las migas de los tips apuntan a `/tips#ancla`, con fragmento. Es anterior a esta fase.
- Las fechas del sitemap son fijas: hay que actualizarlas a mano cuando cambie el contenido.
- `graphify update .`, pedido en `CLAUDE.md`, no se ejecutó: la herramienta no está instalada en este entorno.

## 9. Recomendaciones para la siguiente fase

1. Actualizar `nodemailer`.
2. Enlazar fuentes oficiales verificadas en las notas.
3. Alinear el evaluador con las siete áreas.
4. Llevar penal y sucesiones a la plantilla de áreas.
5. Tras publicar, validar en Rich Results Test y reenviar el sitemap en Search Console.
