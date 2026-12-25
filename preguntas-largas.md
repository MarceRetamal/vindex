# Preguntas largas: diagnóstico y secciones nuevas

Fuente: export de Search Console de vindexlegal.com.ar, últimos 3 meses al 05/12/2026, búsquedas de 4 palabras o más. 43 búsquedas, 142 impresiones, 0 clics. Es una muestra chica: sirve para ordenar prioridades, no para sacar conclusiones firmes.

Nada de este archivo está publicado. Las secciones son borradores para revisar e incorporar a mano.

---

## 1. Prioridades (fase 4)

Puntaje de orden: impresiones × 2 si la posición promedio está entre 8 y 30; × 1 si no. La posición es un promedio ponderado por impresiones.

| # | Pregunta | Impr. | Pos. | Estado | Dónde va la respuesta | Por qué |
|---|---|---|---|---|---|---|
| 1 | ¿Cómo denuncio al padre de mis hijas si me bloquea y no me deja verlas? | 22 | 10,1 | A MEDIAS | blog/no-me-dejan-ver-a-mis-hijos-impedimento-contacto | La nota dice que existe la vía penal, pero no cómo ni dónde se denuncia, ni qué llevar. Además está escrita pensando en un padre, y quien pregunta es una madre. |
| 2 | ¿Es legal Uber en La Plata? | 16 | 9,0 | A MEDIAS | blog/secuestro-autos-uber-didi-cabify-la-plata | El título para Google promete "¿es legal?", pero la respuesta hay que deducirla. No dice nada del pasajero. |
| 3 | ¿Cuánto es la cuota alimentaria por hijo este año? | 11 | 11,6 | A MEDIAS | blog/cuota-alimentaria-cuanto-corresponde-hasta-cuando | Quien busca quiere un monto. La nota menciona la Canasta de Crianza, pero no da el valor ni dice dónde consultarlo. |
| 4 | ¿Cuánto es la cuota alimentaria por dos hijos? | 8 | 31,0 | A MEDIAS | blog/cuota-alimentaria-cuanto-corresponde-hasta-cuando | La nota solo dice que la cuota cambia según cuántos hijos hay. |
| 5 | ¿Puedo darme por despedido si no me pagan las horas extras? | 1 | 24,0 | A MEDIAS | blog/despido-sin-causa-como-se-calcula-indemnizacion | Postergada: una sola impresión. |
| 6 | ¿Qué incluye la cuota alimentaria? | 2 | 39,5 | A MEDIAS | blog/cuota-alimentaria… | Postergada: volumen mínimo. |
| 7 | ¿Hay un mínimo o un máximo de cuota? | 2 | 41,5 | A MEDIAS | blog/cuota-alimentaria… | Postergada: volumen mínimo. |

Elegidas: 1, 2, 3 y 4.

**Descartadas**

- **Porcentaje de la cuota (21 impr.):** ya respondida con subtítulo propio y en las preguntas frecuentes de la nota.
- **Qué hacer si no me dejan ver a mi hijo (8) y negativa por escrito de la obra social (1):** respondidas arriba de todo en sus tips.
- **Abogado de ART o de accidente de trabajo (31) y abogado de alimentos (1):** buscan contratar, no aprender. Ya tienen su página de servicio. La posición 58 no se arregla con contenido.
- **Teléfono de IOMA (6):** buscan contactar a IOMA.
- **Ibidem (9) y calle 14 entre 56 y 57 (2):** buscan a otro estudio y otra dirección.
- **"estas son las fechas" (1):** no se puede saber qué busca.

**Páginas que conviene no tocar:** ninguna tiene clics, así que el criterio de "mayoría de clics" no se puede aplicar. Por posición, conviene dejar como están `/tips/ioma-niega-o-demora-cobertura-amparo` (2,2) y `/tips/no-me-dejan-ver-a-mis-hijos-primeros-pasos` (5,7).

---

## 2. Antes de incorporar las secciones

