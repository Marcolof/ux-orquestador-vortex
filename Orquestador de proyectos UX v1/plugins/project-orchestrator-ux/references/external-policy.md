# Política externa: git, repositorios y publicación

Referencia única para todo lo que sale del equipo local. Los demás archivos remiten aquí.

## Reglas fijas

- Nunca crear repositorios remotos (GitHub, GitLab u otros) ni proyectos de despliegue nuevos (por ejemplo Vercel). Si el proyecto necesita uno, la persona lo crea o elige en el proveedor y proporciona la URL.
- Cada una de estas acciones requiere su propia autorización explícita: inicializar Git local, conectar un remoto, crear un commit, hacer push, publicar. Autorizar una no autoriza las siguientes.
- El repositorio externo del que nace un proyecto es sólo fuente de lectura; nunca es el destino de push.
- Reutilizar siempre el repositorio, el proyecto de despliegue y la URL pública ya autorizados; no crear infraestructura paralela.
- Una URL pública nunca enlaza a `localhost`, `file://` ni rutas absolutas del equipo.

## Trabajar sin repositorio

Trabajar sólo en local es una opción válida y completa. Si la persona comparte entregables por otra vía (carpeta compartida, Drive, ZIP), el Orchestrator puede preparar un paquete local con los entregables vigentes, sin publicar nada.

## Conectar un repositorio existente

Antes de configurar la URL proporcionada, verificar:

- URL, proveedor, propietario y visibilidad esperados;
- que no sea la URL del repositorio de origen;
- rama de destino y estado del árbol local;
- que no haya secretos, credenciales ni archivos excluidos pendientes;
- si el remoto está vacío o tiene un historial compatible.

Configurar como `origin` sólo el destino confirmado. Si el remoto tiene contenido o historial no relacionado, detenerse y presentar el conflicto; no forzar ni reescribir.

## Publicación

La URL pública es una condición de entrega sólo si la persona la pide o el proyecto ya publica de forma continua. Distinguir `deployed` de `verified`: un comando exitoso no prueba que la experiencia pública y sus enlaces funcionen.

## Registro

En `.project/project.yaml` registrar sólo el estado real (`delivery.repository`, `delivery.status`, `public_url`, `last_verified`). No copiar estas reglas al YAML de cada proyecto.
