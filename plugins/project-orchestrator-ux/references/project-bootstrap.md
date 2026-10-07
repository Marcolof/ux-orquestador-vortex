# Inicio del proyecto y repositorio de origen

Usa esta referencia cuando todavía no existe `.project/project.yaml`, el origen del proyecto está sin resolver o la carpeta abierta está vacía o no corresponde al trabajo.

## Pregunta inicial

Inspecciona primero la carpeta abierta. Si el origen no puede deducirse con seguridad, pregunta: **¿De dónde nace este proyecto?**

1. usar la carpeta local abierta;
2. partir de un repositorio externo;
3. partir de documentos o archivos entregados;
4. comenzar desde cero a partir de un prompt.

Esta decisión ocurre antes de diseñar el Hub o crear módulos. Pregunta una sola vez y regístrala en `project.yaml`.

## Proyecto nacido de un repositorio externo

El repositorio externo es una fuente de origen, no el repositorio de trabajo definitivo.

1. Solicita la URL exacta y, cuando importe, rama, tag o commit.
2. Confirma que el acceso será de lectura. No hagas push, PR ni cambios en el origen.
3. Obtén un snapshot local temporal o de staging y léelo antes de decidir la estructura final.
4. Clasifica el contenido:
   - `frontend-or-mobile`: código, pantallas, componentes, estilos, assets y lógica de interacción;
   - `documentation-only`: documentos sin un front relevante;
   - `mixed`: documentación y producto dentro del mismo repositorio;
   - `other`: requiere una decisión explícita antes de importar.
5. Crea una copia local independiente dentro de la nueva raíz del proyecto. Excluye `.git` del origen, secretos, credenciales, variables privadas, caches, dependencias instaladas y artefactos de build.
6. Reorganiza la copia según la clasificación y registra el mapeo entre rutas originales y locales.
7. Después de importar, el proyecto debe poder continuar sin consultar ni ejecutar el repositorio externo. No configures sincronización, pulls automáticos, submódulos ni dependencias remotas salvo pedido explícito.

## Distribución por módulos

### Frontend o aplicación mobile

El código y los recursos relevantes pasan al módulo `prototype`. Conserva la estructura original cuando ayude a fidelidad y extracción, pero integra su entrada navegable al Hub mediante un adaptador local. Si una aplicación mobile no puede ejecutarse dentro del build web del Hub, conserva el código fuente como hijo del módulo y crea una superficie de preview separada sin presentar esa preview como la aplicación nativa real.

### Sólo documentación

Los documentos pasan al módulo `documentation`. No crees un módulo de prototipo vacío.

### Repositorio mixto

Separa:

- documentación humana → módulo `documentation`;
- front, componentes, assets, datos y lógica de interacción → módulo `prototype`;
- configuración compartida imprescindible para el build → raíz o paquete compartido explícito.

No dupliques archivos para simplificar la separación. Define una ubicación canónica y documenta las dependencias reales.

## Trazabilidad de la importación

Crea o actualiza:

- `SOURCE.md`: URL, referencia, fecha, alcance y licencia o restricciones conocidas;
- `IMPORT-MAP.md`: ruta original → módulo y ruta local;
- `CHANGES.md`: cambios realizados después del snapshot.

Registra en `project.yaml` la clasificación, el snapshot, la copia local y estos documentos.

## Repositorio remoto del proyecto

Una vez creada y validada la copia local independiente, pregunta:

1. continuar trabajando sólo en local;
2. conectar un repositorio remoto existente mediante una URL proporcionada por el usuario.

El Orchestrator nunca crea el repositorio remoto. Si el usuario aún no tiene uno, indícale que cree un repositorio vacío en GitHub, GitLab u otro proveedor de su elección y que luego proporcione su URL exacta. No uses una skill, API o CLI para crear ese remoto.

Inicializar Git dentro de la copia local es distinto de crear un repositorio remoto y está permitido sólo después de explicar el cambio y obtener confirmación. Antes de conectar el remoto proporcionado, verifica:

- URL, proveedor, propietario y visibilidad esperados;
- que no sea la URL del repositorio externo de origen;
- rama de destino y estado del árbol local;
- que no haya secretos, credenciales ni archivos excluidos pendientes;
- si el remoto está vacío o si su historial es compatible.

Configura como `origin` únicamente el repositorio de destino confirmado por el usuario. La fuente externa debe quedar sólo en `SOURCE.md`, sin remoto Git; si existe una razón explícita para conservarla como remoto de lectura, usa un nombre inequívoco como `upstream-source` y no la habilites como destino de push.

La autorización para conectar el remoto no autoriza crear commits ni hacer push. Solicita confirmaciones separadas para inicializar Git local, configurar el remoto, crear el commit inicial y subir cambios. Si el remoto tiene contenido o un historial no relacionado, detente, presenta el conflicto y no fuerces ni reescribas nada.

No crees un proyecto nuevo de Vercel. Si más adelante se publica, reutiliza un proyecto y una URL autorizados por el usuario.

## Actualizaciones posteriores del origen

La copia local no depende del repositorio externo. Si el usuario solicita incorporar una versión posterior, trata la operación como una nueva importación controlada: compara referencias, muestra el delta, protege cambios locales y actualiza trazabilidad. No hagas pull automático.