- **El blog no reconoce subtítulos de tercer nivel.** El parser (`scripts/markdown.mjs`) solo convierte `## ` en subtítulo; un `### ` se publicaría como texto. Por eso las cuatro secciones son H2 y entran en el índice de la nota.
- **Cada ítem de lista va separado por una línea en blanco**, como en el resto de las notas. Si no, el parser junta todos los ítems en uno.
- **Ya no quedan [TODO] en los textos.** Lo que queda por confirmar está en la lista de la sección 4 de este archivo y al pie de las secciones 1 y 2.
- **El dato de instancia privada de la nota actual está bien.** Lo verifiqué: la Ley 24.270 (art. 4) incorporó el impedimento de contacto al art. 72 del Código Penal, y la Ley 27.455 lo mantuvo como inciso 3. No hace falta corregir esa frase.
- **Revisá la fecha de las notas.** Si incorporás una sección, actualizá el campo `actualizado` en el encabezado. No toqué títulos ni metadescripciones.

---

## 3. Secciones nuevas (fase 5)

### Sección 1 · Denuncia por impedimento de contacto

**Página:** `src/content/blog/no-me-dejan-ver-a-mis-hijos-impedimento-contacto.md`
**Ubicación:** H2 nuevo, inmediatamente después del bloque "## Segunda vía: la penal, que existe y conviene entender bien" y antes de "## Tercera vía: los daños y perjuicios".
**Enlaces internos:** `/tips/no-me-dejan-ver-a-mis-hijos-primeros-pasos` (qué guardar) y `/evaluacion`.
**Fuentes verificadas el 25/12/2026:**
- Ley 24.270, texto en argentina.gob.ar: https://www.argentina.gob.ar/normativa/nacional/norma-668/texto
- Art. 72 del Código Penal según Ley 27.455: https://www.argentina.gob.ar/normativa/nacional/norma-315663/texto
- Ministerio Público de la Provincia de Buenos Aires, "¿Cómo hacer una denuncia?": https://www.mpba.gov.ar/denuncia
- Domicilio y teléfonos de la Oficina de Denuncias de La Plata, según el folleto oficial del MPF: https://www.mpba.gov.ar/files/folletos/violencia/LaPlata.pdf

