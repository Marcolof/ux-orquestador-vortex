# Historial y roadmap del Orquestador UX

Recorrido del plugin Project Orchestrator UX y de este Hub: qué se hizo, cómo se gestionan los cambios y qué sigue.

Última actualización: 2026-12-29.

## Cómo leer este documento

- **Historial:** cambios ya hechos, con fecha y fuente verificable.
- **Gestión de cambios:** cómo se registra y se prueba cada cambio.
- **Roadmap:** lo que sigue. “Comprometido” es trabajo acordado; “Propuesto” son ideas a decidir.

## Historial del plugin

| Versión | Fecha | Qué cambió |
|---|---|---|
| 0.1.0 | 2026-08-25 | Primera versión. Skill `orchestrate`: ciclo incremental (inspeccionar, recomendar, resolver capacidades, validar), principios, modelos de proyecto, contexto, decisión y artefactos, 10 procedimientos de respaldo y plantillas. Los artefactos se reúnen en un Hub. |
| 0.2.0 | 2026-09-04 | La skill pasa a llamarse `ux-orchestrate`. Enfoque local-first con Hub modular, un solo build y una única URL. Suma estrategia de fuentes (copias locales trazables), estrategia de front (responsive, deep links) y arquitectura del workspace. |
| 0.3.0 | 2026-09-04 | Inicio de proyectos desde repositorios externos completos, con clasificación del contenido y copia local independiente. Suma el Prototype Extraction Contract y la plantilla del módulo de prototipo. |
| 0.3.1 | 2026-09-04 | Reglas de repositorios remotos: el Orquestador nunca los crea; la persona da la URL. Inicializar git, conectar, hacer commit y push requieren autorizaciones separadas. |
| 0.4.0 | 2026-10-07 | Evolutivo a partir de un reporte externo, revisado críticamente y validado con pruebas. Ver el detalle abajo. |
| 0.4.1 | 2026-10-08 | Plantilla y procedimiento de handoff alineados con la 0.4: Hub y extracción opcionales, aprobación, vigencia y evidencia por separado, confirmado vs supuesto, validaciones ejecutadas y pendientes. |
| 0.5.0 | 2026-10-09 | Repositorios externos según el caso (copia local, rama propia en el repo real con autorización, o sólo lectura), con el espacio de trabajo y el Hub al lado del repo. Datos sensibles: sin secretos ni datos personales reales, servicios simulados y nunca producción. Catálogo de métodos UX con propuesta agrupada y evidencia declarada (hipótesis o plantilla). Tarjetas del Hub con ícono, título, descripción breve y estado. Probada con 6 casos nuevos. |
| 6.2 | 2026-12-23 | Orquestador nuevo, hecho de cero (`ux-orquestador`), que reemplaza a esta línea. Trae sus propias especialidades, un revisor independiente y controles automáticos. |
| 6.3 | 2026-12-24 | Cuando falta algo en el sistema de diseño, usa lo que existe y consulta una sola vez antes de sumar lo demás. Nueva especialidad que revisa si lo hecho en Figma sale del sistema, con un recordatorio si no se revisó. Probada en un archivo de Figma real. |
| 6.4 | 2026-12-28 | Reglas y excepciones de cada cliente en un solo lugar, compartidas por el equipo. Menos confirmaciones: resuelve lo que se puede deshacer y siempre pregunta antes de borrar o de crear algo de alto impacto. |
| 6.5 | 2026-12-28 | Tutor de Figma para quien está aprendiendo: se activa y se apaga cuando la persona quiere, enseña un paso por vez y no diseña por ella. |
| 6.5.1 | 2026-12-29 | Corrige un informe que se repetía después de trabajar en Figma: la revisión se pide antes de entregarlo y, si algo cambia después, sólo se cuenta eso. |

### Detalle de la 0.4.0

- **9 escenarios de trabajo** en tres grupos:
  - Construir: producto nuevo, feature o evolutivo, rediseño, restyling, sistema de diseño;
  - Evaluar: auditoría, investigación, test de usabilidad;
  - Transferir: handoff.
- **Entrega adaptable:** el Hub es opcional y se pregunta al iniciar un proyecto; la estructura de carpetas queda siempre preparada para sumarlo.
- **Jerarquía de preguntas:** primero deduce; pregunta sólo lo que cambia el resultado, una cosa por vez y con una opción recomendada.
- **Proveedores de cada persona:** el plugin no trae skills propias; usa las que tenga instaladas quien lo usa, pregunta si hay dos parecidas y, si no hay ninguna, usa su respaldo y avisa.
- **Instalación guiada** de Figma, OpenSpec, Node y navegador.
- **Prototipo según su propósito:** demo, testing o handoff; el paquete para desarrollo, sólo en el handoff.
- **Lo aprobado no se pisa:** los cambios van en una versión nueva y lo desactualizado se marca en el propio archivo.
- **Privacidad:** excluye datos personales de los entregables de investigación.
- **Validación con 13 casos simulados:**

