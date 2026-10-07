# Modelo del proyecto

`<raíz>/.project/project.yaml` conserva el estado mínimo necesario para continuar sin redescubrir todo. La documentación narrativa, las especificaciones y el detalle de diseño viven en sus artefactos correspondientes.

Al crear el archivo, parte de `${CLAUDE_PLUGIN_ROOT}/templates/project.yaml` y elimina secciones irrelevantes si simplifica el proyecto.

## Reglas

- Usar rutas relativas a la raíz cuando sea posible.
- No guardar secretos, tokens ni credenciales.
- No copiar documentos enteros dentro del YAML; registrar ubicación, función y estado.
- No duplicar instrucciones de `CLAUDE.md`, documentación funcional u OpenSpec.
- Conservar valores desconocidos como `unknown` o `null`; no completarlos por intuición.
- Actualizar `last_updated` sólo cuando cambie el estado registrado.

## Núcleo mínimo

- identidad y escenario del proyecto;
- origen inicial: carpeta local, repositorio externo, archivos o prompt;
- clasificación y snapshot del repositorio externo cuando corresponda;
- estrategia de intervención y foco actual;
- arquitectura local, build único, ruta del Hub y límites de módulos;
- estado resumido de contexto, prototipo, documentación y entrega;
- origen elegido para documentación y front;
- procedencia, copia local y registro de cambios de fuentes externas;
- proveedores elegidos para capacidades ya resueltas;
- módulos, artefactos hijos, rutas profundas y vigencia;
- estado de Figma y del sistema de diseño si son relevantes;
- próximas acciones, diferidos y preguntas abiertas.

## Estados sugeridos

- artefacto: `absent`, `draft`, `review`, `approved`, `stale`;
- fidelidad: `none`, `wireframe`, `medium`, `high`;
- sistema de diseño: `none`, `emerging`, `partial`, `structured`, `mature`;
- Figma: `none`, `reference`, `partial`, `synchronized`, `stale`;
- publicación: `not-configured`, `local-only`, `pending`, `deployed`, `failed`.
- origen de documentación: `unresolved`, `external-repository`, `source-documents`, `prompt`;
- origen del front: `unresolved`, `external-repository`, `local-project`, `from-scratch`;
- origen del proyecto: `unresolved`, `local-folder`, `external-repository`, `source-files`, `prompt`;
- clasificación del repositorio externo: `frontend-or-mobile`, `documentation-only`, `mixed`, `other`;
- extracción del prototipo: `unverified`, `partial`, `verified`, `blocked`;
- verificación de ruta: `untested`, `local-verified`, `public-verified`, `failed`.

No trates estos estados como fases obligatorias.

## Restricciones persistentes

Registra y conserva:

- `remote_repository_creation: user-only`;
- `local_git_init: pending-confirmation`;
- `remote_connection: user-provided-url-only`;
- `push_policy: explicit`;
- `create_vercel_project: false`;
- `local_first: true`;
- el repositorio, proyecto de despliegue y URL existentes cuando se conozcan.

El Orchestrator nunca crea el repositorio remoto. El usuario lo crea o elige y proporciona la URL. Inicializar Git local, configurar esa URL como remoto, crear commits, hacer push y publicar son decisiones separadas; registra su estado sin inferir autorización entre ellas. El repositorio externo de origen nunca se convierte en destino.
