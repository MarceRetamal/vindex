# VINDEX LEGAL: ajustes SEO y coherencia editorial

Fecha: 24/12/2026. Base: `main` en `f9fb8dd` (PR #50 y anteriores). No se repitió nada de la Fase 1.
Estado: implementado y validado en local. No se publicó ni se fusionó.

## 1. Auditoría previa

Se compiló `main` y se revisaron las 41 páginas generadas (HTML), el sitemap, `robots.txt`, los códigos de estado
y el JSON-LD. Lo que ya estaba bien y **no se tocó**:

- Título y descripción únicos en las 41 páginas; canónica absoluta igual a la URL; Open Graph y Twitter completos.
- Un solo H1 por página, sin saltos de encabezado; ninguna imagen sin `alt` ni sin dimensiones.
- Sitemap de 41 URLs sin duplicados, igual a las páginas generadas; `robots.txt` con `Disallow: /api/`.
- 404 real con `noindex` en rutas inexistentes; 308 de `/areas/` a `/areas`; ningún enlace interno roto.
- JSON-LD válido en las 41 páginas; las preguntas frecuentes marcadas coinciden con lo visible.
- Cada nota y cada tip ya enlazaban a su área y mostraban lecturas relacionadas.

## 2. Hallazgos corregidos

| Tema | Antes | Después |
|---|---|---|
| Fecha visible vs. marcado | Las notas mostraban solo la fecha de publicación y los tips solo la de actualización; el marcado declaraba las dos. En 4 notas la fecha de actualización del marcado no se veía en pantalla | Las dos páginas usan la misma línea (`AutorLinea`): "Publicado el…" y, solo si es distinta, "Actualizado el…". Con etiqueta `<time>` |
| Autor | "Marcelo Fabián Retamal" en la firma, el recuadro del autor y el marcado; "Dr. Marcelo F. Retamal" en la portada | Firma, recuadro y marcado dicen "Marcelo F. Retamal". El marcado conserva el nombre completo en `alternateName`. La firma enlaza a `/direccion` con `rel="author"` |
| Fecha de actualización inflada | Dos notas subieron a 14/11 en un commit que solo cambió título SEO y descripción | Vuelven a 31/07 (ver 4) |
| Menú principal | Penal, Sucesiones y Salud y discapacidad solo estaban en el pie | "Más áreas" (desplegable accesible) en escritorio; las nueve secciones en el móvil, agrupadas |
| Barra en pantallas medianas | Entre 768 y 1000 px el botón "Contar mi caso" se salía de la barra | La hamburguesa se usa hasta 1023 px; la barra completa desde 1024 px |
| Penal y Sucesiones | Un solo párrafo suelto con una guía; ningún enlace a las demás áreas | Bloque "Guías para leer" con todas las notas de su materia (Sucesiones pasa de 1 a 2) y bloque "Otras áreas" |
| Notas poco enlazadas | Las notas sin pares de su materia siempre recibían las mismas 3 notas de relleno; la menos enlazada tenía 1 enlace entrante desde el contenido | El relleno rota por el listado: la menos enlazada pasa a 2 y las demás suben |
| Posicionamiento | La frase institucional vivía solo en el manifiesto; el pie, el schema y las descripciones decían otra cosa | Una constante (`LEMA`) alimenta el pie, el manifiesto, el schema, la descripción general, la de la home y `llms.txt` |
| Llamadas a la acción | Penal, Sucesiones y Dirección usaban "Solicitar Evaluación del Caso" y "dictamen de viabilidad" | "Contar mi caso" y la misma promesa que el resto (24 horas hábiles, confidencial) |

## 3. Archivos modificados

| Archivo | Cambio |
|---|---|
| `src/data/site.ts` | `LEMA` y `siteConfig.claim` |
| `src/data/navigation.ts` | Tres listas: áreas, "Más áreas" y contenido |
| `src/components/layout/MasAreasMenu.tsx` (nuevo) | Desplegable accesible |
| `src/components/layout/Header.tsx`, `MobileMenu.tsx` | Usan las listas; hamburguesa hasta `lg`; el móvil agrupa y admite scroll |
| `src/components/blog/AutorLinea.tsx` (nuevo) | Firma única para notas y tips |
| `src/components/blog/ArticleShell.tsx`, `src/app/(site)/tips/[slug]/page.tsx` | Usan `AutorLinea`; relleno rotativo de notas relacionadas |
| `src/components/blog/GuiasRelacionadas.tsx`, `src/components/ui/OtrasAreas.tsx` (nuevos) | Reemplazan dos bloques que estaban escritos a mano en `[area]` |
| `src/app/(site)/[area]`, `penal-urgente`, `sucesiones` | Usan los dos componentes; CTA unificada |
| `src/app/(site)/direccion`, `areas`, `page.tsx` (home) | Botón, descripción de `/areas` y descripción de la home |
| `src/components/layout/Footer.tsx`, `src/app/manifest.ts`, `src/app/layout.tsx`, `src/lib/schema.ts`, `public/llms.txt` | Posicionamiento y nombre del autor |
| `src/app/sitemap.ts` | `lastmod` de `/areas`, `/penal-urgente` y `/sucesiones` al 24/12 (texto y enlaces nuevos) |
| `src/content/blog/cuanto-cuesta-…md`, `no-me-dejan-ver-…md` | `actualizado` vuelve a `2026-07-31` |

## 4. Decisiones y evidencia sobre las fechas

- **Fechas repetidas.** 10 notas figuran el 31/07 y 13 tips el 07/10. No es artificial: cada grupo entró en un solo commit (`384cfbe` y `405708d`, según `git log --follow`). No se tocaron.
- **Fecha de actualización de 2 notas.** El commit `cc7d4b5` (14/11) solo cambió `titulo_seo`, `descripcion` y `actualizado` en "Cuánto cuesta y cuánto tarda una sucesión" y en "No me dejan ver a mis hijos": el cuerpo y el resumen no cambiaron. Se devuelve `actualizado` a `2026-07-31`. **Es reversible:** está en un commit aparte.
- **Se mantienen** las de "Cuota alimentaria" (14/11, el cuerpo creció 51 palabras) y "Pensión por discapacidad" (15/10, creció 50), que sí tuvieron cambios de fondo.
- Los tips no tuvieron cambios de cuerpo desde su alta; sus fechas coinciden.

## 5. Validaciones

| Prueba | Resultado |
|---|---|
| `tsc --noEmit` | Correcto |
| `npm run lint` | Correcto, sin avisos |
| `npm run build` | Correcto |
| Metadatos de las 41 páginas | Títulos y descripciones únicos; canónica igual a la URL; Open Graph completo; sin `robots` salvo la 404 |
| Encabezados | Un H1 por página; sin saltos |
| JSON-LD de las 41 páginas | Se lee sin errores; 25 `Article`, 9 `FAQPage`, 5 `Service`, 40 `BreadcrumbList`; el autor del marcado aparece igual en la página |
| Fechas | En las 25 páginas `Article`, las fechas del marcado se ven en pantalla |
| Sitemap | 41 URLs sin duplicados; `lastmod` de las 2 notas corregidas en 31/07 |
| `robots.txt`, 404, redirecciones | Sin cambios: 404 con `noindex`, 308 de `/areas/` |
| Enlaces internos | Ninguno roto |
| Desplegable (teclado) | Enter abre; Tab recorre; Escape cierra y devuelve el foco; clic afuera y salir con Tab cierran; navegar cierra |
| Anchos 768, 1023, 1024, 1280, 1440 y móvil 390 | Sin solapamientos ni desborde horizontal |

## 6. Pendientes que requieren acceso externo

- **Search Console:** ver cómo se indexan las páginas con descripción nueva y, en 2 a 3 semanas, la evolución de impresiones y clics en `/`, `/areas`, `/penal-urgente` y `/sucesiones`. Reenviar el sitemap.
- **Analytics (GA4):** confirmar que `generate_lead` y `contact_whatsapp` sigan marcados como eventos clave, y mirar si cambian los clics en "Más áreas".
- **Rich Results Test:** repetir con una nota y un tip para ver el `Article` con el nuevo nombre de autor.

## 7. Riesgos detectados

- **Fecha de actualización de 2 notas.** Al volver al 31/07 su `lastmod` retrocede. Si el titular prefiere que consten como actualizadas, se revierte ese commit.
- **Hamburguesa hasta 1023 px.** Las tablets en horizontal ven el menú móvil. Se eligió para evitar que el botón se saliera de la barra.
- **Nombre del autor.** Cambia el texto de la firma. Si Google ya asoció "Marcelo Fabián Retamal" con las notas, tarda en reconocer el cambio; el nombre completo sigue declarado como `alternateName`.
- **Descripción de la home y general.** Incluyen la frase institucional. Google puede reescribirla en los resultados.
- **Títulos largos de 3 notas** (66 a 72 caracteres con sufijo): son decisión de Search Console del 14/11 y no se tocaron.
- **Rendimiento (LCP de laboratorio > 2,5 s):** sigue vigente la decisión del 22/12 de mantener las animaciones de entrada; no se hizo ningún cambio.
- `graphify update .` (pedido en `CLAUDE.md`) no se ejecutó: la herramienta no está instalada en este entorno.
