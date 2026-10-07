# Estrategia de fuentes y copias locales

Usa esta referencia cuando documentación, pantallas, componentes, estilos o tokens provienen de archivos, proyectos o repositorios ajenos al workspace actual.

Si el proyecto completo nace de un repositorio externo, aplica primero `project-bootstrap.md`. Esta referencia gobierna después la distribución y trazabilidad dentro de cada módulo.

## Decisión inicial de documentación

Si el proyecto aún no registra `documentation.source_mode` y la documentación forma parte del trabajo actual, inspecciona primero las fuentes visibles. Si la respuesta no es evidente, pide elegir:

1. **Repositorio externo de documentación**.
2. **Uno o varios documentos fuente**.
3. **Documentación desde cero a partir de un prompt**.

No vuelvas a preguntar si la elección ya está registrada y sigue vigente.

### 1. Repositorio externo

- Solicita o ayuda a identificar la URL exacta y la referencia relevante —rama, tag o commit—.
- Usa acceso de lectura. No modifiques el repositorio de origen.
- Crea una copia local de trabajo dentro del módulo de documentación; evita incluir un `.git` anidado salvo que la arquitectura existente lo requiera expresamente.
- Registra origen, referencia, fecha de importación y alcance copiado en `project.yaml` o en un `SOURCE.md` junto a la copia.
- Crea o actualiza `CHANGES.md` en el módulo de documentación. Registra cambios locales suficientes para que desarrollo pueda preparar una PR contra el origen.

### 2. Documentos fuente

- Conserva los originales o snapshots identificables dentro del módulo de documentación cuando el usuario autorice copiarlos.
- Define cuál es la fuente canónica y genera documentos derivados sin duplicar manualmente el contenido.
- Registra transformaciones, decisiones y pendientes; no inventes comportamiento ausente en las fuentes.

### 3. Desde un prompt

- Crea primero una estructura mínima de documentación.
- Separa explícitamente contenido confirmado, hipótesis y preguntas abiertas.
- No presentes la redacción generada como validada por cliente o desarrollo.

## Fuentes externas del front

Pantallas, componentes, primitives, tokens, estilos y otros recursos UX importados viven bajo el módulo del prototipo navegable. Trabaja sobre una copia local, nunca sobre el origen.

Para cada origen registra:

- tipo: repositorio externo, proyecto local, captura, Figma u otro;
- ubicación original y referencia o versión;
- alcance copiado;
- fidelidad esperada;
- cambios locales;
- elementos excluidos.

Cuando la fuente es un repositorio externo, usa acceso de lectura, crea la copia local dentro del prototipo y mantén un `CHANGES.md` orientado a facilitar una PR posterior. Cuando la fuente es otro proyecto local, conserva su ruta como procedencia y copia sólo lo necesario para no modificarlo por accidente.

## Consolidación de varios repositorios

Si documentación o front están repartidos entre varios repositorios:

1. inventaría orígenes y conflictos;
2. selecciona la fuente canónica de cada pieza;
3. importa copias locales en el módulo correspondiente;
4. normaliza rutas para el build único sin borrar la procedencia;
5. documenta los cambios por origen.

No mezcles silenciosamente versiones contradictorias ni crees repositorios separados para resolver la dispersión. Consolida dentro del repositorio de trabajo cuando ya exista o mantén la raíz local hasta que el usuario cree o elija uno y proporcione su URL.

## Registro de cambios para PR

El registro debe permitir a desarrollo reconstruir la intención del cambio. Por entrada incluye, cuando aplique:

- fecha y origen;
- archivo, pantalla o componente afectado;
- estado anterior y cambio propuesto;
- motivo o decisión UX;
- dependencia o riesgo;
- validación realizada;
- destino sugerido en el repositorio original.

No afirmes que una PR fue creada, integrada o aprobada si sólo se preparó este documento.
