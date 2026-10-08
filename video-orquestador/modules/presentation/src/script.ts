// Locución y mensajes de pie. Fuente: modules/documentation/GUION.md (v0.4.0, 2:00).
// Los tiempos de MENSAJES están en segundos de la línea interna (180 s); ver TIME_SCALE en theme.ts.
export const LOCUCION: string[] = [
  "Un prompt es el pedido que le hacemos a la IA. Para trabajar sobre un proyecto, el modelo además necesita instrucciones e información.",
  "El orquestador aporta reglas y lee sólo las que necesita. El contexto suma documentos, capturas o código, y el estado registra avances y pendientes. El modelo usa las skills que cada persona tiene instaladas.",
  "Activamos el orquestador con el pedido. Antes de tocar pantallas, consulta reglas, estado y fuentes, reconoce lo que ya está aprobado y clasifica el trabajo: un evolutivo de un flujo existente. Separa lo confirmado, lo supuesto y lo pendiente.",
  "Después decide la siguiente acción. Pregunta sólo lo que cambia el resultado, una cosa por vez y con una opción recomendada. Lo que puede deducir, no lo pregunta: como pedimos el HUB, no pregunta por la entrega.",
  "Identifica la capacidad, por ejemplo actualizar el prototipo, y busca quién la hace: primero una preferencia guardada, después las skills instaladas. Si hay dos parecidas, pregunta cuál usar; si no hay ninguna, usa un respaldo y lo avisa.",
  "El resultado queda en el proyecto. Como el prototipo estaba aprobado, el cambio va en una versión nueva y la aprobada queda intacta. La documentación suma los requisitos, el estado se actualiza y la presentación anterior recibe un aviso de desactualizada.",
  "El HUB es un portal de entregables: se arma cuando reúne varios materiales o cuando lo pedimos. El cliente abre la propuesta nueva, la compara con la aprobada y vuelve al HUB. Un único informe se entregaría directo, y el paquete para desarrollo se arma recién en el handoff.",
  "Al cerrar, el modelo explica qué cambió, qué verificó, qué falta y el siguiente paso, como un test con usuarios. Un nuevo pedido reinicia el ciclo, y el estado del proyecto permite continuar sin depender del historial.",
];

// Mensaje principal de cada escena (pie de pantalla), en segundos de la línea interna.
export const MENSAJES: { a: number; b: number; text: string; big?: boolean }[] = [
  { a: 9, b: 14.6, text: "El pedido inicia el trabajo, pero no contiene todo el proyecto." },
  { a: 30, b: 34.6, text: "El orquestador guía cómo trabaja la IA." },
  { a: 55, b: 59.6, text: "Primero entiende qué trabajo es; después decide cómo hacerlo." },
  { a: 74, b: 79.6, text: "Pregunta sólo lo que cambia el resultado." },
  { a: 98, b: 104.6, text: "Usa lo que cada persona tiene instalado; ante la duda, pregunta." },
  { a: 122, b: 129.6, text: "Lo aprobado no se pisa: el cambio va en una versión nueva." },
  { a: 140, b: 148, text: "El HUB reúne entregables cuando suma; no es la interfaz del producto." },
  { a: 155, b: 159.6, text: "Primero se valida en local; publicar requiere autorización." },
  { a: 166, b: 172.6, text: "El estado se vuelve a consultar; no cambia la memoria del modelo." },
  { a: 173.5, b: 180, big: true, text: "El modelo trabaja con reglas, contexto y un estado de proyecto que puede actualizar." },
];
