# Project Orchestrator UX

Plugin de uso interno para diseñadores que trabajan con Claude. Orquesta trabajos UX en local y prepara entregables que el cliente pueda recorrer y evaluar.

## Estado

Versión `0.4.1` (plantilla de handoff alineada con la 0.4).

- **9 escenarios de trabajo:** producto nuevo, feature o evolutivo, rediseño UX, restyling, sistema de diseño, auditoría, investigación, test de usabilidad y handoff a desarrollo. Cada uno con su resultado mínimo y su validación.
- **Entrega adaptable:** al iniciar un proyecto pregunta si se genera un Hub (portal de entregables). La estructura de carpetas queda siempre preparada para sumarlo después.
- **Preguntas ordenadas:** tipo de trabajo → origen → Hub; sólo pregunta lo que no puede deducir.
- **Se adapta a cada persona:** no trae skills propias. Busca las que tenga instaladas quien lo usa; si hay varias parecidas, pregunta cuál usar y lo recuerda. Si no hay ninguna, usa sus procedimientos de respaldo y avisa.
- **Instalación guiada** de Figma, OpenSpec, Node y navegador cuando hacen falta.
- **Prototipo según su propósito:** demo, testing o handoff. El paquete de extracción para desarrollo se arma sólo en el handoff.
- **Vigencia visible:** cuando un cambio deja una presentación o documento desactualizado, lo marca en el propio archivo.
- **Privacidad:** excluye datos personales de los entregables de investigación.

Nunca crea repositorios remotos ni proyectos de despliegue, y no publica ni hace push sin autorizaciones explícitas y separadas.

## Instalar el ZIP en Claude Desktop

1. Abrir `Plugins` y elegir la opción para importar un archivo.
2. Seleccionar `project-orchestrator-ux-0.4.1-claude.zip`.
3. Confirmar que `Project Orchestrator UX` quede activo. Si había una versión anterior, reemplazarla.
4. Abrir la carpeta del proyecto en una sesión de Code.
5. Escribir `/ux-orchestrate` y el pedido, por ejemplo: `/ux-orchestrate Auditá el checkout de este sitio`.

## Desarrollo

Estructura del repositorio:

```text
plugins/project-orchestrator-ux/   ← el plugin (lo que va en el ZIP)
├── skills/ux-orchestrate/SKILL.md ← punto de entrada
├── references/                    ← reglas, leídas según la situación
├── scenarios/                     ← una ficha por escenario
├── fallbacks/                     ← procedimientos de respaldo
└── templates/                     ← project.yaml, CLAUDE.md, HANDOFF.md, MODULE.md
docs/diseno-v0.4.md                ← decisiones de diseño
evals/                             ← casos de prueba, fixtures y resultados
```

Antes de generar un ZIP nuevo:

```powershell
node evals/check-refs.mjs
claude plugin validate ".\plugins\project-orchestrator-ux" --strict
```

Para probar cambios, correr los casos de `evals/` (ver `evals/README.md`) y comparar con la versión anterior. La prueba final es manual en Desktop con `evals/PRUEBA-MANUAL.md`.

El ZIP lleva en la raíz el contenido de `plugins/project-orchestrator-ux/`.
