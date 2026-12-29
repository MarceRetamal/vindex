# Auditoría y actualización de Nodemailer

Diagnóstico: 22/12/2026. Actualización y pruebas: 29/12/2026.

## Resultado

`nodemailer` pasa de 9.1.1 (`^9.0.3`) a 11.4.1, con versión exacta. Se quita `@types/nodemailer` porque la línea 11 trae sus propios tipos. No cambia el código de la aplicación.

`npm audit --omit=dev` pasa de 1 aviso alto (`nodemailer`) a 0.

## Avisos

El 22/12 alcanzaban a la 9.1.1 al menos 22 avisos: 12 en la base de npm (corregidos hasta la 10.1.4) y 10 en el [repositorio oficial](https://github.com/nodemailer/nodemailer/security/advisories) (hasta la 10.6.11). No se verificaron números CVE.

Entre el 25 y el 27/12 se publicaron otros siete: GHSA-6jq5-7362-344c, GHSA-3p5m-c923-8vwg, GHSA-cmwp-c7pw-77gh, GHSA-7pv9-32cg-2c45, GHSA-hx48-g5f7-gf47, GHSA-vjpc-3v99-w874 y GHSA-66j7-cqp9-q65m. No se pudo leer el detalle de sus rangos. Que la 11.4.1 (27/12) los corrige es una inferencia a partir del registro de cambios y de las fechas. `npm audit` no informa avisos sobre 11.4.1.

El [proyecto](https://github.com/nodemailer/nodemailer/blob/master/SECURITY.md) solo publica correcciones para la última línea mayor.

## Exposición previa

No se encontró una vía de explotación desde el formulario:

- La validación del servidor rechazó los 13 ejemplos de direcciones maliciosas de los avisos probados el 22/12.
- El remitente y el destinatario del estudio son fijos.
- No se usan adjuntos, descargas por URL, DKIM, OAuth ni direcciones de conexión en formato URL.
- El servidor de correo es Gmail por el puerto 465 con TLS.

Es una conclusión a partir del código y de las pruebas, no una garantía.

## Pruebas con 11.4.1

| Prueba | Resultado |
|---|---|
| `tsc --noEmit`, `npm run lint` | Correctos |
| `npm run build:cloudflare`, `wrangler deploy --dry-run` | Correctos |
| Consulta por `/api/intake` | 200; llegan el correo al estudio y la confirmación |
| Seis direcciones inválidas | 400; no se envía nada |
| Salto de línea y `Bcc:` en el nombre | No agrega destinatarios ni cabecera |
| Clave SMTP incorrecta | 200; `EAUTH`; la consulta queda guardada |
| Servidor mudo | 200 a los 30 s; `ETIMEDOUT`; la consulta queda guardada |
| Sin `SMTP_PASS` | 200; la consulta queda guardada |
| Tarea programada con el servidor restablecido | Reenvía lo guardado y vacía la cola |
| Pedido externo a `/api/intake/reintentar` | 404 |

Las pruebas usaron el Worker compilado en local, un servidor SMTP falso en `127.0.0.1` sin TLS y las claves de prueba de Turnstile. No se enviaron correos reales.

## Sin verificar

- Conexión real a Gmail por TLS en el puerto 465. Requiere una consulta de prueba en producción.
- Versión de Node que usa Workers Builds. Nodemailer 11 exige Node 20 o posterior.
- El formulario desde el navegador; se probó la ruta que recibe sus datos.

## Pendientes, fuera de este cambio

1. Las consultas guardadas se borran a los 30 días sin aviso al estudio. Conviene una alerta por otra vía.
2. El transporte SMTP no define tiempos límite: un servidor mudo demora la respuesta 30 segundos.
3. Cada ronda reintenta hasta 20 consultas, sin máximo de intentos.
4. Los errores de correo se registran completos y podrían incluir direcciones (inferencia).
5. `npm audit` completo mantiene 18 avisos en herramientas de desarrollo (1 crítico, 4 altos, 13 moderados).

## Cómo volver atrás

Revertir el commit restaura `package.json` y `package-lock.json`.
