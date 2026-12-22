# Reporte de pruebas SEO

## Lote 1 (22/12/2026)

| Prueba | Resultado |
|---|---|
| `npx tsc --noEmit` | OK, sin errores |
| `npx eslint .` | OK, 0 errores y 0 advertencias |
| `npm run build` | OK, 51/51 páginas estáticas generadas |
| Título y descripción en las 41 páginas | Sin duplicados. Ninguna descripción supera 155 caracteres |
| Canónica | Las 41 tienen canónica absoluta igual a su URL |
| H1 | Exactamente uno por página |
| Esqueleto "Cargando…" en el HTML | 0 páginas (antes: 41) |
| Portada de las notas | `loading="eager"` y `fetchPriority="high"` en el artículo |
| Títulos de más de 60 caracteres | 7 (antes: 19): 6 notas con `titulo_seo` del PR #38 y `/derecho-laboral` (62) |
| Sitemap | 41 URL. Home, `/direccion` y `/penal-urgente` con `lastmod` del 6/12/2026 |
| JSON-LD del abogado | Person con `@id`, `image`, `worksFor` y `knowsAbout` |

## Medición de rendimiento (Lighthouse 12, móvil)

Prueba A/B sobre el mismo build local (`next start`), con y sin `loading.tsx`:

| Página | Con `loading.tsx` | Sin `loading.tsx` |
|---|---|---|
| `/` | LCP 4,0 s | LCP 4,0 s |
| `/derecho-de-familia` | LCP 3,9 s | LCP 3,9 s |

En las dos versiones la demora de renderizado del LCP fue de unos 3,5 s y el CLS, 0. **Quitar el esqueleto no cambia el LCP:** mejora lo que reciben los rastreadores sin JavaScript, no la velocidad.

### Preloader solo en la home

| Página | LCP | Puntaje |
|---|---|---|
| `/` | 4,0 s | 81 |
| `/derecho-de-familia` | 4,0 s | 85 |
| `/evaluacion` | 3,8 s | 85 |
| Nota "no me dejan ver a mis hijos" | 4,0 s | 85 |

El LCP medido no cambia: Lighthouse no contaba la pantalla de entrada en la métrica. El beneficio es lo que ve el visitante, que ya no espera unos 2 s detrás de la pantalla cuando entra por una nota o un área.

Prueba en navegador (Playwright):
- entrando por `/derecho-de-familia`, la pantalla no existe;
- al navegar después a la home tampoco aparece;
- entrando por `/` se ve y a los 2,9 s ya no está;
- sin errores en la consola ni de hidratación.

### Prueba de diagnóstico: animaciones de entrada desactivadas

Build temporal, no publicado; el CSS se restauró después de medir.

| Página | Con animaciones | Sin animaciones |
|---|---|---|
| `/derecho-de-familia` | LCP 4,0 s, puntaje 85 | LCP 3,0 s, puntaje 94 |
| `/evaluacion` | LCP 3,8 s, puntaje 85 | LCP 3,1 s, puntaje 93 |
| `/` | LCP 4,0 s | LCP 4,0 s (el elemento LCP es el texto SVG del hero, que tiene su propia animación) |

## Advertencias

- **Valores de laboratorio:** GA4, Turnstile y Cloudflare Insights no cargaron en la prueba porque la red de este entorno los bloquea.
- **Sin datos de campo (CrUX):** PageSpeed Insights sin clave de API agotó su cupo diario.
- **Redirección de `www` no probada en producción:** el registro DNS todavía no existe.

## Pendiente

- Medir con PageSpeed Insights desde el navegador, sobre producción, después del merge.
- Validar el JSON-LD de una nota y de un tip en Rich Results Test.
