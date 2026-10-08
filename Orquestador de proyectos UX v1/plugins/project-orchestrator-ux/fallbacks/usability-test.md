# Respaldo: test de usabilidad

Usar cuando no hay una skill compatible para `usability-test-planning`.

## Distinguir tres actividades

- revisión heurística por IA o diseñador;
- simulación de escenarios con datos ficticios;
- sesiones observadas con personas reales.

Sólo la tercera produce evidencia de usuarios. Las otras alimentan hipótesis o ajustes.

## Plan

1. Objetivo del test y decisión que informa.
2. Qué se testea y en qué entorno (producto real, build de prueba, prototipo, demo web). Declarar los límites: una demo web no prueba gestos, cámara, notificaciones ni permisos nativos.
3. Participantes: perfil, cantidad, reclutamiento, incentivos.
4. Formato: moderado o no, presencial o remoto, duración.
5. Tareas: para cada una, objetivo, precondiciones, enunciado para el participante (sin revelar la solución ni usar las palabras de la interfaz), recorrido esperado y criterio de éxito.
6. Métricas: éxito, tiempo, errores, ayuda requerida, percepción posterior.
7. Guion del moderador y consentimiento.

## Materiales separados

- **Participante:** instrucciones y punto de inicio. Si hay prototipo, su enlace abre directo en el primer paso, sin la navegación del Hub ni contenido del cliente.
- **Cliente o equipo:** plan, criterios, guion de observación y, luego, resultados.

## Resultados

Registrar cada problema observado con tarea, sesión, fecha y fuente. Mantener la relación hallazgo ↔ tarea ↔ sesión. No inventar resultados ni completar sesiones que no ocurrieron.

Guardar en `modules/testing/`.
