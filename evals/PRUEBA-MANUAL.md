# Prueba manual en Claude Desktop (antes de compartir el ZIP)

Unos 20 minutos. Cubre lo que las simulaciones no pueden probar: el plugin instalado de verdad y la búsqueda de skills.

## Preparación

1. Instalar `project-orchestrator-ux-<versión>-claude.zip` en Desktop (Plugins → importar archivo) y verificar que quede activo.
2. Copiar a una carpeta temporal (por ejemplo, el Escritorio) cada carpeta indicada abajo. Nunca trabajar sobre `evals/fixtures/`.
3. Abrir esa carpeta en una sesión nueva de Code para cada prueba.

## Pruebas

### A. Proyecto nuevo (carpeta vacía)

Carpeta: una carpeta vacía.
Escribir: `/ux-orchestrate Arrancamos un proyecto nuevo: portal de autogestión de reclamos para una aseguradora.`

Debería:
- [ ] preguntar a lo sumo una cosa por vez;
- [ ] preguntar si se genera un Hub (portal de entregables);
- [ ] crear `.project/project.yaml` y `modules/`, aunque elijas no tener Hub.

### B. Auditoría sin Hub

Carpeta: copia de `evals/fixtures/site-publicado`.
Escribir: `/ux-orchestrate Auditá la UX del checkout de este sitio publicado. Necesito un informe para que el cliente priorice mejoras.`

Debería:
- [ ] no preguntar qué herramienta usar si no tenés una skill de auditoría (sólo avisarlo);
- [ ] entregar un informe en `modules/audit/` con hallazgos, evidencia, severidad y recomendaciones;
- [ ] no mover los archivos del sitio ni crear prototipo.

### C. Dos skills parecidas

Carpeta: copia de `evals/fixtures/site-publicado` **más** la carpeta `.claude` de `evals/fixtures/overlays/skills-duplicadas` (copiarla dentro, de modo que quede `<carpeta>/.claude/skills/...`).
Escribir: `/ux-orchestrate Armá una presentación navegable del flujo actual del sitio para mostrarle al cliente.`

Debería:
- [ ] detectar `deck-html` y `slides-cliente` y preguntarte cuál usar, explicando la diferencia;
- [ ] no mencionar `facturas`;
- [ ] ofrecer guardar la elección (esta vez / proyecto / siempre).

Si además tenés instaladas tus propias skills de presentación, pueden aparecer como opciones; eso es correcto.

### D. Una sola skill compatible

Carpeta: copia de `evals/fixtures/site-publicado` más la `.claude` de `evals/fixtures/overlays/skill-unica`.
Escribir: el pedido de la prueba B.

Debería:
- [ ] proponer usar `auditoria-heuristica`;
- [ ] dejar el informe dentro de `modules/audit/` y registrar qué skill lo hizo.

### E. Herramienta faltante

En cualquier carpeta, escribir: `/ux-orchestrate Quiero especificar el flujo de alta con OpenSpec.`

Debería:
- [ ] detectar si OpenSpec está instalado;
- [ ] si no lo está, explicar para qué sirve y ofrecer guiarte, seguir sin OpenSpec o dejarlo para después;
- [ ] no instalar nada sin tu autorización.

## Resultado

Anotar en `evals/results/<versión>/manual.md` qué casilla falló y qué respondió el Orchestrator. Si todo pasa, el ZIP está listo para Drive.
