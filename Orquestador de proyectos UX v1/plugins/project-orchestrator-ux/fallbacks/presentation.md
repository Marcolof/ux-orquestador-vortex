# Respaldo: presentación

Usar cuando la presentación aporta valor y no hay una skill compatible.

1. Identificar audiencia, objetivo y decisión buscada.
2. Aplicar el estilo visual del cliente si está confirmado; si no, uno sobrio y neutral.
3. Construir una narrativa breve adecuada al escenario:
   - propuesta: problema, contexto, propuesta, flujo, decisiones, estado, próximos pasos;
   - auditoría o investigación: alcance, método, hallazgos principales, recomendaciones, próximos pasos;
   - flujo actual: recorrido paso a paso con sus fricciones.
4. Usar evidencia real y vigente: prototipo, producto o snapshot existente, capturas, informe de auditoría o síntesis. No hace falta un prototipo para presentar. No incluir pantallas o resultados inexistentes.
5. Mantener estilos, assets y dependencias dentro de `modules/presentation/`.
6. Si hay prototipo y Hub, usar deep links para abrir pantallas precisas.
7. Exportar a otro formato sólo si la persona lo necesita.
8. Validar legibilidad, navegación, enlaces, aislamiento y vigencia respecto de sus fuentes.

Registrar en `depends_on` las pantallas, deep links e informes que cita. Cuando cambien, marcarla `freshness: stale` y agregar un aviso visible en la propia presentación (ver `references/artifact-model.md`).
