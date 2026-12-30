# Versiones del Orquestador UX

Qué cambió en cada versión, de la más nueva a la más vieja. [Instalar la última versión](../installation/)

El primer número cambia cuando el orquestador es otro; el segundo, cuando suma algo o cambia su forma de trabajar; el tercero, cuando sólo corrige o ajusta.

## 6.6
30 de diciembre de 2026

- **Mejora:** muchos menos pedidos de permiso. Editar en Figma, Jira o Confluence, instalar y guardar cambios en una rama propia dependen sólo de los permisos que cada persona ya dio en Claude.
- **Mejora:** lo que ya autorizaste no se vuelve a preguntar en la misma conversación, si es lo mismo en el mismo lugar.
- **Mejora:** los archivos auxiliares que Claude creó en la conversación los borra sin preguntar. Los tuyos, nunca.
- **Corrección:** reconoce a Figma aunque el conector figure con otro nombre.

## 6.5.1
29 de diciembre de 2026

- **Corrección:** ya no entrega dos veces casi el mismo informe después de trabajar en Figma. Si algo cambia después del informe, cuenta sólo eso.
- **Mejora:** la revisión contra el sistema de diseño se pide al empezar a trabajar en Figma, no al final.
- **Corrección:** FigJam y las presentaciones de Figma ya no piden esa revisión.

## 6.5
28 de diciembre de 2026

- **Nuevo:** tutor de Figma para quien está aprendiendo. Enseña un paso por vez y no diseña por la persona, salvo que se lo pida. Se activa y se apaga cuando cada uno quiere.

## 6.4
28 de diciembre de 2026

- **Nuevo:** reglas y excepciones de cada cliente en un solo lugar, compartidas por el equipo.
- **Mejora:** menos confirmaciones. Lo que se puede deshacer lo resuelve y lo cuenta; los permisos de trabajo los pide juntos al empezar.
- **Mejora:** antes de borrar, publicar o crear algo de alto impacto pregunta siempre, aunque haya un permiso general.

## 6.3.1
28 de diciembre de 2026

- **Mejora:** la revisión de Figma avisa si se usan variables de otra librería.
- **Corrección:** distingue los colores con transparencia y no cuenta varias veces la misma capa.

## 6.3
24 de diciembre de 2026

- **Nuevo:** revisión de lo hecho en Figma: encuentra colores, textos y medidas que no salen del sistema de diseño.
- **Mejora:** cuando falta algo en el sistema de diseño, usa lo que existe y consulta una sola vez antes de sumar lo demás.
- **Mejora:** el reporte de diferencias señala lo que no tiene equivalente en el sistema de diseño.

## 6.2
23 de diciembre de 2026

- **Mejora:** menos pedidos de permiso en tareas de rutina.
- **Corrección:** pregunta antes de borrar también cuando el borrado va dentro de una serie de acciones.

## 6.1
23 de diciembre de 2026

- **Nuevo:** entregables en pausa. La persona decide cuándo se actualiza algo; mientras tanto, los cambios se anotan y no se vuelve a preguntar.

## 6.0
23 de diciembre de 2026

- **Nuevo:** orquestador hecho de cero, que reemplaza al anterior.
- **Nuevo:** trae sus propias especialidades: interfaz, prototipo, presentación, Hub, investigación, accesibilidad, diferencias entre diseño y producción, y documentación de cómo funciona cada sección.
- **Nuevo:** un revisor independiente mira cada entrega antes de mostrarla al cliente.
- **Nuevo:** controles automáticos que cuidan claves, datos personales y acciones delicadas.

## Orquestador anterior
Project Orchestrator UX, de agosto a octubre de 2026

| Versión | Fecha | Qué cambió |
|---|---|---|
| 0.5.0 | 2026-10-09 | Repositorios externos según el caso (copia local, rama propia en el repo real con autorización, o sólo lectura), con el espacio de trabajo y el Hub al lado del repo. Datos sensibles: sin secretos ni datos personales reales, servicios simulados y nunca producción. Catálogo de métodos UX con propuesta agrupada y evidencia declarada (hipótesis o plantilla). Tarjetas del Hub con ícono, título, descripción breve y estado. Probada con 6 casos nuevos. |
| 0.4.1 | 2026-10-08 | Plantilla y procedimiento de handoff alineados con la 0.4: Hub y extracción opcionales, aprobación, vigencia y evidencia por separado, confirmado vs supuesto, validaciones ejecutadas y pendientes. |
| 0.4.0 | 2026-10-07 | Evolutivo a partir de un reporte externo, revisado críticamente y validado con pruebas. |
| 0.3.1 | 2026-09-04 | Reglas de repositorios remotos: el Orquestador nunca los crea; la persona da la URL. Inicializar git, conectar, hacer commit y push requieren autorizaciones separadas. |
| 0.3.0 | 2026-09-04 | Inicio de proyectos desde repositorios externos completos, con clasificación del contenido y copia local independiente. Suma el Prototype Extraction Contract y la plantilla del módulo de prototipo. |
| 0.2.0 | 2026-09-04 | La skill pasa a llamarse `ux-orchestrate`. Enfoque local-first con Hub modular, un solo build y una única URL. Suma estrategia de fuentes (copias locales trazables), estrategia de front (responsive, deep links) y arquitectura del workspace. |
| 0.1.0 | 2026-08-25 | Primera versión. Skill `orchestrate`: ciclo incremental (inspeccionar, recomendar, resolver capacidades, validar), principios, modelos de proyecto, contexto, decisión y artefactos, 10 procedimientos de respaldo y plantillas. Los artefactos se reúnen en un Hub. |
