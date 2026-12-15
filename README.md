# Java Mastery

Dominar Java SE 21 desde los fundamentos y preparar la certificación Oracle 1Z0-830 mediante sesiones diarias de aproximadamente 10 minutos.

- [Visor del temario v1.0](https://jesusriddle.github.io/java-mastery/) (GitHub Pages, rama main).
- [Temario maestro v1.0](curriculum.json): Los 9 niveles y 61 módulos cuentan con 1,798 lecciones con nomenclatura jerárquica completa.
- [Objetivos del examen](exam-objectives.json): resumen y correspondencia con los módulos.
- [Guía de aprendizaje](AGENTS.md): reglas para desarrollar el índice y generar sesiones bajo demanda.

No se almacenan contenidos de sesiones ni exámenes pregenerados. El modelo es híbrido: estudiar en ChatGPT y conservar síntesis de referencia en lessons/ después de cada sesión realizada. Para estudiar, indica el identificador o nombre de la lección a ChatGPT y solicita la sesión correspondiente. El temario define los contenidos. El dominio se acredita mediante comprensión y retención demostradas durante el estudio.

## Estado del proyecto

La versión 1.0 del temario es la primera edición definitiva. La revisión editorial de las 1,798 lecciones y los 61 alcances de módulos está completada: se revisó cada nivel dos veces y se realizó una auditoría transversal de precisión técnica, claridad, coherencia y formato. Se consultó documentación oficial de Java SE 21 y se comprobaron casos límite en OpenJDK 21. No se ha iniciado el estudio; el registro de progreso está inicializado y vacío.

- [x] N01 · Fundamentos del lenguaje (318 lecciones; reescritura y segunda revisión completadas).
- [x] N02 · Programación orientada a objetos (291 lecciones; reescritura y segunda revisión completadas).
- [x] N03 · Características y API intermedias (239 lecciones; reescritura y segunda revisión completadas).
- [x] N04 · Estructuras de datos y colecciones (203 lecciones; reescritura y segunda revisión completadas).
- [x] N05 · Programación funcional (214 lecciones; reescritura y segunda revisión completadas).
- [x] N06 · Concurrencia y paralelismo (206 lecciones; reescritura y segunda revisión completadas).
- [x] N07 · Entrada y salida de datos (173 lecciones; reescritura y segunda revisión completadas).
- [x] N08 · Infraestructura y distribución (127 lecciones; reescritura y segunda revisión completadas).
- [x] N09 · Certificación profesional (27 lecciones; reescritura y segunda revisión completadas).

## Seguimiento del aprendizaje

El [registro de progreso](progress.json) contiene únicamente estados y metadatos de aprendizaje. El visor calcula el avance global y por jerarquía, considerando completadas las lecciones understood o mastered. Los enlaces de cada lección abren ChatGPT con una solicitud contextual; la consulta del contenido guardado aparece únicamente cuando existe su archivo de referencia. El clic no registra progreso. Consulta AGENTS.md para el esquema y las reglas de evaluación.

## Biblioteca de referencia

Las fichas se redactan después de estudiar, siguiendo la [guía editorial](lessons/EDITORIAL.md) y la [plantilla Markdown](lessons/_template.md). Cada ficha se almacena en `lessons/<ID>.md`. El visor `lesson.html?id=<ID>` la presenta con la estética Azul ártico, navegación por secciones, código, tablas y referencias. La plantilla no es una lección publicada. Guardar la ficha y el progreso en el mismo commit; no iniciar el estudio ni generar fichas anticipadamente.

## Versionado independiente

- Temario v1.0: la versión se declara en `curriculum.json`, en el campo `version`. Solo cambia al modificar contenidos, estructura, dependencias o su correspondencia con los objetivos.
- Visor v1.0: la versión se declara en `index.html`, en la constante `VIEWER_VERSION`. Cambia con los ajustes del HTML, CSS o JavaScript del visor, sin incrementar la versión del temario.

Actualizar la versión correspondiente y su referencia en este README. Usar versiones mayor.menor: incrementar la menor para cambios compatibles y la mayor para cambios incompatibles, reiniciando entonces la menor a cero. Los ajustes documentales sin cambios en los componentes no incrementan sus versiones. Mantener las versiones internas, sin mostrarlas en el visor. Durante el refinamiento de la primera edición conservar v1.0.

## Identificadores del temario

Los objetivos de evaluación se identifican como `E01` a `E24` y los conocimientos suplementarios como `C01` a `C03`. Son identificadores internos, no códigos oficiales de Oracle; se asignan de forma consecutiva dentro de cada categoría y se mantienen estables.

Jerarquía: nivel → módulo → tema → subtema → lección. Cada identificador incluye toda su ascendencia: `N01.M01.T01.S01.L01`. Los prefijos N, M, T, S y L corresponden a los cinco nombres en español; el punto separa segmentos y cada número tiene al menos dos dígitos. La numeración comienza en 01 dentro de cada padre, incluidos los módulos de cada nivel. Las clasificaciones E, S, F y P son independientes del ID.

La versión 1.0 establece esta nomenclatura antes de iniciar el estudio. El registro de progreso está inicializado sin sesiones. Los IDs son permanentes una vez asignados: reordenar o renombrar no los altera; los elementos nuevos reciben un segmento no utilizado dentro de su padre. Si un elemento cambia de padre, actualizar su ID y los de sus descendientes mediante una migración explícita y atómica de todas las referencias, incluido el progreso si existe. No reutilizar IDs retirados para conceptos distintos. El orden pedagógico es el de los arreglos JSON.

Se verificaron los 2,425 identificadores, las 3,062 dependencias y la correspondencia de los 27 objetivos y conocimientos registrados. Se conservaron el contenido, la jerarquía y el orden pedagógico, actualizando las referencias y la terminología.

## Alcance de la auditoría

Se contrastaron las lecciones de los niveles 1 a 8 con los 24 objetivos evaluados y los 3 conocimientos suplementarios registrados en [exam-objectives.json](exam-objectives.json). Las cinco convenciones de examen se trabajan en N09.M01, de N09.M01.T01.S01.L01 a N09.M01.T01.S01.L05. La revisión incluyó el orden de aprendizaje y las dependencias.

Se verificaron 2,425 identificadores únicos y 3,062 referencias de prerrequisitos válidas y anteriores a su uso, sin títulos de lecciones exactamente duplicados. Se reforzaron los contratos funcionales antes de Map y Optional, el uso de monitores antes de BLOCKED y de la fijación de hilos virtuales, ThreadLocal antes de sus costes, casos límite de sobrecarga de texto y opcionales primitivos; además se precisaron reglas de excepciones, codificación y rutas. La comprobación de estructura y correspondencias no equivale a verificar exhaustivamente cada afirmación de la especificación ni a garantizar la aprobación del examen.

La referencia es el resumen del temario aportado el 13 de diciembre de 2026. No se pudo cotejar la versión vigente en [Oracle MyLearn](https://mylearn.oracle.com/ou/exam/java-se-21-developer-professional-1z0-830/105037/139080/220555). Antes de una simulación completa, verifica allí el formato, la duración y las condiciones aplicables.

## Retomar el proyecto en un chat nuevo

### Ajustes visuales del visor (fase actual)

> Retomemos Java Mastery en https://github.com/JesusRiddle/java-mastery. Lee README.md, AGENTS.md e index.html en main. Aplica únicamente los ajustes visuales que te solicite. Conserva el temario, los objetivos, la nomenclatura, el orden pedagógico y la funcionalidad existente. Conserva v1.0 durante el refinamiento, integra en main y verifica el resultado. No inicies sesiones de estudio.

### Mantenimiento editorial (fase completada)

La revisión editorial de los nueve niveles y la auditoría transversal están completadas. Usa el siguiente prompt únicamente si deseas una auditoría editorial adicional o revisar descripciones específicas; no inicia sesiones de estudio.

> Retomemos Java Mastery en https://github.com/JesusRiddle/java-mastery. Lee README.md, AGENTS.md, curriculum.json, exam-objectives.json e index.html en main. La revisión editorial de N01–N09 está completada. Audita o mejora únicamente el alcance que te solicite, usando N01 como referencia de estilo. Mantén español natural, cercano y preciso, una o dos frases por lección y código en línea entre acentos graves, sin bloques ni saltos de línea. Contrasta los detalles técnicos con Java SE 21 sin preview y las fuentes oficiales pertinentes; conserva IDs, títulos, estructura, orden, tipos, objetivos y prerrequisitos. Haz una segunda lectura de las descripciones modificadas y valida el JSON, su formato y la ausencia de cambios ajenos al alcance. Informa antes de modificar metadatos o estructura. Actualiza README.md y la versión del componente afectado según los cambios reales, integra en main y verifica el resultado. No comiences sesiones de estudio sin mi autorización.

### Comenzar el estudio (siguiente fase, previa autorización del usuario)

Para comenzar el estudio, copia este prompt. Si ya hay sesiones registradas, se aplicará el calendario de repasos.

> Retomemos Java Mastery en https://github.com/JesusRiddle/java-mastery. Lee README.md, AGENTS.md, curriculum.json y exam-objectives.json en main. Consulta progress.json si existe. Aplica la guía de aprendizaje en español con Java SE 21 sin preview. Si es mi primera sesión, comienza con N01.M01.T01.S01.L01. Si ya tengo progreso, selecciona la sesión que corresponda según mis repasos pendientes y prerrequisitos. Dedica unos diez minutos a una sola sesión, espera mis respuestas antes de revelar las soluciones y registra únicamente el progreso realmente evaluado conforme a AGENTS.md.
