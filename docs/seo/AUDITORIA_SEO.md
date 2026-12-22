# Auditoría SEO: Fase A (diagnóstico)

Fecha: 22/12/2026. Base auditada: `main` en `a79a267` (PR #45), que es lo que hoy está en producción.
Alcance: repositorio, build local y sitio en vivo. En esta fase no se modificó código.

Para cada afirmación se indica de dónde sale la evidencia:

- **[Build]**: HTML generado por `npm run build`.
- **[Vivo]**: pedido directo a https://vindexlegal.com.ar.
- **[LH]**: Lighthouse 12 en móvil contra producción.
- **[GSC]**: export de Search Console del 11/8 al 10/11/2026, ya analizado en noviembre.
- **[●]**: dato que no se pudo verificar desde aquí, con lo que falta para verificarlo.

## 1. Stack real

| Elemento | Valor |
|---|---|
| Framework | Next.js 16.4.6, App Router, React 19.2.4, React Compiler |
| Despliegue | OpenNext Cloudflare 1.20.17, Worker propio (`worker.ts`) con cron cada 10 min. Cloudflare publica automáticamente cada merge a `main` |
| Rutas | 11 páginas fijas, 5 áreas dinámicas (`[area]`), 12 notas de blog y 13 tips: 41 URL indexables. Además `/api/intake` y `/api/intake/reintentar` |
| Contenido | Markdown con frontmatter → `scripts/build-content.mjs` → JSON |
| Metadata | `src/lib/metadata.ts` (`buildMetadata`): title, description, canónica absoluta, Open Graph, Twitter |
| Schema | `src/lib/schema.ts`: LegalService global; Service, FAQPage, Article y BreadcrumbList según la página |
| Analítica | GA4 `G-V20S3PF7YK` (`afterInteractive`) más Cloudflare Web Analytics, que inyecta el borde de Cloudflare |
| Formulario | `/evaluacion` → `/api/intake`: Turnstile, SMTP (nodemailer), WhatsApp Graph v25.0 y respaldo en KV por 30 días |

## 2. Lo que ya está bien (no tocar)

- **Metadata completa** en las 41 páginas: title único, description única, canónica absoluta igual a la URL, Open Graph 1200×630, Twitter `summary_large_image` y `lang="es-AR"`. No hay títulos ni descripciones duplicadas. **[Build]**
- **Un solo H1 por página** en las 41. **[Build]**
- **Códigos HTTP correctos.** **[Vivo]**
  - 200 en las 41 URL del sitemap.
  - 404 real en una ruta inexistente, en `/blog/x`, en `/tips/x` y en `/AREAS`. No hay soft 404.
  - 308 de `/areas/` a `/areas`.
  - Una URL con `?utm_source` responde 200 y su canónica limpia consolida la variante.
  - `/api/intake` responde 405 a GET.
- **Sitemap con 41 URL**, todas 200, indexables y canónicas. Excluye la API. **[Vivo]**
- **Enlaces internos sanos.** No hay enlaces rotos ni páginas huérfanas: todas reciben al menos un enlace interno. Cada nota y cada tip enlaza a su área, salvo dos casos (punto 4.6). **[Build]**
- **Autoría visible** en las 12 notas del blog: autor y fechas. **[Build]**
- **Conversiones medidas sin datos personales.** **[Código]**
  - Eventos: `form_start`, `generate_lead` (con área y urgencia), `contact_whatsapp`, `contact_click`, `evaluador_area` y `share`.
  - Ninguno envía nombre, teléfono, correo ni el texto de la consulta.
- **Estabilidad visual:** CLS 0 en las 4 páginas medidas. Accesibilidad 100. **[LH]**

**El hallazgo 4.2 del documento de encargo no se verifica.** `/areas` en producción lista las mismas siete áreas que la home: familia, tránsito, laboral, ART, salud y discapacidad, penal y sucesiones. No menciona litigios societarios ni patrimoniales. **[Vivo]**

La frase "conflictos complejos" aparece solo en tres lugares:
- la descripción del `manifest`;
- el `alternateName` del schema ("VINDEX | Estrategia Jurídica");
- el tono de `/sistema` ("litigio frontal", "revisión forense") y de `/criterio`.

Es una diferencia de registro, no una contradicción de servicios.

## 3. Hallazgos por prioridad

### P0: críticos

**3.1. Política de privacidad: errores de texto y proveedores incompletos.** **[Build]** `src/app/(site)/politica-de-privacidad/page.tsx`

Errores de texto:
- La sección 01 dice "el sitio web **VINDEX LEGAL.website**". Es un resto de un reemplazo automático: el dominio es vindexlegal.com.ar.
- La sección 05 dice "**VINDEX LEGAL LEGAL**".

Proveedores que no coinciden con las integraciones reales:
- La sección 07 atribuye la "analítica web" a Cloudflare. Pero el sitio usa **Google Analytics 4** (Google LLC), y eso no figura.
- No se mencionan Cloudflare Turnstile, el proveedor SMTP, ni el resguardo de consultas en Cloudflare KV con borrado a los 30 días.

Inteligencia artificial:
- La sección 04 dice que el canal de WhatsApp usa IA (Google). El código del sitio no usa IA.
- Si la usa el bot de WhatsApp, que es otro sistema, la frase es correcta. **[●] Confirmación del Dr. Retamal.**

Otros:
- La sección 08 remite a la "Dirección Nacional de Protección de Datos Personales". La autoridad de control de la Ley 25.326 hoy es la Agencia de Acceso a la Información Pública (AAIP); el enlace ya apunta a `/aaip`, pero el nombre quedó viejo. [No verificado en esta sesión: Decreto 746/2017.]
- La fecha de "Última actualización" dice "Mayo 2026".

Estas correcciones tocan texto jurídico, así que **requieren aprobación del texto exacto.**

**3.2. `www.vindexlegal.com.ar` no responde.** **[Vivo]** El proxy no logra conectar (502), y la auditoría de noviembre tampoco pudo resolver el nombre. Todo indica que **no hay registro DNS para `www`**.
- Impacto: quien tipea "www" ve un error, y cualquier enlace externo con www se pierde.
- Además, `middleware.ts` solo redirige de http a https. No redirige www a la versión sin www.
- Arreglo: un registro DNS `www` proxied y una regla de redirección 301 en Cloudflare, que se hace desde el panel. Como segunda línea, un 301 de www a la raíz en el middleware.

**3.3. Carga del contenido.** **[Build]** `src/app/(site)/loading.tsx` define un esqueleto "Cargando…" para todo el grupo `(site)`.

- **Qué pasa:** en las 41 páginas, el HTML entrega primero ese esqueleto dentro de `<main>`. El contenido real va en un `<div hidden>` que JavaScript intercambia después.
- **Impacto:** Googlebot ejecuta JavaScript y lo indexa igual. Los rastreadores que no ejecutan JavaScript (varios de IA y de redes sociales) solo ven el esqueleto.
- **Por qué sobra:** las páginas son estáticas, así que el esqueleto no aporta nada.
- **Estado:** corregido en el lote 1.

> **Corrección del 22/12.** En la primera versión de este diagnóstico atribuí a este archivo la demora del LCP. Una prueba A/B en el mismo build lo descartó: con y sin `loading.tsx`, el LCP de `/` es de 4,0 s y el de `/derecho-de-familia`, de 3,9 s. La causa real se explica en 3.4.

### P1: optimización fundamental

**3.4. Rendimiento móvil.** **[LH]**

| Página | Rendimiento | LCP | TBT | CLS |
|---|---|---|---|---|
| `/` | 84 | 3,1 s | 280 ms | 0 |
| `/derecho-de-familia` | 85 | 3,5 s | 250 ms | 0 |
| Nota "no me dejan ver a mis hijos" | 89 | 3,1 s | 200 ms | 0 |
| `/evaluacion` | 86 | 3,7 s | 150 ms | 0 |

Son mediciones de laboratorio. GA4, Turnstile y Cloudflare Insights no cargaron en la prueba porque esta red los bloquea, así que **en la realidad el resultado es algo peor**. No hay datos de campo (CrUX): PageSpeed Insights agotó su cupo sin clave. **[●] Medir con PSI desde el navegador.**

Causas, medidas con pruebas A/B en el mismo build local (Lighthouse en móvil):

1. **Las animaciones de entrada (`data-reveal`, en `FadeIn`).**
   - El contenido arranca con `opacity: 0`, desplazado y desenfocado. Recién se muestra cuando JavaScript hidrata la página y corre la transición de 0,9 s.
   - Con las animaciones desactivadas, el LCP de `/derecho-de-familia` baja de 4,0 a 3,0 s (puntaje de 85 a 94) y el de `/evaluacion`, de 3,8 a 3,1 s.
   - Son parte del diseño congelado: **requieren autorización.**
2. **El preloader** (`src/components/motion/Preloader.tsx`).
   - Tapaba la página unos 2 s en la primera visita de cada sesión.
   - Lighthouse no lo cuenta en el LCP (la pantalla no oculta el elemento para la métrica), pero el visitante sí lo veía.
   - **Corregido el 22/12, con tu aprobación:** ahora solo aparece si se entra por la home. Medido sin el preloader, el LCP de las áreas no cambió (4,0 s).
3. **Lo que queda, unos 2,5 s de demora de renderizado sin animaciones:** las fuentes, las animaciones del hero en la home, JavaScript sin usar y polyfills de legado. Falta medirlo por separado.
4. **Portada de las notas:** se cargaba con `loading="lazy"` siendo el elemento LCP. Corregido en el lote 1.

> **Corrección del 22/12.** Este diagnóstico atribuyó la demora primero a `loading.tsx` y después al preloader. Las pruebas A/B descartaron las dos hipótesis. La medición que sí mueve el LCP es la de las animaciones de entrada.

**3.5. Títulos largos.** **[Build]**
- 19 de 41 títulos superan los 60 caracteres con el sufijo " | VINDEX LEGAL", y Google los va a cortar.
  - Son 13 tips, 5 notas y `/evaluacion`.
  - El peor caso es el tip de discapacidad: 85 caracteres.
  - Los tips no tienen `titulo_seo` como las notas: usan el título editorial.
- El tip de la aseguradora tiene una descripción de 178 caracteres, por encima del máximo de 155.

**3.6. Home y entidad.** **[Build]**
- **Title:** "VINDEX LEGAL | Estudio Jurídico en La Plata, Buenos Aires". Pone la marca primero, que solo la buscan quienes ya la conocen. En el export de Search Console, "abogado familia La Plata" no aparece entre los primeros 20 resultados. Recomiendo "Abogados en La Plata | VINDEX LEGAL", que además coincide con el H1 actual.
- **Schema Person** (`attorney`): solo tiene nombre, cargo, URL y universidad. Le faltan `image` (la foto existe: `/marcelo-retamal.webp`), `knowsAbout` y `worksFor`.
- **`/direccion`:** la página del autor tiene 104 palabras, poco para la página que respalda la autoría de todo el blog.
- **Tips:** no muestran el autor.

**3.7. `llms.txt` desactualizado.** Todavía dice "perfil profesional y matrícula", aunque la matrícula se quitó del sitio el 6/12 (commit `c8882cb`).

**3.8. Fechas del sitemap.** `src/app/sitemap.ts` tiene fechas fijas. La home dice 7/10, pero cambió el 6/12 con el evaluador de servicios. Google le da menos peso a un `lastmod` que no coincide con los cambios reales.

### P2: crecimiento

**3.9. Dos notas sin área de destino.**
- "Estafa virtual / banco": 1 enlace entrante y ningún área de servicio relacionada.
- "Secuestro de autos Uber/DiDi": no enlaza a ningún área.

Ninguno de los dos temas tiene una página de servicio que les corresponda.

**3.10. Las páginas de servicio casi no aparecen en Google** **[GSC]**, mientras que las notas de salud y discapacidad sí rinden.
- Cada área tiene entre 410 y 550 palabras, con FAQ y Service schema.
- Comparadas con lo que pide el punto 8 del encargo, les faltan secciones de procedimiento, jurisdicción y documentación.

**3.11. Confusión de marca.** "grupo vindex" tuvo 301 impresiones **[GSC]**. Es otra entidad con nombre parecido. El `sameAs` y el GBP ayudan a separarlas. Conviene una página de LinkedIn de empresa cuando sea posible.

### P3: medición

**3.12. GA4 y Search Console.**
- Search Console ya está verificada (hay export).
- GA4 está instalado. **[●] Confirmar en GA4 que `generate_lead` y `contact_whatsapp` estén marcados como eventos clave.** Desde aquí no hay acceso.

**3.13. robots.txt gestionado por Cloudflare.** **[Vivo]** Cloudflare antepone su bloque "Managed robots.txt", que trae dos cosas:
- La línea `Content-Signal`: Lighthouse la marca como directiva desconocida. Google la ignora.
- Bloqueos a GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, meta-externalagent y otros.

Qué afecta y qué no:
- **No afecta** a Google Search, a los AI Overviews (que usan Googlebot), a ChatGPT Search (OAI-SearchBot) ni a Perplexity.
- **Sí afecta** al entrenamiento de modelos.

Es una decisión de negocio que se cambia en el panel de Cloudflare (AI Crawl Control). Hoy es coherente con `ai-train=no`.

## 4. Decisiones que no puedo tomar yo

1. **Matrícula en la ficha de autor.** El encargo pide "Matrícula CALP: Tomo LXVI, Folio 263". El 6/12 se quitó de todo el sitio a pedido tuyo (commit `c8882cb`). ¿Vuelve o no?
2. **Nuevas áreas:** derecho civil y comercial, societario, administrativo.
   - Rige la instrucción permanente de no crear contenido sobre contencioso administrativo PBA, fuero federal ni electoral.
   - Societario, y civil y comercial como área propia, solo si de verdad tomás esos casos.
   - Hoy ninguna página los ofrece. Crearlas sin casos reales detrás generaría consultas que no vas a atender.
3. **Identidad.** La frase propuesta ("conflictos civiles, comerciales, patrimoniales y personales") cambia el copy de la home y de las áreas. La regla vigente es no reescribir el copy existente. Mi recomendación es **no** cambiar la identidad: lo que hoy rinde en Google son las búsquedas de personas (salud, familia). Solo ajustaría el `manifest` y el `alternateName` para que digan lo mismo que el resto.
4. **Animaciones de entrada** (3.4). Son la causa medida del LCP lento: quitarlas ahorra 1 s en las áreas. Hay dos opciones que mantienen el efecto: mostrar sin animación el bloque de arriba (lo que se ve al cargar) y animar solo lo que aparece al hacer scroll, o acortar la transición. Necesitan tu autorización. El preloader ya quedó solo en la home.
5. **Texto de la política de privacidad** (3.1). Te paso el texto exacto de cada corrección para aprobar antes de publicarlo.
6. **DNS de `www`** (3.2). Se hace desde el panel de Cloudflare: te dejo los pasos, o lo hago con la API si me autorizás.

## 5. Plan propuesto para la Fase C (sujeto a aprobación)

**Lote 1.** Técnico y sin decisiones de contenido; es el que propongo hacer ya.
- Eliminar `loading.tsx` (3.3).
- Portada de las notas sin lazy y con prioridad (3.4).
- 301 de www a la raíz en el middleware (3.2).
- Fechas reales en el sitemap (3.8).
- Title de la home (3.6).
- `titulo_seo` para los 13 tips y la descripción larga (3.5).
- Person schema con foto y `knowsAbout` (3.6).
- Autor visible en los tips.
- `llms.txt` (3.7).
- `manifest` y `alternateName` coherentes.

**Lote 2.** Con texto aprobado por vos.
- Política de privacidad.
- Ampliar `/direccion`, sin inventar antecedentes.
- Las dos notas sin área.

**Lote 3.** Contenido.
- Ampliar las 5 áreas con procedimiento, jurisdicción y documentación.
- Plan editorial `SEO_CONTENT_PLAN.md` centrado en salud y discapacidad, que es lo que rinde.

**Documentación.** Los otros cuatro entregables de `docs/seo/` (`SEO_IMPLEMENTATION.md`, `SEO_URL_MAP.md`, `SEO_TEST_REPORT.md` y `SEO_CONTENT_PLAN.md`) se completan a medida que avanzan los lotes.
