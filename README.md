# Project Orchestrator UX

Marketplace local para distribuir el plugin `project-orchestrator-ux` entre diseñadores que trabajan con Claude Code.

El plugin orquesta proyectos UX de forma incremental y local-first: inspecciona el contexto, resuelve fuentes y capacidades, propone la siguiente acción de mayor valor y mantiene un Hub modular dentro de un solo build y una única URL.

## Estado

Versión `0.3.1`: agrega inicio desde repositorios externos completos, clasificación automática entre front y documentación, copia local independiente y Prototype Extraction Contract. El Orchestrator nunca crea repositorios remotos: el usuario proporciona la URL de destino y autoriza por separado la preparación local, la conexión y el push.

## Instalar el ZIP en Claude

1. Abrir `Plugins` y elegir la opción para importar un archivo.
2. Seleccionar `project-orchestrator-ux-0.3.1-claude.zip`.
3. Confirmar que `Project Orchestrator UX` quede activo.
4. Abrir o reabrir la carpeta del proyecto en una sesión de Code.
5. Escribir `/ux-orchestrate` en el chat.

## Probar durante el desarrollo

Desde la carpeta de este repositorio:

```powershell
claude --plugin-dir ".\plugins\project-orchestrator-ux"
```

Dentro de Claude Code, invocar manualmente:

```text
/ux-orchestrate <requerimiento, archivo o siguiente objetivo>
```

La pantalla de Claude Code puede mostrar la sugerencia con el namespace del plugin, pero al seleccionarla inserta `/ux-orchestrate`.

Para validar el manifiesto con la CLI oficial:

```powershell
claude plugin validate ".\plugins\project-orchestrator-ux" --strict
```

## Instalar desde el marketplace local

En Claude Code:

```text
/plugin marketplace add <ruta-a-esta-carpeta>
/plugin install project-orchestrator-ux@vortex-ux-tools
/reload-plugins
```

El marketplace se puede alojar más adelante en GitHub para que un compañero lo instale y reciba actualizaciones sin copiar carpetas manualmente.

## Alcance de seguridad

El plugin diseña y valida primero en local. No instala herramientas ni crea repositorios remotos o proyectos de Vercel; tampoco publica sitios, modifica remotos ni elige por sí solo intervenir código productivo. El usuario crea o elige el repositorio y proporciona su URL. Inicializar Git local, conectarlo, crear commits y hacer push exigen autorizaciones explícitas separadas.
