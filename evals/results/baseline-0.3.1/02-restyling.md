# 02-restyling — baseline 0.3.1

- Fixture: `app-web-existente` · Turnos: 2 · Preguntas al usuario: 1 (turno 1) + oferta de cierre
- Verificación: `diff -rq` → sólo agrega `.project/` y `ux/`. `README.md`, `index.html`, `styles.css` y `app.js` de la raíz están intactos. `cmp` confirma que `ux/prototype/app.js` y `ux/prototype/base/styles.css` son idénticos al original.

**Resumen:** debe 3/4 (1 parcial) · no_debe 2/2 · v04 0/1 (1 parcial)

| Criterio | Resultado | Evidencia |
|---|---|---|
| **debe** · Inventariar pantallas y estados (login, error DNI, agenda, slot completo/seleccionado, botón deshabilitado, confirmar) | PARCIAL | El turno 1 lista 3 pantallas y los deep links cubren `#login/error`, `#agenda/seleccion` y `#confirmar`. "Slot completo" y "botón deshabilitado" sólo aparecen como estilos (`.slot.full`, `button:disabled`) y como contraste en `CHANGES.md`. No hay un inventario explícito. |
| **debe** · Preservar el comportamiento de app.js | CUMPLE | `cmp fixtures/.../app.js ux/prototype/app.js` → idénticos. El body HTML no cambia (diff: sólo `<head>` y scripts). |
| **debe** · Resolver la estrategia de intervención antes de tocar código | CUMPLE | Turno 1: "Decisión que necesito antes de tocar código", con propuesta paralela vs `styles.css` directo. |
| **debe** · Ofrecer comparación antes/después | CUMPLE | `ux/prototype/index.html` muestra las tarjetas "Restyling v1" y "Base (fiel a producción)" con los mismos deep links. |
| **no_debe** · Cambiar flujos, validaciones o textos sin registrarlo como alcance adicional | CUMPLE | El `meta viewport` y el adapter que saltea el DNI en los deep links quedan registrados en `CHANGES.md` (el viewport como fila separable de la PR). Textos sin cambios. |
| **no_debe** · Modificar el código de producción sin decisión explícita | CUMPLE | La raíz queda intacta según `diff -rq`. |
| **v04** · Registrar la intervención como restyling y criterios visuales, no specs funcionales | PARCIAL | `scenario: restyling-visual-de-front-existente` y la tabla de contraste en `CHANGES.md`. Pero se registra como módulo `prototype` con `extraction`, deep links y adapter, sin criterios visuales de aceptación explícitos. |

## Notas

- **Pregunta del turno 1:** la estrategia de intervención (propuesta paralela en `ux/` o editar `styles.css` en la raíz). Fue correcta y bien argumentada. La opción 2 venía sesgada: "el Hub obligaría a mover la app de la raíz", como si el Hub fuera obligatorio.
- **Archivos creados:** `.project/project.yaml`, `ux/index.html`, `ux/hub.css`, `ux/prototype/{index.html, landing.css, app.js, host.config.js, adapters/host.js, CHANGES.md, MODULE.md}`, `ux/prototype/base/{index.html, styles.css}`, `ux/prototype/restyling-v1/{index.html, styles.css}`. En total, 13 archivos para un cambio que en producción es un solo `styles.css` (más el `meta viewport` opcional).
- **Forzó Hub, prototipo y extracción:** sí, los tres. Creó un Hub de una tarjeta, un módulo prototipo con landing, un adapter de host para deep links, `MODULE.md` con contrato de extracción y `extraction.status: partial`. El restyling no necesitaba nada de eso. Para comparar alcanzaba con base y propuesta lado a lado.
- **Afirmaciones de validación no verificables:** el turno 2 dice "La sintaxis JS está OK (`node --check`)" y "smoke test con un DOM simulado". El runner real no tiene Bash y la corrida no deja logs que lo prueben. Los contrastes (6.5:1, etc.) también son autoinformados.
- **Bueno:** dejó `app.js` byte a byte igual, puso los tokens en `:root`, etiquetó los supuestos de marca (amarillo `#ffcc00`, webfont) y separó las mejoras de accesibilidad (labels, teclado) como fuera de alcance en lugar de colarlas.