```markdown
## Cómo denunciar al padre o a la madre de sus hijos si lo bloquea y no le deja verlos

Impedir u obstruir ilegalmente el contacto de los hijos menores con el progenitor que no convive es delito (Ley 24.270). En La Plata se denuncia en la Oficina de Denuncias del Ministerio Público Fiscal, en la fiscalía de turno o en una comisaría. Hay que llevar el DNI y la prueba del impedimento: mensajes, bloqueos, fechas y testigos.

La ley protege igual a la madre que al padre: lo que cuenta es quién convive con los hijos y quién no. La pena prevista es de un mes a un año de prisión, y de seis meses a tres años si el hijo tiene menos de diez años o una discapacidad. También es delito mudar al chico de domicilio sin autorización judicial para impedir el contacto.

Dónde presentarla:

- **Oficina de Denuncias del Ministerio Público Fiscal de La Plata:** calle 7 entre 56 y 57 N° 1155, teléfonos (221) 416-5308 y (221) 416-5309. Las oficinas de denuncias atienden de 8 a 14.

- **Fuera de ese horario,** en la fiscalía de turno o en la comisaría más cercana, que comunica la denuncia a la fiscalía.

- **En línea,** por el sistema Mi Seguridad del Ministerio de Seguridad de la Provincia.

La denuncia es gratuita y no exige abogado, aunque conviene llevarla preparada. Las vías y los horarios vigentes figuran en la [página de denuncias del Ministerio Público](https://www.mpba.gov.ar/denuncia).

Un dato que cambia la estrategia: es un delito de instancia privada (art. 72 del Código Penal). Por regla, la causa arranca con su denuncia, no de oficio. La ley prevé excepciones, pero no conviene esperar que la fiscalía actúe por su cuenta.

Qué conviene llevar el día que denuncie:

- Capturas de los mensajes en los que propuso días y horarios, y de las respuestas negativas o del silencio.

- La constancia del bloqueo, si lo bloquearon del teléfono o de las redes, con la fecha en que lo notó.

- Una lista de fechas: cada encuentro que se canceló, cada vez que fue a buscar a los chicos y no se los entregaron.

- Nombre y contacto de las personas que presenciaron esos intentos.

- Si ya tiene un régimen homologado o fijado por el juez, una copia, con el número de expediente del juzgado de familia.

Un bloqueo aislado o un fin de semana fallido no alcanzan: la denuncia necesita una conducta sostenida y probada. Por eso conviene empezar a documentar desde hoy, aunque todavía no haya decidido denunciar. En [qué guardar y qué no hacer cuando le impiden ver a sus hijos](/tips/no-me-dejan-ver-a-mis-hijos-primeros-pasos) tiene la lista paso a paso.

Qué pasa después: la ley obliga al tribunal a disponer, en un plazo no mayor de diez días, los medios necesarios para restablecer el contacto. Si corresponde, puede fijar un régimen de comunicación provisorio de hasta tres meses o, si ya existe uno, hacerlo cumplir. En todos los casos, los antecedentes se envían a la justicia de familia (art. 3, Ley 24.270).

La ley castiga a quien impide el contacto ilegalmente. Si una medida judicial lo restringe, como una prohibición de acercamiento, cumplirla no es delito: lo que corresponde es pedir su revisión ante el juzgado que la dictó.

La denuncia funciona mejor como respaldo de un reclamo ordenado en el juzgado de familia que como primer paso. Si quiere saber cuál de las dos vías le conviene empezar en su caso, puede contarnos su situación por la [evaluación confidencial](/evaluacion).
```

