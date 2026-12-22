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

En las dos versiones la demora de renderizado del LCP fue de unos 3,5 s y el CLS, 0. **Quitar el esqueleto no cambia el LCP:** mejora lo que reciben los rastreadores sin JavaScript, no la velocidad. La causa de la demora es el preloader (auditoría, 3.4).

## Advertencias

- **Valores de laboratorio:** GA4, Turnstile y Cloudflare Insights no cargaron en la prueba porque la red de este entorno los bloquea.
- **Sin datos de campo (CrUX):** PageSpeed Insights sin clave de API agotó su cupo diario.
- **Redirección de `www` no probada en producción:** el registro DNS todavía no existe.

## Pendiente

- Medir con PageSpeed Insights desde el navegador, sobre producción, después del merge.
- Validar el JSON-LD de una nota y de un tip en Rich Results Test.
