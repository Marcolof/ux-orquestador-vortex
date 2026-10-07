# Instalación guiada de herramientas

Para personas sin experiencia en consola. El Orchestrator ejecuta los comandos con autorización; la persona sólo hace pasos de interfaz (activar un plugin o conector, autorizar una cuenta). Nunca pedir ni escribir contraseñas o tokens: las autorizaciones de cuenta las hace la persona.

## Antes de guiar

1. Confirmar que la herramienta hace falta para el trabajo actual. Si el trabajo puede avanzar sin ella, ofrecer seguir y dejar la instalación para después.
2. Buscar si la persona tiene una skill de instalación compatible (por ejemplo, para OpenSpec) con `capability-resolution.md`. Si hay una, ofrecerla; si hay varias, preguntar cuál.
3. Detectar el cliente (Claude Desktop o terminal) y el sistema operativo; las instrucciones cambian.

## Flujo

1. **Detectar** si ya está operativa. No reinstalar lo que funciona.
2. **Explicar** en dos líneas, sin jerga, para qué sirve en este proyecto.
3. **Ofrecer:** guiar ahora · seguir sin la herramienta (respaldo) · dejarlo para después.
4. **Guiar un paso por vez**, esperando confirmación en los pasos de interfaz.
5. **Verificar** que quedó operativa.
6. **Registrar** en `project.yaml` → `tools.<id>.status` (`ready`, `missing`, `deferred`, `failed`).

Si algo falla, explicar en una línea qué pasó y ofrecer reintentar o seguir con el respaldo. No mostrar salida cruda salvo que ayude.

## Herramientas

### Figma (servidor MCP)

- **Detectar:** hay herramientas de Figma visibles en la sesión (lectura de diseño, capturas; escritura si se necesita sincronizar).
- **Claude Desktop:** activar el plugin o conector de Figma desde la configuración de Plugins/Conectores y autorizar la cuenta de Figma cuando lo pida. Activar el modo Dev MCP en la app de Figma o autenticar desde una terminal no conecta Desktop.
- **Terminal (Claude Code CLI):** ejecutar `/mcp`, elegir el servidor de Figma y autenticar.
- **Verificar:** una llamada de lectura simple (identidad o metadatos de un archivo) responde.
- **Si queda sin escritura:** leer es suficiente para `figma-read`; para `figma-sync`, preparar el delta con `fallbacks/figma-sync.md`.

### OpenSpec

- **Detectar:** `openspec --version`.
- **Requisito:** Node.js ≥ 20.19 (ver abajo).
- **Instalar (con autorización):** `npm install -g @fission-ai/openspec`.
- **Inicializar en el proyecto (con autorización):** `openspec init`.
- **Verificar:** responde la versión y existe la carpeta `openspec/`.

### Node.js y npm

- **Detectar:** `node --version` y `npm --version`.
- **Guiar:** indicar la descarga del instalador oficial (nodejs.org, versión LTS) e instalarlo con la interfaz del sistema. La persona ejecuta el instalador.
- **Verificar:** versiones iguales o superiores a las requeridas, en una sesión nueva si el sistema lo requiere.

### Navegador para capturas y verificación

- **Detectar:** hay herramientas de navegador visibles en la sesión.
- **Guiar:** indicar cómo habilitar el navegador integrado o la extensión disponible en su cliente.
- **Verificar:** abrir una página local y obtener una captura.

## Otras herramientas

Para una herramienta no listada: buscar una skill de instalación compatible; si no hay, explicar el procedimiento oficial con un paso por vez y verificar. Si requiere permisos de administrador o cambios de sistema, explicarlo y dejar que la persona decida.
