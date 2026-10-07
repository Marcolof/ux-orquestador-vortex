# Respaldo: especificación y OpenSpec

## Cuándo especificar

Según `references/ux-scenarios.md` (sección Especificación): siempre que cambie comportamiento, navegación funcional, datos, permisos o validaciones. Un restyling usa criterios visuales y lista de preservación; una auditoría puede citar requisitos sin crear cambios.

## Si el proyecto ya usa OpenSpec

Verificar versión y convenciones locales antes de escribir. Especificar comportamiento, no decisiones visuales. Respetar el flujo de changes y archive del proyecto y validar con la herramienta real.

## Si OpenSpec no está disponible

1. Si el proyecto lo necesita, ofrecer instalarlo según `references/tool-setup.md`, buscando antes una skill de instalación compatible.
2. Si no se instala, escribir la especificación en Markdown en la fuente funcional del proyecto (`modules/documentation/` o la indicada en `CLAUDE.md`).
3. No llamar “OpenSpec” al Markdown ni simular comandos o estructura no verificados.

## Especificación en Markdown

Por requisito: identificador, enunciado verificable, escenarios de ejemplo (dado / cuando / entonces), recorrido o estado del prototipo que lo muestra, y estado (`confirmed` o `assumption`). Supuestos y preguntas abiertas en secciones separadas. Mantener una ruta de migración para llevar sólo lo confirmado a OpenSpec más adelante.
