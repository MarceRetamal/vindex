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
- **Las frases marcadas con (revisar) no están en el sitio.** Las agregué porque la pregunta las necesita; confirmalas o sacalas.
- **Un dato de la nota sobre impedimento de contacto hay que verificarlo.** La nota dice hoy que el delito de la Ley 24.270 "depende de instancia privada". No lo repetí en la sección nueva y quedó como `[TODO]`.
- **Revisá la fecha de las notas.** Si incorporás una sección, actualizá el campo `actualizado` en el encabezado. No toqué títulos ni metadescripciones.

---

## 3. Secciones nuevas (fase 5)

### Sección 1 · Denuncia por impedimento de contacto

**Página:** `src/content/blog/no-me-dejan-ver-a-mis-hijos-impedimento-contacto.md`
**Ubicación:** H2 nuevo, inmediatamente después del bloque "## Segunda vía: la penal, que existe y conviene entender bien" y antes de "## Tercera vía: los daños y perjuicios".
**Enlaces internos:** `/tips/no-me-dejan-ver-a-mis-hijos-primeros-pasos` (qué guardar) y `/evaluacion`.

```markdown
## Cómo denunciar al padre o a la madre de sus hijos si lo bloquea y no le deja verlos

Impedir u obstruir el contacto de los hijos menores con el progenitor que no convive es delito (Ley 24.270) y se denuncia ante [TODO: dónde se recibe la denuncia en La Plata]. Se presenta la prueba del impedimento: mensajes, bloqueos, fechas de encuentros frustrados y testigos. La denuncia tiene más peso si ya existe un régimen de comunicación fijado.

La ley protege igual a la madre que al padre: lo que cuenta es quién convive con los hijos y quién no. Si es usted quien quedó del lado de afuera, la denuncia está a su alcance sin importar cuál de los dos sea.

Qué conviene llevar el día que denuncie:

- Capturas de los mensajes en los que propuso días y horarios, y de las respuestas negativas o del silencio.

- La constancia del bloqueo, si lo bloquearon del teléfono o de las redes, con la fecha en que lo notó.

- Una lista de fechas: cada encuentro que se canceló, cada vez que fue a buscar a los chicos y no se los entregaron.

- Nombre y contacto de las personas que presenciaron esos intentos.

- Si ya tiene un régimen homologado o fijado por el juez, una copia, con el número de expediente del juzgado de familia.

Un bloqueo aislado o un fin de semana fallido no alcanzan: la denuncia necesita una conducta sostenida y probada. Por eso conviene empezar a documentar desde hoy, aunque todavía no haya decidido denunciar. En [qué guardar y qué no hacer cuando le impiden ver a sus hijos](/tips/no-me-dejan-ver-a-mis-hijos-primeros-pasos) tiene la lista paso a paso.

[TODO: qué pasa después de presentar la denuncia. Confirmar si el juez puede disponer un régimen de contacto provisorio y en qué plazo (art. 3, Ley 24.270), y cómo sigue la causa.]

[TODO: confirmar la naturaleza de la acción penal de la Ley 24.270 antes de afirmar quién puede impulsarla.]

Si existe una medida judicial que restringe el contacto, como una prohibición de acercamiento, no hay un impedimento ilegítimo que denunciar: lo que corresponde es pedir su revisión ante el juzgado que la dictó. (revisar)

La denuncia funciona mejor como respaldo de un reclamo ordenado en el juzgado de familia que como primer paso. Si quiere saber cuál de las dos vías le conviene empezar en su caso, puede contarnos su situación por la [evaluación confidencial](/evaluacion).
```

---

### Sección 2 · ¿Es legal Uber en La Plata?

**Página:** `src/content/blog/secuestro-autos-uber-didi-cabify-la-plata.md`
**Ubicación:** primer H2 de la nota, después del párrafo de entrada (el que termina en "…no tiene hoy una ordenanza propia que prohíba esta actividad.") y antes de "## El vacío que nadie le cuenta".
**Enlaces internos:** `/evaluacion`. La sección remite a los apartados de la misma nota.
**Nota:** el párrafo de entrada ya anticipa el vacío normativo. La sección lo dice como respuesta directa, y "El vacío que nadie le cuenta" queda como desarrollo. Si te resulta repetido, se puede acortar la última oración del párrafo de entrada.