**Para revisar antes de publicar:**
- El domicilio y los teléfonos salen del folleto del MPF sobre violencia de género de La Plata; la página general no los repite. Confirmá que sigan vigentes, o reemplazalos por el enlace al [mapa de dependencias](https://www.mpba.gov.ar/mapa).
- La página del MPF ofrece Mi Seguridad como vía general de denuncia en línea. No verifiqué que acepte este delito en particular.
- Las excepciones a la instancia privada (art. 72, inc. c, CP) incluyen el caso del delito cometido por un ascendiente "cuando resultare más conveniente para el interés superior" del chico. En la sección lo dejé como "la ley prevé excepciones", sin desarrollarlo. Definí si querés ampliarlo.

---

### Sección 2 · ¿Es legal Uber en La Plata?

**Página:** `src/content/blog/secuestro-autos-uber-didi-cabify-la-plata.md`
**Ubicación:** primer H2 de la nota, después del párrafo de entrada (el que termina en "…no tiene hoy una ordenanza propia que prohíba esta actividad.") y antes de "## El vacío que nadie le cuenta".
**Enlaces internos:** `/evaluacion`. La sección remite a los apartados de la misma nota.
**Fuentes consultadas el 25/12/2026** (son notas de prensa; no encontré el digesto ni los expedientes del Concejo Deliberante en línea):
- Mar del Plata habilitó Uber, Cabify y Didi (Letra P, 18/06/2026): https://www.letrap.com.ar/conurbano/mar-del-plata-habilito-uber-cabify-y-didi-un-fuerte-debate-oficialismo-y-oposicion-n5424564
- Proyecto de suspensión de multas por 180 días en La Plata (Diputados Bonaerenses, 26/06/2026): https://diputadosbsas.com.ar/choferes-de-accaura-moratoria-multas-apps/
- Remiseros piden al Concejo que avance con la regulación (La Plata 1, 03/11/2026): https://www.laplata1.com/2026-11-03/remiseros-de-la-plata-se-movilizan-contra-las-aplicaciones-de-viajes-y-exigen-cambios-en-la-ordenanza-126972/

```markdown
## ¿Es legal trabajar con Uber, Didi o Cabify en La Plata?

En La Plata no hay una ordenanza que prohíba ni que habilite el transporte por aplicaciones. Aun así, la Municipalidad labra actas y secuestra autos de choferes aplicando por analogía la ordenanza de remises, que fue escrita para otra actividad. Esa base es débil y es la que permite cuestionar el secuestro y reclamar los daños.

Esta es la situación a diciembre de 2026. En el Concejo Deliberante hay propuestas en debate: una para regular la actividad y otra, presentada en junio de 2026, para suspender por 180 días las multas y los secuestros a los choferes de aplicaciones. Según la información pública disponible, ninguna se aprobó. Si alguna se aprueba, esta respuesta cambia.

Qué significa en la práctica, según de qué lado esté:

- **Si maneja:** el riesgo concreto es el acta y el secuestro del auto. Que no exista una norma propia no impide que el municipio actúe; lo que hace es debilitar su fundamento. Guarde el acta, anote la fecha y el lugar del secuestro y saque fotos del estado del vehículo antes y después.

- **Si viaja como pasajero:** las actas y los secuestros conocidos apuntan al chofer y al vehículo. No conocemos ninguna norma local que sancione al pasajero.

El caso de Mar del Plata muestra hacia dónde puede ir esto. Durante años, el municipio sancionó a los choferes con una norma específica, y la justicia confirmó multas. En junio de 2026, el Concejo Deliberante de General Pueyrredon aprobó una ordenanza que habilita y regula Uber, Didi y Cabify. La Plata no tiene ni la norma que prohibía ni la que hoy habilita.

Si ya le secuestraron el auto, más abajo explicamos por qué el secuestro no es una multa y qué puede reclamar el propietario.
```

**Para revisar antes de publicar:**
- Las dos afirmaciones sobre el Concejo de La Plata (que hay propuestas en debate y que ninguna se aprobó) salen de notas de prensa, la más reciente del 03/11/2026. Si podés, confirmalas con el Concejo o con el digesto municipal antes de publicar.
- "No conocemos ninguna norma local que sancione al pasajero" es una afirmación de lo que no encontré, no de lo que la ley dice. Si preferís, sacá esa oración y dejá solo la primera.

**Corrección necesaria en la nota ya publicada.** La nota actual (fechada el 13/10/2026) dice que Mar del Plata "desde 2024 tiene una ordenanza específica que tipifica de manera expresa la prestación de transporte de pasajeros sin habilitación municipal", y usa ese caso como ejemplo de prohibición vigente. Desde el 18/06/2026, Mar del Plata habilita y regula las aplicaciones. Hay que corregir dos lugares:

1. En "## El vacío que nadie le cuenta", el primer párrafo. Texto sugerido:

```markdown
A diferencia de Mar del Plata, que durante años sancionó esta actividad con una norma específica y en junio de 2026 aprobó una ordenanza que la habilita y la regula, La Plata no cuenta con una norma propia que regule, prohíba o siquiera mencione el transporte por aplicaciones. El propio Concejo Deliberante lo reconoce: los proyectos que impulsan una regulación para Uber, Didi y Cabify describen la situación actual como un vacío normativo, no como una prohibición vigente.
```

2. En "## Lo que dice la jurisprudencia, sin maquillarla", las primeras oraciones del primer párrafo. Texto sugerido:

```markdown
Hay que ser honestos con lo que existe y lo que no. En Mar del Plata, mientras rigió una norma específica, la Justicia Correccional confirmó multas a choferes de Uber por prestar transporte sin habilitación municipal: ahí la norma existía, estaba tipificada, y el municipio tenía sustento. Ese antecedente juega en contra de quien pretenda sostener que la actividad es lícita sin más análisis. Pero La Plata nunca tuvo esa norma, y no puede invocar el mismo fundamento.
```

Además, conviene actualizar el campo `actualizado` y el cierre de la nota, que dice "a octubre de 2026".

---

### Sección 3 · Cuota por hijo este año

**Página:** `src/content/blog/cuota-alimentaria-cuanto-corresponde-hasta-cuando.md`
**Ubicación:** H2 nuevo, después de "## Cuánto: lo que la ley dice (y lo que no dice)", detrás del párrafo que empieza "Un punto de técnica que evita volver a tribunales…", y antes de "## Desde cuándo se debe".
**Enlaces internos:** `/blog/canasta-crianza-cuota-alimentaria-fallos` y `/evaluacion`.

```markdown
## Cuánto es la cuota alimentaria por hijo este año

No hay un monto fijo por hijo: cada cuota se calcula según lo que necesita ese hijo y lo que puede pagar quien la debe. La referencia que más usan los juzgados como piso es la Canasta de Crianza del INDEC, que se publica todos los meses. Para noviembre de 2026 marca estos valores mensuales por hijo, según la edad:

- Menores de 1 año: $602.230.

- De 1 a 3 años: $716.786.

- De 4 a 5 años: $608.989.

- De 6 a 12 años: $765.721.

Son los valores del informe técnico que el INDEC publicó el 17 de diciembre de 2026. El próximo, con los valores de diciembre, sale el 18 de enero de 2027. Los informes y la serie completa desde 2020 están en la [página oficial de la canasta de crianza del INDEC](https://www.indec.gob.ar/indec/web/Nivel4-Tema-4-43-173).

La canasta llega hasta los 12 años. Para hijos de 13 años o más, el INDEC no publica un valor propio, porque considera que desde esa edad disminuyen las horas de cuidado. Las necesidades, en cambio, no bajan: los tribunales toman como base el tramo de 6 a 12 años y la ajustan hacia arriba según la edad y los gastos reales del adolescente. Por ejemplo, en junio de 2024 la Cámara de Apelaciones de Gualeguaychú fijó para dos adolescentes una cuota equivalente a una vez y media la canasta de 6 a 12 años.

Tres cosas para leer bien ese número:

- **Es un piso, no un techo.** La canasta mide el costo de crianza promedio. Si el nivel de vida del obligado es mayor, la cuota puede estar muy por encima: en abril de 2026, la Cámara de Apelaciones de Bariloche confirmó una cuota equivalente a 2,6 veces la canasta.

- **Incluye el valor del cuidado.** Además de comida, salud, educación y vivienda, la canasta suma el valor del tiempo que dedica quien cría. Por eso sirve también para mostrar cuánto aporta el progenitor que convive.

- **Los montos de años anteriores no sirven.** Si encontró una cifra de 2023 o de 2024, ya no refleja lo que cuesta hoy criar a un hijo. Por la misma razón, una cuota fijada en pesos sin actualización pierde valor mes a mes.

Cuando quien debe la cuota tiene sueldo registrado, el juez suele fijarla como un porcentaje de sus ingresos, y la canasta funciona como control de que ese porcentaje alcance. Los fallos más recientes sobre cómo se usa están en [la canasta de crianza y lo que están fallando los jueces](/blog/canasta-crianza-cuota-alimentaria-fallos).
```

---

### Sección 4 · Cuota por dos hijos

**Página:** `src/content/blog/cuota-alimentaria-cuanto-corresponde-hasta-cuando.md`
**Ubicación:** H2 nuevo, inmediatamente después de la sección 3 y antes de "## Desde cuándo se debe".
**Enlaces internos:** `/evaluacion`. La sección remite a la sección anterior.

```markdown
## Cuánto es la cuota alimentaria por dos hijos

Tampoco hay un número fijo para dos hijos. Se miran las necesidades de cada uno por separado, según su edad, sus gastos y su nivel de vida, y se las pone frente a la capacidad económica de quien debe la cuota. La Canasta de Crianza del INDEC ayuda porque da un valor distinto para cada tramo de edad.

Un ejemplo de cómo se arma el piso con la canasta:

- Hijo de 4 años (tramo de 4 a 5 años): $608.989.

- Hijo de 8 años (tramo de 6 a 12 años): $765.721.

- Piso de referencia para los dos: $1.374.710 por mes.

Son valores de noviembre de 2026, según el informe del INDEC publicado el 17 de diciembre de 2026. Si uno de los hijos tiene 13 años o más, la canasta no tiene un valor para su edad: se parte del tramo de 6 a 12 años y se ajusta según sus necesidades, como explicamos en la sección anterior.

Sobre ese piso se agregan los gastos propios de cada uno, como el colegio, la salud o las actividades, y se descuenta lo que ya aporta el progenitor que convive con ellos, porque las tareas cotidianas de cuidado también cuentan como aporte (art. 660 del Código Civil y Comercial).

Cuando la cuota se fija como porcentaje del sueldo, ese porcentaje cambia según cuántos hijos haya, pero no hay una tabla legal que diga cuánto corresponde para uno, dos o tres. Cada juez lo define según las necesidades de los chicos y la capacidad del obligado.

Un detalle que conviene prever: la obligación con cada hijo corre según su propia edad, hasta los 21 años o hasta los 25 si estudia. Si la cuota se fija como un monto único para los dos, conviene que el acuerdo diga qué parte le corresponde a cada uno. Así, cuando el mayor llegue a ese límite, queda claro qué se mantiene para el menor y se evita otra discusión.

Si necesita calcular la cuota de sus hijos con números reales, puede enviarnos la información por la [evaluación confidencial](/evaluacion).
```

---

## 4. Lista de [TODO] para completar

**Sección 1 · Denuncia por impedimento de contacto**
Completada con fuentes oficiales el 25/12/2026. Quedan tres puntos para revisar, listados al pie de la sección: vigencia del domicilio de la Oficina de Denuncias, alcance de Mi Seguridad y si se amplían las excepciones del art. 72.

**Sección 2 · Uber en La Plata**
Completada el 25/12/2026 con fuentes de prensa. Quedan para revisar: confirmar con el Concejo que ningún proyecto se aprobó, y decidir si queda la oración sobre el pasajero. **Además, la nota publicada tiene un dato desactualizado sobre Mar del Plata**; la corrección sugerida está al pie de la sección.

**Sección 3 · Cuota por hijo este año**
Completada el 25/12/2026. Para adolescentes de 13 a 21 años se usa como ejemplo un fallo de la Cámara de Apelaciones de Gualeguaychú (Entre Ríos, 06/06/2024), citado en la doctrina de Deolinda S. Almada, "Canasta de crianza y adolescentes" (Microjuris, MJ-DOC-17950-AR, 09/09/2024): https://aldiaargentina.microjuris.com/2024/09/11/doctrina-canasta-de-crianza-y-adolescentes/. No es un precedente de la Provincia de Buenos Aires. Si tenés uno de la SCBA o de la Cámara de La Plata, conviene reemplazarlo.

**Sección 4 · Cuota por dos hijos**
Completada el 25/12/2026. Dos decisiones que tomé y que podés revertir: no publicar franjas de porcentaje, para mantener el criterio que ya tiene la nota, y reformular la frase sobre el reparto de la cuota como consejo práctico, sin citar una norma.

**Completados con datos del INDEC (25/12/2026):** valores de noviembre de 2026 por tramo de edad (menores de 1 año, $602.230; 1 a 3 años, $716.786; 4 a 5 años, $608.989; 6 a 12 años, $765.721), según el informe técnico del 17/12/2026. Fuente: https://www.indec.gob.ar/indec/web/Nivel4-Tema-4-43-173. El ejemplo de dos hijos (4 y 8 años) suma $1.374.710.

**Mantenimiento:** los valores cambian todos los meses. El próximo informe sale el 18/01/2027, con los valores de diciembre de 2026. Si publicás estos montos, actualizalos cada mes o dejá solo el enlace al INDEC, para que la nota no quede desactualizada.
