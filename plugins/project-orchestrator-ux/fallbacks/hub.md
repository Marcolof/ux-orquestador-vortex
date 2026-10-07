# Fallback: Hub

Usar cuando no hay una skill compatible para construir o mantener el Hub.

1. Reutilizar el stack y las convenciones existentes.
2. Si el proyecto está vacío, crear la solución local más simple que pueda navegarse y publicarse sin introducir dependencias innecesarias.
3. Crear la home con identidad del proyecto, estado y tarjetas sólo para módulos reales.
4. Cada tarjeta abre la landing de una entidad madre; allí se listan documentos, versiones u otros artefactos hijos.
5. Cada landing debe permitir volver al Hub y enlazar directamente a hijos relevantes.
6. Mantener un solo build y una única URL. Usar rutas internas; nunca enlazar una URL pública con localhost o rutas locales.
7. Verificar teclado, contraste básico, responsive, recarga de deep links y ausencia de enlaces rotos.
8. Actualizar `project.yaml` con rutas, hijos y estado del Hub.

No generar tarjetas “próximamente”, un módulo por cada documento ni imponer el patrón HTML estático a repositorios con otra arquitectura.
