# Fallback: documentación

Mantener Markdown como fuente editable salvo que el proyecto ya defina otro formato.

Antes de crear contenido, resolver `documentation.source_mode`:

1. repositorio externo;
2. uno o varios documentos fuente;
3. prompt desde cero.

Si se usa un repositorio externo, trabajar sobre una copia local dentro del módulo de documentación, registrar origen y versión, y mantener `CHANGES.md` para facilitar una PR posterior. No modificar el origen.

Separar como mínimo:

- contexto y objetivo;
- alcance actual;
- comportamiento confirmado;
- decisiones UX y su fundamento;
- supuestos;
- preguntas abiertas;
- cambios o versiones relevantes.

Este módulo contiene documentación para lectura o descarga humana. JSON, fixtures u otros archivos consumidos por el front pertenecen al prototipo. No duplicar OpenSpec ni presentar hipótesis como requisitos. Si el Hub requiere HTML, generar una vista navegable derivada de la fuente canónica y conservar trazabilidad hacia ella; con entrega directa, no hace falta. Si se genera una vista derivada, dejar el generador dentro del proyecto (o declarar que la vista no puede regenerarse) y anotar en la vista cuál es su fuente.

Con Hub, mantener una sola landing del módulo con índice de los documentos hijos. Actualizar índice, enlaces, procedencia y estado en `project.yaml` al agregar o retirar documentos. Cuando un documento queda desactualizado, agregar el aviso en el propio documento.