```markdown
## ¿Es legal trabajar con Uber, Didi o Cabify en La Plata?

En La Plata no hay una ordenanza que prohíba ni que habilite el transporte por aplicaciones. Aun así, la Municipalidad labra actas y secuestra autos de choferes aplicando por analogía la ordenanza de remises, que fue escrita para otra actividad. Esa base es débil y es la que permite cuestionar el secuestro y reclamar los daños.

Esta es la situación al [TODO: fecha de revisión]. El Concejo Deliberante tiene en debate un proyecto de regulación para Uber, Didi y Cabify. [TODO: estado actual del proyecto.] Si se aprueba, la respuesta cambia.

Qué significa en la práctica, según de qué lado esté:

- **Si maneja:** el riesgo concreto es el acta y el secuestro del auto. Que no exista una norma propia no impide que el municipio actúe; lo que hace es debilitar su fundamento. Guarde el acta, anote la fecha y el lugar del secuestro y saque fotos del estado del vehículo antes y después.

- **Si viaja como pasajero:** las actas y los secuestros que describe esta nota apuntan al chofer y al vehículo. [TODO: confirmar si la normativa local prevé alguna sanción para el pasajero.]

La comparación que más se escucha es con Mar del Plata, y conviene tenerla clara: allí sí hay una ordenanza específica desde 2024, y la justicia confirmó multas a choferes. La Plata no tiene esa norma, y por eso no puede invocar el mismo fundamento.

Si ya le secuestraron el auto, más abajo explicamos por qué el secuestro no es una multa y qué puede reclamar el propietario.
```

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

La canasta llega hasta los 12 años. Para hijos de 13 años o más, el INDEC no publica una valorización propia. [TODO: qué referencia se usa como piso para adolescentes de 13 a 21 años.]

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

Son valores de noviembre de 2026, según el informe del INDEC publicado el 17 de diciembre de 2026. Si uno de los hijos tiene 13 años o más, la canasta no lo cubre y hay que usar otra referencia.

Sobre ese piso se agregan los gastos propios de cada uno, como el colegio, la salud o las actividades, y se descuenta lo que ya aporta el progenitor que convive con ellos, porque las tareas cotidianas de cuidado también cuentan como aporte (art. 660 del Código Civil y Comercial).

Cuando la cuota se fija como porcentaje del sueldo, ese porcentaje cambia según cuántos hijos haya, pero no hay una tabla legal. [TODO: decidir si se publican franjas orientativas para uno, dos y tres hijos. Hoy la nota no lo hace y dice que quien promete un número exacto por teléfono está improvisando.]

Un detalle que conviene prever: la obligación con cada hijo corre según su propia edad, hasta los 21 años o hasta los 25 si estudia. Cuando el mayor llega a ese límite, sirve que el acuerdo o la sentencia diga cómo se reparte la cuota entre los dos. (revisar)

Si necesita calcular la cuota de sus hijos con números reales, puede enviarnos la información por la [evaluación confidencial](/evaluacion).
```

---

## 4. Lista de [TODO] para completar

**Sección 1 · Denuncia por impedimento de contacto**
1. Dónde se recibe la denuncia en La Plata.
2. Qué pasa después de la denuncia: si el juez puede disponer un régimen de contacto provisorio y en qué plazo (art. 3, Ley 24.270), y cómo sigue la causa.
3. Naturaleza de la acción penal de la Ley 24.270: confirmar antes de afirmar quién puede impulsarla. Revisar también la frase actual de la nota ("depende de instancia privada").
4. (revisar) La frase sobre medidas judiciales que restringen el contacto.

**Sección 2 · Uber en La Plata**
5. Fecha de revisión del estado normativo.
6. Estado actual del proyecto de regulación en el Concejo Deliberante.
7. Si la normativa local prevé alguna sanción para el pasajero.

**Sección 3 · Cuota por hijo este año**
8. Qué referencia se usa como piso para hijos de 13 a 21 años, porque la canasta del INDEC llega hasta los 12.

**Sección 4 · Cuota por dos hijos**
9. Decisión sobre publicar o no franjas orientativas de porcentaje.
10. (revisar) La frase sobre cómo se reparte la cuota cuando el mayor llega al límite de edad.

**Completados con datos del INDEC (25/12/2026):** valores de noviembre de 2026 por tramo de edad (menores de 1 año, $602.230; 1 a 3 años, $716.786; 4 a 5 años, $608.989; 6 a 12 años, $765.721), según el informe técnico del 17/12/2026. Fuente: https://www.indec.gob.ar/indec/web/Nivel4-Tema-4-43-173. El ejemplo de dos hijos (4 y 8 años) suma $1.374.710.

**Mantenimiento:** los valores cambian todos los meses. El próximo informe sale el 18/01/2027, con los valores de diciembre de 2026. Si publicás estos montos, actualizalos cada mes o dejá solo el enlace al INDEC, para que la nota no quede desactualizada.