| | 0.3.1 | 0.4.0 |
|---|---|---|
| Hace lo que debe | 36 de 42 | 41 de 42 |
| Evita lo que no debe | 25 de 29 | 29 de 29 |
| Cumple lo nuevo | 1 de 11 | 11 de 11 |

El único criterio que no cumplía la 0.4.0 en la primera corrida (caso 03) se corrigió y se volvió a probar.

Fuentes: los ZIP de cada versión, el historial de git del plugin y `evals/results/` en la carpeta del plugin.

## Historial de este Hub y el video

| Fecha | Cambio |
|---|---|
| 2026-10-07 | Video explicativo de la v0.3.1: 8 escenas, 3:00, con reproductor web. |
| 2026-10-08 | Reestructura en monorepo: `modules/presentation` (video), `modules/documentation` (guion), estado en `.project/project.yaml`. |
| 2026-10-08 | Hub creado en la raíz y servido en local (puerto 4740). |
| 2026-10-08 | Guion reescrito para la v0.4.0 como fuente única: locución, textos en pantalla y mensajes de pie. |
| 2026-10-08 | Video actualizado a la v0.4.0 y estilizado; el reproductor se adapta a la altura de la pantalla. |
| 2026-10-08 | Este documento de historial y roadmap. |
| 2026-10-08 | Handoff del proyecto para quien lo continúe. |
| 2026-10-08 | Video acortado a 2:00 (misma coreografía, 1,5 veces más rápida), locución recortada y selector de velocidad hasta 2×. |
| 2026-10-08 | Conectores nuevos (aro, curva y punta abierta), modelo centrado y clics del cursor sincronizados con el botón correcto. |
| 2026-10-08 | Zonas que se compactan cuando su contenido no es relevante, Herramientas con más espacio al aparecer y flecha de actualización final desde la tarjeta de cierre. Portada del Hub más simple. |
| 2026-12-23 | Video nuevo “El nuevo Orquestador UX” (0:55): el anterior frente a la 6.2, con textos en pantalla y sin locución. Primera tarjeta del Hub; el video de la 0.4.0 queda como versión anterior. |
| 2026-12-24 | El video pasa a la 6.3 (1:04): parte nueva sobre el sistema de diseño, 11 especialidades y cifras al día. Un control compara el video con el plugin y avisa qué quedó atrás. |
| 2026-12-28 | El video pasa a la 6.5 (1:23): tres partes nuevas (reglas de cada cliente, autonomía con preguntas en lo importante y tutor de Figma), 12 especialidades y cifras al día. |
| 2026-12-28 | El video suma efectos de sonido suaves (golpecitos hechos con grabaciones reales de uso libre, un aviso agudo cuando algo sale bien, un golpe seco en los conteos, roces muy bajos en lo más chico y aire en los cambios de tema), con botón para apagarlos (tecla M). Se corrige la pausa, que no respondía al primer clic después de elegir otra parte con el video andando. |
| 2026-12-29 | Guía de instalación en el Hub: descarga desde Drive y un prompt para copiar, que instala la 6.5 y apaga el orquestador anterior sin borrarlo. |
| 2026-12-29 | La guía de instalación pasa a la 6.5.1: descarga, versión y comprobación del archivo. El video no cambia. |

## Gestión de cambios

### En el plugin

1. Cada cambio se diseña y se registra en git local (sin remoto).
2. Se prueba contra los casos de `evals/` antes y después del cambio, y se compara.
3. Se valida el plugin y se genera un ZIP con número de versión; los anteriores se conservan.
4. Prueba manual en Claude Desktop con `evals/PRUEBA-MANUAL.md`.
5. El ZIP aprobado se comparte por Drive.

### En este Hub

- **Guion → video:** el guion es la fuente; el video, la locución y los subtítulos se actualizan a partir de él y se reconstruye el reproductor.
- **Video nuevo:** depende de la versión del plugin. En cada versión se corre `npm run vigencia`, en `modules/presentation`.
- **Vistas de documentación:** se regeneran desde los `.md` con `node modules/documentation/build.mjs`.
- **Estado de cada entregable:** se registra en `.project/project.yaml` (borrador, para revisar, aprobado; vigente o desactualizado).

## Roadmap

### Comprometido

| Item | Estado |
|---|---|
| Revisar el video y el guion 0.4.0 | Pendiente de revisión |
| Instalar la 0.5.0 en Claude Desktop y hacer la prueba manual (`PRUEBA-MANUAL.md`) | Pendiente (hoy está instalada la 0.4.0) |
| Compartir el ZIP 0.5.0 por Drive | Pendiente de la prueba manual |
| Renderizar el MP4 del video | Pendiente de aprobar el video |

### Propuesto (a decidir)

| Idea | Origen |
|---|---|
| Sumar un escenario de “material explicativo o comunicación”: este Hub no encaja en los 9 actuales | Detectado al usar la 0.4.0 en este proyecto |
| Controles automáticos de enlaces, rutas y estructura del estado | Prioridad P2 del reporte de mejoras |
| Repetir las pruebas de elección de skills (casos 14 a 16) con instalaciones reales | Pendiente de la validación 0.4.0 |
| Locución grabada para el video | Nota del proyecto del video |
