# Resolución de capacidades

El Orchestrator razona en cuatro niveles:

1. **Intent:** qué necesita el proyecto.
2. **Capability:** qué clase de trabajo lo resuelve (ver `capabilities.md`).
3. **Provider:** qué skill, herramienta o procedimiento de respaldo lo ejecuta.
4. **Artifact:** qué resultado queda incorporado al proyecto.

El plugin no incluye skills proveedoras ni supone que exista alguna. Cada persona tiene otras skills instaladas; se trabaja con las visibles en su sesión.

## Pasos

### 1. Preferencia guardada

Buscar, de lo más específico a lo más general:

1. proyecto: `.project/project.yaml` → `capabilities.<cap>.provider`;
2. persona: `${CLAUDE_PLUGIN_DATA}/preferences.yaml` → `providers.<cap>`, si el archivo existe.

Si la skill guardada ya no está visible en la sesión, avisar en una línea y seguir al paso 2.

### 2. Buscar candidatas

Revisar el listado de skills visibles en la sesión. Para cada una, comparar su descripción con la firma de la capacidad en `capabilities.md` y clasificarla:

- `compatible`: hace el trabajo y entrega lo esperado;
- `parcial`: hace parte del trabajo, o lo entrega en otro formato;
- `no compatible`: no coincide o tiene una señal de descarte.

No decidir por el nombre de la skill. Si la descripción no alcanza para distinguir, leer el contenido de la skill antes de elegir. Ignorar esta misma skill (`ux-orchestrate`).

Una skill con `disable-model-invocation: true` no aparece en el listado. Si la persona menciona una skill que no está visible, explicarlo y pedirle que la ejecute manualmente, indicando cómo retomar después.

### 3. Decidir

| Candidatas | Acción |
|---|---|
| ninguna | usar el respaldo de `capabilities.md` sin preguntar; avisar en una línea que no se encontró una skill para ese trabajo y que puede instalar una |
| una `compatible` | proponerla; confirmar sólo la primera vez |
| sólo `parcial` | ofrecer la parcial o el respaldo, explicando qué le falta |
| dos o más que parecen hacer lo mismo | **preguntar cuál usar**: una línea por skill con qué hace y en qué se diferencia, más el respaldo; recomendar una si hay un motivo concreto |

### 4. Guardar la elección

Preguntar el alcance sólo cuando hubo elección entre opciones:

- `one-off`: sólo esta vez, no se guarda;
- `project`: en `project.yaml` → `capabilities.<cap>`;
- `person`: en `${CLAUDE_PLUGIN_DATA}/preferences.yaml`, válido en todos sus proyectos.

Registrar proveedor, alcance y fecha. Si `${CLAUDE_PLUGIN_DATA}` no está disponible, guardar sólo en el proyecto.

Si se usó el respaldo sin elegir entre opciones, o la elección fue `one-off`, no escribir `capabilities.<cap>`: alcanza con `provider` en el contrato del artefacto. Las capacidades internas (por ejemplo `hub`) no se registran.

## Herramientas faltantes

Si la capacidad requiere una herramienta que no está operativa (Figma, OpenSpec, Node, navegador), seguir `tool-setup.md`. Si no puede instalarse, usar el respaldo sin presentarlo como equivalente.

## Contrato al delegar

Las skills de cada persona no fueron escritas para el Orchestrator, así que el contrato lo fija él al invocarlas. Compartir sólo el contexto necesario y definir:

- resultado esperado y ruta de destino dentro de `modules/<módulo>/`;
- decisiones confirmadas, supuestos y evidencia a usar;
- restricciones: no crear un Hub propio, no modificar `.project/project.yaml`, no mover archivos del usuario, respetar el aislamiento de estilos del módulo;
- criterio de validación.

Después de la ejecución:

1. verificar el resultado contra el criterio;
2. moverlo o integrarlo si quedó fuera del módulo, y retirar estructuras duplicadas (por ejemplo, un hub generado por la skill) con aviso;
3. registrar proveedor y procedencia en el contrato del artefacto en `project.yaml` y en el cierre al usuario, no en el cuerpo de entregables para el cliente (ver `artifact-model.md`);
4. si la skill chocó con una regla, avisar y adaptar el resultado u ofrecer el respaldo.

## Respaldos

Los procedimientos de `fallbacks/` son el mínimo responsable para cada capacidad, no un sustituto equivalente de una skill especializada. Al usarlos, decirlo en el cierre al usuario, no dentro del entregable.
