# Inicio del proyecto y repositorio de origen

Usa esta referencia cuando todavía no existe `.project/project.yaml` y el material de partida es un repositorio externo, o cuando la carpeta abierta no corresponde al trabajo. El orden de las preguntas de arranque (tipo de trabajo → origen → Hub) está en `question-hierarchy.md`.

## Resolver el origen sin bloquear

Inspeccionar primero la carpeta abierta:

- con archivos relevantes → origen `local-folder`, no preguntar;
- vacía con un pedido claro → `from-scratch`, no preguntar;
- con documentos o capturas entregados → `source-files`;
- si la persona menciona un repositorio o la carpeta no corresponde al trabajo → preguntar.

Registrar la decisión en `project.yaml` y no repetirla.

## Proyecto nacido de un repositorio externo

El repositorio externo es una fuente de origen, no el repositorio de trabajo.

1. Solicitar la URL exacta y, cuando importe, rama, tag o commit.
2. Confirmar que el acceso será de lectura. No hacer push, PR ni cambios en el origen.
3. Obtener un snapshot local temporal y leerlo antes de decidir la estructura.
4. Clasificar el contenido:
   - `frontend-or-mobile`: código, pantallas, componentes, estilos, assets y lógica de interacción;
   - `documentation-only`: documentos sin un front relevante;
   - `mixed`: documentación y producto en el mismo repositorio;
   - `other`: requiere una decisión explícita antes de importar.
5. Crear una copia local independiente dentro de la raíz del proyecto. Excluir `.git` del origen, secretos, credenciales, variables privadas, caches, dependencias instaladas y artefactos de build.
6. Ubicar la copia según la clasificación (ver abajo) y registrar el mapeo entre rutas originales y locales.
7. Después de importar, el proyecto continúa sin consultar el repositorio externo. No configurar sincronización, pulls automáticos, submódulos ni dependencias remotas salvo pedido explícito.

## Distribución por módulos

### Frontend o aplicación mobile

El código y los recursos pasan a `modules/prototype/`. Conservar la estructura original cuando ayude a la fidelidad. Si el proyecto tiene Hub, integrar su entrada mediante un adaptador local. Si una app mobile no puede ejecutarse en el build web, conservar el código como hijo del módulo y crear una preview separada sin presentarla como la app nativa real.

### Sólo documentación

Los documentos pasan a `modules/documentation/`. No crear un módulo de prototipo vacío.

### Repositorio mixto

- documentación humana → `modules/documentation/`;
- front, componentes, assets, datos y lógica → `modules/prototype/`;
- configuración compartida imprescindible para el build → raíz o paquete compartido explícito.

No duplicar archivos. Definir una ubicación canónica y documentar las dependencias reales.

## Trazabilidad de la importación

Crear o actualizar:

- `SOURCE.md`: URL, referencia, fecha, alcance y licencia o restricciones conocidas;
- `IMPORT-MAP.md`: ruta original → módulo y ruta local;
- `CHANGES.md`: cambios realizados después del snapshot.

Registrar en `project.yaml` la clasificación, el snapshot y estos documentos.

## Repositorio de trabajo

Trabajar sólo en local es válido. Si la persona quiere un repositorio remoto, seguir `external-policy.md`: el Orchestrator nunca lo crea, y git local, conexión, commit y push requieren autorizaciones separadas.

## Actualizaciones posteriores del origen

La copia local no depende del repositorio externo. Si se pide incorporar una versión posterior, tratarlo como una nueva importación controlada: comparar referencias, mostrar el delta, proteger cambios locales y actualizar trazabilidad. No hacer pull automático.
