# Escenario: rediseño UX

## Objetivo

Revisar estructura, pasos, navegación, información o interacción de un flujo existente y proponer una alternativa fundamentada y comparable con la base.

## Antes de actuar

- Diagnosticar el flujo actual: recorrido, estados, errores, fricciones observables. Marcar como hipótesis lo que no tiene evidencia.
- Preservar una copia fiel de la base para comparar; no modificar el original.
- Si hay evidencia previa (auditoría, investigación), usarla y citarla.

## Pregunta N2

Si se trabaja sobre código existente: ¿propuesta paralela (recomendado) o modificar el original?

## Capacidades típicas

`ux-audit` (diagnóstico, si no existe) · `navigation-flow` · `prototype` (propósito `demo`) · `presentation` (comparación base vs. propuesta).

## Resultado mínimo

- diagnóstico breve con fricciones y su evidencia;
- flujo o estructura propuestos con fundamento;
- alternativas cuando hay más de una solución razonable, con su costo (pasos, pantallas, riesgo);
- requisitos del cambio de comportamiento (ver Especificación en `references/ux-scenarios.md`);
- comparación base vs. propuesta.

## No hacer

- Limitarse a cambios visuales (eso es restyling).
- Presentar la propuesta como validada con usuarios.
- Montar el contrato completo de extracción para una propuesta exploratoria.

## Validación

La propuesta resuelve las fricciones diagnosticadas; los recorridos que se conservan siguen funcionando; la comparación es clara.

## Siguiente sugerido

`usability-test` para validar la propuesta, luego `handoff`.
