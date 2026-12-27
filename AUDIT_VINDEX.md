# AUDIT_VINDEX — Fase 1: auditoría y planificación (27/12/2026)

Solo investigación. Este informe es el único archivo creado. No se modificó código, configuración ni dependencias.

**Base auditada:** `origin/main` (`ecbbc40`, lo que está publicado), extraído en una carpeta temporal con `git archive`. El `main` local está 31 commits detrás y **no** representa producción (ver P0-1).

**Leyenda:** **VERIFICADO** = comprobado con comando, lectura de línea o navegador. **INFERIDO** = deducción sin prueba en ejecución. **NO COMPROBADO** = no se pudo medir.

**No se repite** lo ya cubierto en `AUDITORIA.md` (21/11, seguridad del intake, resuelto en PR #42) ni en `docs/seo/` (Fase A y Fase 1 SEO, 22/12). Se citan solo los puntos que siguen abiertos.

---

## 1. Diagnóstico ejecutivo

La base técnica es sólida. Usa Next 16 con App Router y está desplegada en Cloudflare Workers con OpenNext. Las 50 páginas son estáticas. Hay metadata, canonical, sitemap, JSON-LD y cabeceras de seguridad. El formulario está validado con zod, Turnstile y honeypot. El home de escritorio no da errores de consola.

Los problemas que frenan el salto a "premium" y a más consultas son tres:

1. **Riesgo operativo.** El repo local está desfasado de producción. Además, `nodemailer` tiene 13 avisos (2 de severidad alta y 11 moderados), y algunos se alcanzan desde el formulario público.
2. **Conversión fragmentada.** El home ofrece tres caminos de contacto que compiten entre sí, con dos números de WhatsApp. Las áreas no coinciden entre secciones: 4, 6, 7 u 8 según dónde se mire. El área que más rinde en Google (amparos de salud y discapacidad) falta en el menú, en las áreas del home y en el evaluador. Además, el formulario promete "24 horas hábiles" también durante enero, cuando el estudio no atiende.
3. **Identidad visual genérica.** La estética de vidrio, auroras, gradientes, preloader y tarjetas por todos lados choca con la dirección "editorial y sobria". Se parece a muchas plantillas oscuras hechas con IA, y además pesa en el LCP (4,0 s en el laboratorio móvil).

---

## 2. Hallazgos técnicos

| # | Prioridad | Hallazgo | Evidencia | Archivo / URL | Impacto | Solución propuesta | Riesgo |
|---|---|---|---|---|---|---|---|
| T1 | **P0** | `main` local 31 commits detrás de `origin/main`, que es lo publicado | `git rev-list --left-right --count main...origin/main` → `0 31`. El `<title>` publicado es "Abogados en La Plata \| VINDEX LEGAL"; el local dice otro. El evaluador del home solo existe en `origin` — **VERIFICADO** | repo local | Implementar sobre el `main` local revertiría producción: volvería la matrícula y desaparecerían el evaluador, la Fase 1 SEO, la privacidad 2.1 y los cambios de Turnstile | `git pull` (fast-forward, sin conflictos: el local no tiene commits propios) antes de la Fase 2. **Requiere tu autorización.** El `CLAUDE.md` local tiene cambios sin commitear | Bajo |
| T2 | **P0** | `nodemailer` 9.1.1: 13 avisos, 2 high y 11 moderate (todos corregidos desde 10.1.4) | `npm audit --package-lock-only --omit=dev` sobre `origin/main` — **VERIFICADO**. Varios son DoS por cómo se interpretan las direcciones de email. El formulario recibe el email de quien consulta y le manda un mail de cortesía: el ataque es alcanzable — **INFERIDO** | `package.json`, `src/lib/intake/correo.ts` | Denegación de servicio en `/api/intake`. Ya figuraba como pendiente en `FASE_1_IMPLEMENTACION.md` §7 | Actualizar a una versión corregida (>10.1.3) y probar el envío real. **Requiere autorización (dependencia)** | Medio: cambio de versión mayor, hay que probar mail y reintentos |
| T3 | P2 | Sin `Content-Security-Policy` | Las cabeceras en vivo tienen HSTS, X-Frame-Options, nosniff y Referrer-Policy, pero no CSP — **VERIFICADO** (curl) | `next.config.ts`, `public/_headers` | Sin defensa en profundidad ante XSS. Hoy no se detectó ningún vector concreto | CSP en modo `Report-Only` primero, permitiendo GA4, Turnstile y Cloudflare Insights. Recién después, en modo de bloqueo | Medio: una CSP mal armada rompe GA o Turnstile |
| T4 | P3 | Sin tests automatizados | Sin `*.test`/`*.spec` ni script `test` (anterior, sigue igual) — **VERIFICADO** en `AUDITORIA.md` | `package.json` | Las regresiones en el formulario o el evaluador se detectan en producción | Un test mínimo de `estaEnHorario`/días sin atención (`src/data/evaluador.ts`) y de la normalización de teléfono | Bajo |
| T5 | P3 | `tsc` y `eslint` corridos solo sobre el `main` local | `tsc` 0 errores y `eslint` sin salida sobre la versión local — **VERIFICADO**. Sobre `origin/main`: **NO COMPROBADO** (la copia no tiene `node_modules`) | — | — | Repetirlos después del pull | — |

Sin errores de consola en el home de escritorio (navegador, 27/12) — **VERIFICADO**. En móvil: **NO COMPROBADO**, porque la ventana no se pudo redimensionar.

---

## 3. Hallazgos visuales y UX

| # | Prioridad | Hallazgo | Evidencia | Archivo / URL | Impacto | Solución propuesta | Riesgo |
|---|---|---|---|---|---|---|---|
| V1 | P1 | La estética de vidrio y auroras contradice la dirección "editorial, sobria": 43 elementos `.glass` en el home, 4 orbes de aurora, texto con gradiente en el H1, preloader, reflejo que sigue al puntero y un sello 3D que se inclina | Conteo en el DOM — **VERIFICADO**. `SiteShell.tsx:13-21`, `Hero.tsx` (H1 con `bg-clip-text`), `HeroStage.tsx`, `GlassPointer.tsx` | `/` y todo el sitio | Se lee como una plantilla oscura genérica, no como un estudio con criterio — **INFERIDO**. Además suma costo de render | Nueva dirección con `/impeccable-vindex:impeccable-vindex`: dejar el vidrio solo en el header y el CTA; jerarquía tipográfica en lugar de efectos; quitar la aurora y el gradiente del H1; reconsiderar el sello 3D | **Alto**: cambio de identidad. Necesita tu aprobación del rumbo antes de tocar código |
| V2 | P1 | Exceso de tarjetas: situaciones, áreas, pasos, tips y "Cómo sigue" usan la misma tarjeta de vidrio | Captura del home y `[area]/page.tsx` (dos grillas de `Card` por área) — **VERIFICADO** | `/`, `/<área>`, `/evaluacion` | Monotonía visual: todo pesa lo mismo y nada se destaca | Listas editoriales numeradas y bloques tipográficos; reservar la tarjeta para lo que se puede elegir | Medio |
| V3 | P1 | Confianza débil arriba de todo: el único dato del abogado es "Dr. Marcelo F. Retamal · Abogado (UNLP)" en 13 px gris. No hay foto, dirección, horario ni reseñas antes del pie | `Hero.tsx:40-42`. La foto `marcelo-retamal.webp` solo aparece en `/direccion`. Ninguna sección de reseñas (grep) — **VERIFICADO** | `/` | En servicios legales la confianza decide la consulta — **INFERIDO** | Bloque de autoría con foto, formación, dirección física y horario. Enlace a las reseñas **reales** del perfil de Google. No inventar testimonios. La matrícula sigue quitada por tu decisión del 6/12 | Bajo |
| V4 | P2 | En móvil, el formulario de `/evaluacion` queda debajo de los 3 pasos y del aviso de confidencialidad | La grilla `lg:grid-cols-[0.8fr_1.2fr]` apila en orden fuente: pasos primero — **VERIFICADO** (código). Posición real en pantalla: **NO COMPROBADO** | `src/app/(site)/evaluacion/page.tsx:48-78` | La persona que llegó a consultar tiene que scrollear para encontrar el formulario — **INFERIDO** | Formulario primero en móvil (`order-*`) o pasos condensados en una línea | Bajo |
| V5 | P2 | Enlaces poco descriptivos y blancos táctiles chicos: "Ver más →" (×4), "Leer el tip" (×3, 61×17 px), enlaces del pie de 20 px de alto, teléfono y WhatsApp del pie de 15 px | Medición en el DOM — **VERIFICADO** | `AreasPreview.tsx`, `TipsPreview.tsx`, `Footer.tsx` | Accesibilidad (WCAG 2.4.4 y 2.5.8, donde no aplique la excepción de espaciado) y anchor text pobre para SEO | Toda la tarjeta clicable con texto descriptivo; `min-h-6` y padding en los enlaces del pie | Bajo |
| V6 | P3 | `text-justify` en textos chicos (aviso legal del formulario, pantalla de éxito) | `EvaluationForm.tsx` (aviso legal y éxito) — **VERIFICADO** | `/evaluacion` | Ríos de espacio en móvil, peor legibilidad | Alinear a la izquierda | Bajo |
| V7 | P3 | Una sola familia tipográfica (Lato) para titulares y cuerpo | `src/lib/fonts.ts` — **VERIFICADO** | todo | Le falta el contraste editorial que da una serif o una segunda voz tipográfica — **INFERIDO** | Evaluarlo dentro de V1; no es un cambio aislado | Medio (identidad) |

---

## 4. Hallazgos SEO

Lo resuelto en la Fase 1 SEO queda fuera: title del home, migas, www→raíz, `llms.txt`, schema del autor y sitemap.

| # | Prioridad | Hallazgo | Evidencia | Archivo / URL | Impacto | Solución propuesta | Riesgo |
|---|---|---|---|---|---|---|---|
| S1 | P1 | LCP de laboratorio de 4,0 s en móvil (home, áreas, notas) | `docs/seo/SEO_TEST_REPORT.md`. Sin animaciones de entrada, las áreas bajan a 3,0 s. En el home, el elemento LCP es el texto SVG animado del hero — **VERIFICADO por el reporte previo**, no re-medido. Datos de campo (CrUX): **NO COMPROBADO** | `globals.css` (`anim-rise`, `mask-line`), `HeroStage.tsx` | Core Web Vitals por encima de 2,5 s | Respetar tu decisión del 22/12 (las animaciones se mantienen), pero sacar de la animación solo el elemento LCP de cada plantilla (H1 o intro). Se puede medir antes y después | Bajo, si se limita al elemento LCP |
| S2 | P2 | `LegalService` sin `openingHoursSpecification` ni `geo`, aunque el horario ya existe en el código | `grep openingHours src/lib/schema.ts` → 0. `HORARIO` en `src/data/evaluador.ts` — **VERIFICADO** | `src/lib/schema.ts` | SEO local menos completo | Armar el horario del schema desde `HORARIO` (una sola fuente). `geo`, solo con coordenadas confirmadas por vos | Bajo |
| S3 | P2 | Penal y sucesiones fuera de la plantilla de áreas, sin `Service` schema | Solo `[area]/page.tsx` usa `serviceSchema` — **VERIFICADO**. Ya listado en `FASE_1_IMPLEMENTACION.md` §7 | `/penal-urgente`, `/sucesiones` | Menos señales de servicio y pocos enlaces internos | Agregar `serviceSchema` a esas dos páginas, que es el cambio mínimo, o pasarlas a `AREAS` | Bajo / medio |
| S4 | P2 | Dos notas sin página de área de destino | `materia: "Consumidor"` y `"Responsabilidad del Estado"`, sin área equivalente — **VERIFICADO** | `content/blog/estafa-virtual-…`, `secuestro-autos-…` | Tráfico sin camino a la consulta | CTA directo a `/evaluacion` con el área "Otro tema", sin crear áreas que no se atienden | Bajo |
| S5 | P2 | Imagen genérica `og-image.jpg` en `Article` y en redes; 10 de 12 notas sin fuentes enlazadas | `src/lib/schema.ts` (`image` fijo); pendiente de `FASE_1_IMPLEMENTACION.md` — **VERIFICADO** | notas del blog | CTR en redes y E-E-A-T | Usar la portada de cada nota como `image`. Fuentes oficiales verificadas a mano | Bajo |
| S6 | P3 | `robots.txt` con dos grupos `User-agent: *` (el de Cloudflare y el de la app) y la línea `Content-Signal` | `curl /robots.txt` — **VERIFICADO**. Google une los grupos; ya analizado en `AUDITORIA_SEO.md` §3.13 | panel de Cloudflare | Ninguno en Google Search | Ninguna; es una decisión de negocio vigente | — |

En vivo están bien: un solo H1, de H2 a H3 sin saltos, canonical, `og:image`, 41 URLs en el sitemap, `/no-existe` responde 404 y www y http redirigen 301 a la raíz — **VERIFICADO**.

---

## 5. Problemas de conversión

| # | Prioridad | Hallazgo | Evidencia | Impacto | Solución propuesta | Riesgo |
|---|---|---|---|---|---|---|
| C1 | **P1** | Amparos de salud y discapacidad, el área que más rinde en Google según GSC (`AUDITORIA_SEO.md` §3.10), falta en el menú, en "Casos que resolvemos" y en el evaluador | `navigation.ts` (4 áreas); `AreasPreview.tsx:11` (comentario explícito: "la quinta, amparos, está en Situaciones"); `evaluador.ts` (6 categorías, sin amparos) — **VERIFICADO** | El visitante que más llega no encuentra su caso en los atajos de contacto — **INFERIDO** | Sumar amparos al menú, al home y al evaluador | Bajo |
| C2 | **P1** | Las áreas no coinciden entre secciones: menú 4, home 4, evaluador 6, páginas 7, formulario 8. El evaluador ofrece "Negociaciones Extrajudiciales" (no tiene página) y junta "Sucesiones y Familia" (en el resto del sitio van separadas) | `navigation.ts`, `AreasPreview.tsx`, `evaluador.ts:33-170`, `AREAS` + penal + sucesiones, `intake.ts:22-29` — **VERIFICADO** | Confusión sobre qué hace el estudio; datos de leads no comparables | Una sola taxonomía (las 7 áreas más "Otro"), compartida por el menú, el home, el evaluador y el formulario | Medio: toca el copy del evaluador, que aprobaste |
| C3 | **P1** | Enero sin atención pero sin aviso: el evaluador marca enero como sin atención (`MESES_SIN_ATENCION = [1]`), mientras el formulario, `/evaluacion` y las meta descriptions prometen "24 horas hábiles" sin mencionar la feria | `grep feria` → solo `evaluador.ts` — **VERIFICADO**. Hoy es 27/12; la feria empieza en 5 días | Consultas que esperan respuesta en 24 hs y no la reciben — **INFERIDO** | Aviso condicional en el formulario y en la página de éxito, reutilizando el helper de horario de `evaluador.ts`. **Urgente por calendario** | Bajo |
| C4 | P1 | Tres caminos de contacto que compiten en el home: el formulario ("Contar mi caso"), el evaluador hacia WhatsApp (dos números distintos según la hora) y el botón flotante de WhatsApp. "Si te pasó algo de esto, empezá por acá" lleva a tips y notas, no a la consulta | `ServiceEvaluator.tsx`, `evaluador.ts:203-204`, `FrequentSituations.tsx:9-34` — **VERIFICADO** | Exceso de opciones y medición repartida — **INFERIDO** | Definir un camino principal y uno secundario. Cada situación con un CTA de consulta además del enlace al tip | Medio: decisión de negocio (¿formulario o WhatsApp como canal principal?) |
| C5 | P2 | El evaluador está en el 4.º bloque del home (a unos 2360 px en escritorio) | Posición en el DOM — **VERIFICADO** | El atajo de calificación queda lejos — **INFERIDO** | Decidirlo junto con C4 | Bajo |

**¿Se entiende rápido?** Qué servicios: sí, en el hero y el menú, aunque falta amparos. Qué problemas resuelve: sí, en "Situaciones". Por qué confiar: débil (V3). Cómo consultar: sí, pero con tres caminos (C4).

---

## 6. Diez prioridades principales

1. **P0-T1:** sincronizar el `main` local con `origin/main` antes de implementar nada.
2. **P0-T2:** actualizar `nodemailer` y probar el formulario de punta a punta.
3. **P1-C3:** aviso de feria judicial en el formulario y en la pantalla de éxito, antes del 1/1.
4. **P1-C1:** amparos en el menú, el home y el evaluador.
5. **P1-C2:** una sola taxonomía de áreas en todo el sitio.
6. **P1-C4:** definir el canal principal de contacto y simplificar el home.
7. **P1-S1:** sacar el elemento LCP de la animación de entrada y medir antes y después.
8. **P1-V3:** bloque de confianza con foto, formación, dirección, horario y reseñas reales.
9. **P1-V1/V2:** nueva dirección visual editorial, menos vidrio y menos tarjetas.
10. **P2-S2/S3:** horario en el schema y `Service` en penal y sucesiones.

---

## 7. Plan de implementación por fases

Cada lote es un PR chico. Al final de cada uno: `tsc`, `eslint`, `build` y revisión con `/ponytail:ponytail-review`. Lighthouse cuando el lote toque rendimiento.

- **Fase 2A, higiene y riesgo** (sin cambios visibles): T1 pull; T2 `nodemailer`; T4 test del horario.
- **Fase 2B, conversión rápida** (cambios chicos de copy y datos): C3 feria; C1 amparos; S4 CTA en las notas sin área; V4 orden del formulario en móvil; V5 y V6 accesibilidad.
- **Fase 3, decisiones de negocio y taxonomía:** C2 y C4, con tu definición de áreas y canal. Después S2 y S3 de schema.
- **Fase 4, dirección visual:** V1, V2, V3 y V7. Primero una propuesta con `/impeccable-vindex:impeccable-vindex` (moodboard y comp del home) para tu aprobación. Después se implementa por plantilla: home, área, evaluación y nota. S1 va acá, para medir con el diseño nuevo. GSAP solo si una animación lo justifica; hoy todo se resuelve con CSS.
- **Fase 5, medición:** PageSpeed sobre producción, Rich Results Test, eventos clave en GA4 (`generate_lead`, `contact_click`) y comparación de la tasa de consulta antes y después de las fases 2B a 4.

---

## 8. Riesgos y validaciones pendientes

**Decisiones tuyas necesarias:**
- Autorizar el pull (T1) y la actualización de dependencias (T2).
- Canal principal de contacto: formulario o WhatsApp (C4).
- Taxonomía final de áreas. ¿"Negociaciones Extrajudiciales" sigue? (C2)
- Rumbo visual (V1). Se mantienen: tu decisión de no mostrar la matrícula y la de mantener las animaciones de entrada.
- Coordenadas exactas para `geo` (S2).

**No comprobado en esta fase:**
- Vista móvil real en el navegador (la ventana no se redimensionó). Capturas, consola y blancos táctiles en móvil.
- `tsc` y `eslint` sobre `origin/main`.
- Datos de campo de Core Web Vitals (CrUX). El LCP citado es de laboratorio, del reporte del 22/12.
- Contraste WCAG con herramienta y navegación completa con teclado.
- Envío real del formulario y del evaluador (no se mandaron consultas de prueba a producción).
- Si GA4 tiene `generate_lead` y `contact_click` marcados como eventos clave.

**Riesgos de modificación:**
- El cambio visual (Fase 4) es el de mayor riesgo, tanto por la marca como por regresiones. Va solo con un comp aprobado y por plantilla.
- La actualización de `nodemailer` puede cambiar la API: hay que probar el mail del estudio, el de cortesía y la cola de reintentos en KV.
- Una CSP (T3) mal configurada corta GA4 o Turnstile: hay que pasar primero por `Report-Only`.
