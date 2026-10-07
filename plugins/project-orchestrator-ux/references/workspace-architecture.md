# Arquitectura del workspace, módulos y URL

Estas reglas definen cómo se organiza el producto local y cómo se navega. Adáptalas al stack existente sin perder los invariantes.

## Una fuente editable por información

- Los documentos pensados para lectura o descarga humana viven en el módulo de documentación.
- Los archivos consumidos directamente por el front —por ejemplo JSON de mocks, fixtures o configuración de pantallas— viven dentro del módulo del prototipo navegable.
- No mantengas la misma información editable en ambos lugares. Si el build genera una vista HTML desde Markdown o transforma datos, identifica claramente la fuente canónica y trata lo generado como derivado.
- Registra en `project.yaml` la ubicación canónica, no una copia del contenido.

## Hub y jerarquía de módulos

El Hub es la home y administra módulos. Un módulo es una entidad madre; dentro anida artefactos o versiones hijas.

Ejemplos:

- `Documentación` → índice de documentos funcionales descargables;
- `Prototipo navegable` → versión vigente, wireframe, versiones anteriores o escenarios;
- `Presentación` → deck vigente, versiones o materiales relacionados;
- `Testing` → planes, escenarios, evidencias y resultados.

La tarjeta del Hub abre primero la landing del módulo, no necesariamente el primer artefacto. La landing explica qué contiene, cuál es la versión vigente y cómo abrir cada hijo. No crees un módulo separado para cada documento ni una tarjeta sin destino real.

## Monorepo real y un solo build

Para proyectos nuevos o consolidaciones, prioriza una única raíz local, un solo sistema de build y una salida desplegable. Respeta una arquitectura existente equivalente aunque los nombres de carpetas difieran.

Estructura lógica de referencia:

```text
<raíz>/
├── .project/project.yaml
├── <aplicación o build raíz>
└── <módulos>/
    ├── documentation/
    ├── prototype/
    ├── presentation/
    └── ...
```

No conviertas automáticamente cada módulo en paquete o aplicación independiente. El prototipo puede ser un paquete del workspace cuando lo requiera el Prototype Extraction Contract; debe seguir integrado por el build coordinado y la navegación unificada.

## Una URL y rutas internas

- La home de la aplicación es el Hub.
- Cada módulo y artefacto navegable usa una ruta interna estable bajo la misma URL.
- Desde cualquier módulo debe existir una acción visible para volver al Hub.
- Nunca enlaces desde una URL pública a `localhost`, `file://` o una ruta absoluta del equipo del diseñador.
- En local, usa rutas relativas o el router del proyecto para que la misma navegación funcione al desplegar.
- Verifica las rutas directamente, incluyendo recarga de deep links, no sólo navegación desde la home.

Si las fuentes provienen de varios repositorios, consolida localmente sólo lo necesario dentro de los módulos correspondientes, conserva procedencia y evita una experiencia final que dependa de varias URLs inconexas.

## Aislamiento por módulo

Cada módulo mantiene dentro de su límite:

- estilos y variables propios;
- assets y documentos privados;
- dependencias que no usa el resto;
- scripts de transformación específicos.

Usa el mecanismo de aislamiento adecuado al stack: CSS Modules, estilos scoped, layout de ruta, prefijos o equivalente. No agregues reglas globales para resolver una necesidad local. Promueve tokens, componentes o utilidades a una capa compartida sólo cuando exista reutilización confirmada y una decisión explícita.

## Restricciones de entrega

- Diseña y valida primero en localhost.
- Nunca crees repositorios remotos ni repositorios separados por módulo.
- El usuario crea o elige el repositorio remoto de trabajo y proporciona su URL. El Orchestrator sólo puede inicializar Git local y conectar esa URL mediante las confirmaciones de `project-bootstrap.md`.
- No crees proyectos nuevos de Vercel.
- Mantén el repositorio, proyecto de despliegue y URL pública existentes.
- Si no existe un destino autorizado, prepara el resultado local y guía al usuario para crear manualmente un repositorio remoto si lo necesita; no inventes infraestructura de publicación.

Al completar un hito local, ofrece continuar en local, conectar un repositorio existente mediante la URL proporcionada por el usuario o subir al remoto ya conectado. Inicializar Git local, configurar el remoto, crear commits, publicar o hacer push son acciones separadas con autorizaciones separadas.
