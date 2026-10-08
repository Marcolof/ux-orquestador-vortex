# Modelo del proyecto

`<raíz>/.project/project.yaml` conserva el estado mínimo para continuar sin redescubrir todo. Funciona como índice: dice qué escenario está activo, qué entregables existen y dónde. La documentación, las especificaciones y el detalle de diseño viven en sus artefactos.

Al crear el archivo, partir de `${CLAUDE_PLUGIN_ROOT}/templates/project.yaml` y eliminar las secciones que no apliquen (por ejemplo, `frontend` en una investigación).

## Reglas

- Rutas relativas a la raíz.
- Sin secretos, tokens ni credenciales; sin datos personales de participantes.
- No copiar documentos dentro del YAML; registrar ubicación, función y estado.
- No duplicar instrucciones de `CLAUDE.md`, documentación funcional, OpenSpec ni las reglas de `external-policy.md`.
- Valores desconocidos como `unknown` o `null`; no completarlos por intuición. Distinguir `pending` (falta decidir) de `not-applicable` (no aplica a este escenario).
- Actualizar `last_updated` sólo cuando cambie el estado registrado.
- Los pedidos del usuario van en `strategy.current_focus`, no en `knowledge.confirmed`.
- Una decisión tomada por defecto, o aceptada con “elegí la que recomendás”, se registra en `decisions` con `basis: recommended-default`; no como `confirmed` ni como “elegida por el usuario”.
- No borrar campos heredados de versiones anteriores; si dejan de aplicar, anotarlo.

## Núcleo mínimo

- identidad del proyecto y cliente;
- `ux`: escenario principal, secundarios, continuidad, superficie y decisión del cliente;
- origen inicial y, si aplica, clasificación y snapshot del repositorio externo;
- `delivery`: modalidad (`hub` o `direct`), entregable principal y estado de repositorio/publicación;
- arquitectura y ruta del Hub, si existe;
- módulos y artefactos con su contrato (ver `artifact-model.md`);
- proveedores elegidos por capacidad y su alcance;
- herramientas y su estado (`tools`);
- conocimiento: confirmado, supuestos, preguntas abiertas y reemplazados;
- próximas acciones y diferidos.

## Estados sugeridos

- artefacto: `absent`, `draft`, `review`, `approved`;
- vigencia: `current`, `stale`;
- evidencia: `none`, `assumption`, `observed`, `validated`;
- verificación: `untested`, `content-reviewed`, `local-verified`, `public-verified`, `failed`;
- `delivery.local_status`: `not-verified`, `content-reviewed`, `local-verified`;
- fidelidad del prototipo: `none`, `wireframe`, `medium`, `high`;
- propósito del prototipo: `not-applicable`, `demo`, `testing`, `handoff`;
- extracción: `not-applicable`, `unverified`, `partial`, `verified`, `blocked`;
- sistema de diseño: `none`, `emerging`, `partial`, `structured`, `mature`;
- Figma: `none`, `reference`, `partial`, `synchronized`, `stale`;
- herramienta: `ready`, `missing`, `deferred`, `failed`;
- origen del proyecto: `unresolved`, `local-folder`, `external-repository`, `source-files`, `from-scratch`;
- origen de documentación: `unresolved`, `external-repository`, `source-documents`, `prompt`;
- origen del front: `unresolved`, `external-repository`, `local-project`, `from-scratch`, `not-applicable`.

No tratar estos estados como fases obligatorias.

## Proyectos de versiones anteriores

Si `schema_version` es anterior a `0.4.0`:

- leerlo como `delivery.mode: hub` y conservar Hub, rutas y módulos;
- inferir `ux.primary` del pedido actual, sin reescribir la historia;
- `prototype.purpose`: `handoff` si `extraction.required: true` y ya hubo entrega a desarrollo; si no, `demo`. Conservar `extraction.required` tal como estaba y, si queda `purpose: demo`, poner `extraction.status: not-applicable` con `extraction.note: "se aplica al pasar a handoff"`;
- un artefacto con `status: stale` pasa a `freshness: stale` y conserva su último `status` de aprobación;
- agregar los campos nuevos sólo cuando se escriba el archivo por otro motivo, y actualizar `schema_version`;
- no reorganizar carpetas ni cambiar la modalidad automáticamente.
