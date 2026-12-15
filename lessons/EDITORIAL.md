# Plantilla editorial de fichas de referencia

Usar [la plantilla Markdown](_template.md) como punto de partida, nunca como una lección publicada. La ficha vive en `lessons/<ID>.md`; el nombre del archivo es el identificador permanente de la lección. El título debe coincidir con el temario. El visor obtiene la jerarquía y el estado del currículo y del registro de progreso, sin duplicar esos datos en la ficha.

## Criterios de redacción

- Escribir después de una sesión efectivamente realizada, incluyendo dudas técnicas aclaradas y ejemplos originales, sin transcribir la conversación ni revelar respuestas personales.
- Redactar en español natural, con código e identificadores originales. Priorizar precisión y utilidad de consulta; evitar repetir la descripción o extenderse más allá del alcance. No fijar una longitud artificial.
- Organizar cada ficha por ideas, en una secuencia pedagógica: presentar el concepto y su propósito, explicar cómo funciona e integrar reglas, ejemplos, límites, errores frecuentes y conexiones con el examen donde resulten naturales. Usar títulos específicos del contenido, no categorías genéricas obligatorias. Preferir uno a tres apartados de contenido en lecciones breves; ampliar solo si el concepto lo exige. Mantener las referencias oficiales al final.
- Explicar cada idea una sola vez. Evitar resúmenes, listas de recordatorios o apartados de errores que repitan lo ya explicado. Usar negritas, listas, tablas, código y diagramas cuando faciliten la comprensión; incluir todos los matices relevantes sin imponer una longitud ni una estructura rígida. No sacrificar precisión por brevedad.
- Distinguir reglas del lenguaje, comportamiento de implementación y recomendaciones. Indicar si un ejemplo compila, falla o produce una salida determinada; no afirmar haber ejecutado código sin comprobarlo.
- Usar Markdown acotado: un título H1, secciones H2, subsecciones H3, párrafos, listas con guion o número, negritas, cursivas, código en línea, bloques cercados de código, citas, tablas simples y enlaces HTTPS. No usar HTML, imágenes, scripts, comentarios en fichas publicadas ni enlaces relativos. Evitar anidar listas y formato complejo.
- Conservar los diagramas didácticos útiles de la sesión como bloques cercados `diagram`, que el visor convierte en tarjetas y conectores adaptables, sin dependencias externas. Cada línea comienza con `primary`, `row`, `step` o `arrow`, seguida de ` | `. Las tarjetas usan `símbolo ~ título ~ descripción` (símbolo y descripción opcionales); `row` admite varias tarjetas separadas por ` | `. `arrow | -` muestra una flecha sin etiqueta. No usar estos separadores dentro de los textos de las tarjetas.
- Referencias: enlazar documentación oficial concreta (JLS, JVMS, API, herramientas JDK o Dev.java). No usar preguntas protegidas ni prometer cobertura del examen.
- Al repasar, actualizar el mismo archivo, corregir imprecisiones y consolidar aportaciones; no duplicar secciones.
- Leer el registro vigente antes de escribir. Guardar la ficha y su indicador `content: true` en progress.json en un único commit, preservando registros ajenos y el estado realmente evaluado. No marcar dominio por crear una ficha. El repositorio es público.
- Antes de publicar, comprobar el ID, título, alcance, fuentes, estructura Markdown y coherencia de los ejemplos. No publicar marcadores de plantilla ni fichas anticipadas.
