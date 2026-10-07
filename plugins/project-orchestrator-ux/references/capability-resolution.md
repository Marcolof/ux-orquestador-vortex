# Resolución de capacidades

El Orchestrator razona en cuatro niveles:

1. **Intent:** qué necesita el proyecto.
2. **Capability:** qué clase de trabajo lo resuelve.
3. **Provider:** qué skill, herramienta o fallback lo ejecuta.
4. **Artifact:** qué resultado queda incorporado al proyecto.

## Capacidades iniciales

`project-discovery`, `project-bootstrap`, `repository-import`, `repository-connect`, `source-import`, `prototype`, `prototype-extraction`, `responsive-design`, `deep-linking`, `hub`, `navigation-flow`, `documentation`, `presentation`, `component-book`, `user-testing`, `handoff`, `openspec-setup`, `openspec-specification`, `figma-read`, `figma-sync` y `publish`.

El catálogo puede crecer. No atar una capability a un nombre fijo de skill.

## Buscar proveedores

Usar únicamente las skills y herramientas realmente visibles en la sesión. Comparar:

- cliente o design system objetivo;
- tipo de artefacto;
- stack y formatos compatibles;
- inputs requeridos y output esperado;
- acceso efectivo a la herramienta;
- política de invocación y efectos externos.

Prioridad:

1. específica del cliente y compatible;
2. especializada en el artefacto y compatible;
3. genérica compatible;
4. instalación o configuración especializada;
5. fallback del plugin;
6. ejecución manual o diferida.

Una skill con `disable-model-invocation: true` no está disponible para invocación automática y puede no aparecer en el contexto. Si el usuario la conoce, pedirle que la ejecute manualmente y dejar claro cómo retomar.

## Primera ausencia de proveedor

Consultar primero `.project/project.yaml`. Si no hay preferencia guardada y la capacidad es significativa, explicar que no se encontró una skill especializada y ofrecer:

- indicar una skill disponible;
- continuar con el fallback;
- diferir el módulo.

Persistir la elección y su alcance (`project`, `client` o `one-off`) para evitar preguntas repetidas.

## Instalación de herramientas

Si falta OpenSpec u otra herramienta, buscar una skill de instalación/configuración. Invocarla sólo si está disponible y la instalación está autorizada. Verificar el resultado antes de usar la herramienta. Si no puede instalarse, usar el fallback sin presentarlo como equivalente.

## Contrato del proveedor

Antes de invocar, compartir sólo el contexto necesario y definir:

- resultado y ubicación esperados;
- módulo madre, artefacto hijo y ruta esperada;
- decisiones confirmadas y supuestos;
- restricciones de cliente y stack;
- fuente canónica, procedencia y necesidad de copia local;
- límite de estilos y dependencias del módulo;
- criterio de validación;
- artefactos dependientes que deben actualizarse.

Después, verificar el output e integrarlo al Hub y al modelo del proyecto.

## Mapa de fallbacks

- `prototype` → `${CLAUDE_PLUGIN_ROOT}/fallbacks/prototype.md`
- `hub` → `${CLAUDE_PLUGIN_ROOT}/fallbacks/hub.md`
- `navigation-flow` → `${CLAUDE_PLUGIN_ROOT}/fallbacks/navigation-flow.md`
- `documentation` → `${CLAUDE_PLUGIN_ROOT}/fallbacks/documentation.md`
- `presentation` → `${CLAUDE_PLUGIN_ROOT}/fallbacks/presentation.md`
- `component-book` → `${CLAUDE_PLUGIN_ROOT}/fallbacks/component-book.md`
- `user-testing` → `${CLAUDE_PLUGIN_ROOT}/fallbacks/user-testing.md`
- `handoff` → `${CLAUDE_PLUGIN_ROOT}/fallbacks/handoff.md`
- `openspec-setup` o `openspec-specification` → `${CLAUDE_PLUGIN_ROOT}/fallbacks/openspec.md`
- `figma-sync` → `${CLAUDE_PLUGIN_ROOT}/fallbacks/figma-sync.md`

No hay fallback genérico de publicación: usar la infraestructura confirmada del proyecto y solicitar autorización antes de mutar sistemas externos.

Para `project-bootstrap`, `repository-import`, `repository-connect`, `source-import`, `prototype-extraction`, `responsive-design` y `deep-linking`, seguir además `project-bootstrap.md`, `source-strategy.md`, `prototype-extraction-contract.md` y `frontend-strategy.md` según corresponda. Estas reglas no se sustituyen por una skill externa: el proveedor debe respetar copia local, trazabilidad, aislamiento, URL única y la prohibición de crear repositorios remotos.
