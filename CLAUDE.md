@AGENTS.md

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## Optimización de trabajo y tokens

1. Utilizar `caveman:caveman` como criterio habitual de comunicación concisa.
2. Utilizar `ponytail:ponytail` para evitar código redundante y soluciones innecesariamente complejas.
3. Antes de refactorizaciones importantes, utilizar `ponytail:ponytail-audit`.
4. Para correcciones puntuales, utilizar `caveman:surgical-patch`.
5. Después de implementar cambios, utilizar `ponytail:ponytail-review` cuando corresponda.
6. Antes de finalizar tareas, verificar los resultados y detenerse cuando estén cumplidos los objetivos.
7. No invocar skills que no aporten valor a la tarea.
8. No repetir contexto, explicaciones ni resultados ya comunicados.
9. Priorizar modificaciones pequeñas, precisas y verificables.
10. No sacrificar seguridad, accesibilidad, rendimiento ni mantenibilidad por ahorrar tokens.

## Diseño y desarrollo de VINDEX LEGAL

Utilizar las skills especializadas instaladas cuando la tarea lo requiera:

- `impeccable-vindex:impeccable-vindex` para dirección de arte e interfaces con la identidad de VINDEX LEGAL.
- `impeccable` para refinamiento visual.
- `emil-design-eng` para interacciones.
- `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-react`, `gsap-plugins`, `gsap-performance`, `gsap-utils` y `gsap-frameworks` para animaciones justificadas.
- `web-design-guidelines` para accesibilidad y calidad de interfaz.

## Restricciones

- No realizar despliegues sin autorización.
- No ejecutar commits ni push sin autorización.
- No instalar dependencias sin autorización.
- No modificar archivos fuera del alcance de la tarea.
- No inventar resultados de pruebas ni auditorías.
