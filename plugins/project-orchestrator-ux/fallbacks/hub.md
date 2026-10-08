# Respaldo: Hub

Usar sólo con `delivery.mode: hub` y cuando no hay una skill compatible para construirlo.

1. Reutilizar el stack y las convenciones existentes.
2. Ubicar el Hub sin mover archivos del usuario (ver `references/workspace-architecture.md`, Ubicación del Hub).
3. Si el proyecto está vacío, crear la solución local más simple que pueda navegarse y publicarse sin dependencias innecesarias.
4. Crear la home con identidad del proyecto, qué revisar primero, decisión esperada, versión vigente y tarjetas sólo para módulos reales.
5. Una tarjeta abre la landing del módulo si tiene varios hijos, o el artefacto directo si tiene uno. Las tarjetas apuntan a páginas legibles en el navegador: para un `.md`, enlazar su vista derivada o la landing del módulo, no el archivo crudo.
6. Cada landing permite volver al Hub y enlaza directamente a sus hijos.
7. Usar rutas relativas; nunca enlazar a localhost o rutas locales.
8. Verificar teclado, contraste básico, responsive, recarga de deep links y ausencia de enlaces rotos.
9. Actualizar `project.yaml` con rutas, hijos y estado del Hub.

No generar tarjetas “próximamente”, un módulo por cada documento ni imponer un patrón HTML estático a repositorios con otra arquitectura. Si una skill externa generó su propio hub, integrar sus artefactos a éste y retirar el duplicado con aviso.
