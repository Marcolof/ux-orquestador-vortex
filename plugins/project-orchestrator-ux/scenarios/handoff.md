# Escenario: handoff a desarrollo

## Objetivo

Entregar a desarrollo lo necesario para implementar la propuesta aprobada sin conocimiento tácito.

## Antes de actuar

- Confirmar qué está aprobado y por quién; distinguir aprobado, en revisión y supuesto.
- Leer `references/prototype-extraction-contract.md` completo: aquí aplica el contrato de extracción.

## Capacidades típicas

`prototype-extraction` · `handoff` · `openspec-specification` o `documentation`.

## Resultado mínimo

- prototipo con `purpose: handoff` validado contra el Prototype Extraction Contract, o marcado `partial`/`blocked` con cada acoplamiento pendiente;
- `MODULE.md` y `CHANGES.md` del prototipo;
- `HANDOFF.md` (desde `templates/HANDOFF.md`) con comportamiento confirmado separado de supuestos, componentes y estados, datos e integraciones, criterios de aceptación y pendientes;
- enlaces directos a pantallas y estados relevantes.

## Prototipo aprobado

Si el prototipo está `approved`, la opción recomendada es no modificarlo: documentar cada acoplamiento y marcar la extracción `partial`, o hacer las adecuaciones técnicas en una copia de trabajo. Modificar el aprobado sólo con pedido explícito.

## No hacer

- Declarar el prototipo extraíble sin ejecutar las verificaciones.
- Afirmar validaciones técnicas que no se ejecutaron.
- Hacer commit, push o crear repositorios (ver `references/external-policy.md`).

## Validación

Checklist de extracción completo o pendientes explícitos; desarrollo puede reproducir el arranque con `MODULE.md`.
