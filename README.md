# Java Mastery

Dominar Java SE 21 desde los fundamentos y preparar la certificación Oracle 1Z0-830 mediante sesiones diarias de aproximadamente 10 minutos.

- [Visor del temario](https://jesusriddle.github.io/java-mastery/) (requiere activar GitHub Pages en Settings → Pages, rama main, carpeta /root).
- [Temario maestro v3.35](curriculum.json): Los 9 niveles y 61 módulos cuentan con 1,798 microtemas tras la auditoría transversal posterior a la renumeración del 14 de diciembre de 2026.
- [Objetivos del examen](exam-objectives.json): resumen y correspondencia con los módulos.
- [Guía de aprendizaje](AGENTS.md): reglas para desarrollar el índice y generar sesiones bajo demanda.

No se almacenan lecciones ni exámenes pregenerados. Para estudiar, indica el identificador o nombre del microtema a ChatGPT y solicita la sesión correspondiente. El temario define los contenidos. El dominio se acredita mediante comprensión y retención demostradas durante el estudio.

## Revisión editorial de las descripciones

En v3.25 se reescribieron las 318 descripciones de microtemas y los 12 alcances de módulos del nivel 1. En v3.26 se realizó una segunda revisión integral del mismo nivel, recuperando matices técnicos y mejorando la claridad y el formato. En v3.27 se reescribieron y revisaron por segunda vez los 291 microtemas y los 16 alcances de módulos del nivel 2. En v3.28 se reescribieron y revisaron por segunda vez los 239 microtemas y los 7 alcances de módulos del nivel 3. En v3.29 se reescribieron y revisaron por segunda vez los 203 microtemas y los 7 alcances de módulos del nivel 4. En v3.30 se reescribieron y revisaron por segunda vez los 214 microtemas y los 5 alcances de módulos del nivel 5. En v3.31 se reescribieron y revisaron por segunda vez los 206 microtemas y los 6 alcances de módulos del nivel 6. En v3.32 se reescribieron y revisaron por segunda vez los 173 microtemas y los 3 alcances de módulos del nivel 7. En v3.33 se reescribieron y revisaron por segunda vez los 127 microtemas y los 4 alcances de módulos del nivel 8. En v3.34 se reescribieron y revisaron por segunda vez los 27 microtemas y el alcance del módulo del nivel 9, completando la revisión editorial de los 1,798 microtemas y los 61 alcances de módulos. El visor admite código en línea delimitado por acentos graves. La revisión editorial se realizó por nivel, con una segunda lectura integral antes de avanzar, sin modificar la estructura ni los identificadores del índice aprobado. La fase editorial está completada; esto no implica que se haya iniciado el estudio ni que el usuario haya acreditado dominio.

En v3.35 se realizó la auditoría editorial transversal de las 1,798 descripciones de microtemas y los 61 alcances de módulos. Se ajustaron 25 descripciones en los nueve niveles para mejorar precisión técnica, claridad, terminología y formato, con consultas puntuales a la documentación de Java SE 21 y pruebas de casos límite en OpenJDK 21. Se conservaron íntegramente títulos, identificadores, orden, estructura, tipos, objetivos y prerrequisitos. Se verificaron nuevamente los 2,425 identificadores únicos, las 3,062 referencias de prerrequisitos anteriores a su uso, la correspondencia con los 27 objetivos y conocimientos registrados, la ausencia de títulos o descripciones exactamente duplicados y el formato de código en línea. Esta revisión no equivale a un cotejo exhaustivo de cada afirmación con la especificación ni a una verificación independiente del temario oficial vigente.

**Estado editorial: completado (9 de 9 niveles; auditoría transversal v3.35 completada).**

- [x] L01 · Fundamentos del lenguaje (318 microtemas; reescritura y segunda revisión completadas).
- [x] L02 · Programación orientada a objetos (291 microtemas; reescritura y segunda revisión completadas).
- [x] L03 · Características y API intermedias (239 microtemas; reescritura y segunda revisión completadas).
- [x] L04 · Estructuras de datos y colecciones (203 microtemas; reescritura y segunda revisión completadas).
- [x] L05 · Programación funcional (214 microtemas; reescritura y segunda revisión completadas).
- [x] L06 · Concurrencia y paralelismo (206 microtemas; reescritura y segunda revisión completadas).
- [x] L07 · Entrada y salida de datos (173 microtemas; reescritura y segunda revisión completadas).
- [x] L08 · Infraestructura y distribución (127 microtemas; reescritura y segunda revisión completadas).
- [x] L09 · Certificación profesional (27 microtemas; reescritura y segunda revisión completadas).

## Identificadores del temario

La v3.23 renumeró el índice una sola vez antes de iniciar el registro de progreso. Los IDs quedan estables a partir de esa versión. Los microtemas nuevos reciben IDs no utilizados aunque se inserten antes de otros: el orden de estudio es el orden de los arreglos JSON, no el orden numérico del ID. Para interpretar referencias anteriores, consulta el [índice v3.22](https://github.com/JesusRiddle/java-mastery/blob/2e6690b51acdd3d56d8671babb6220f365b2996d/curriculum.json) por título y contexto.

## Alcance de la auditoría

Se contrastaron los microtemas de los niveles 1 a 8 con los 24 objetivos evaluados y los 3 conocimientos suplementarios registrados en [exam-objectives.json](exam-objectives.json). Las cinco convenciones de examen se trabajan en M61, de U6101 a U6105. La revisión incluyó el orden de aprendizaje, las dependencias y la conservación de identificadores.

En v3.24 se verificaron 2,425 identificadores únicos y 3,062 referencias de prerrequisitos válidas y anteriores a su uso, sin títulos de microtemas exactamente duplicados. Se preservaron los IDs de v3.23. Se reforzaron los contratos funcionales antes de Map y Optional, el uso de monitores antes de BLOCKED y de la fijación de hilos virtuales, ThreadLocal antes de sus costes, casos límite de sobrecarga de texto y opcionales primitivos; además se precisaron reglas de excepciones, codificación y rutas. La comprobación de estructura y correspondencias no equivale a verificar exhaustivamente cada afirmación de la especificación ni a garantizar la aprobación del examen.

La referencia es el resumen del temario aportado el 13 de diciembre de 2026. No se pudo cotejar la versión vigente en [Oracle MyLearn](https://mylearn.oracle.com/ou/exam/java-se-21-developer-professional-1z0-830/105037/139080/220555). Antes de una simulación completa, verifica allí el formato, la duración y las condiciones aplicables.

## Retomar el proyecto en un chat nuevo

### Mantenimiento editorial (fase completada)

La revisión de los nueve niveles terminó en v3.34 y la auditoría editorial transversal en v3.35. Usa el siguiente prompt únicamente si deseas una auditoría editorial adicional o revisar descripciones específicas; no inicia sesiones de estudio.

> Retomemos Java Mastery en https://github.com/JesusRiddle/java-mastery. Lee README.md, AGENTS.md, curriculum.json, exam-objectives.json e index.html en main. La revisión editorial de L01–L09 está completada. Audita o mejora únicamente el alcance que te solicite, usando L01 como referencia de estilo. Mantén español natural, cercano y preciso, una o dos frases por microtema y código en línea entre acentos graves, sin bloques ni saltos de línea. Contrasta los detalles técnicos con Java SE 21 sin preview y las fuentes oficiales pertinentes; conserva IDs, títulos, estructura, orden, tipos, objetivos y prerrequisitos. Haz una segunda lectura de las descripciones modificadas y valida el JSON, su formato y la ausencia de cambios ajenos al alcance. Informa antes de modificar metadatos o estructura. Actualiza README.md y la versión según los cambios reales, integra en main y verifica el resultado. No comiences sesiones de estudio sin mi autorización.

### Comenzar el estudio (siguiente fase, previa autorización del usuario)

Para comenzar el estudio, copia este prompt. Si ya hay sesiones registradas, se aplicará el calendario de repasos.

> Retomemos Java Mastery en https://github.com/JesusRiddle/java-mastery. Lee README.md, AGENTS.md, curriculum.json y exam-objectives.json en main. Consulta progress.json si existe. Aplica la guía de aprendizaje en español con Java SE 21 sin preview. Si es mi primera sesión, comienza con U101. Si ya tengo progreso, selecciona la sesión que corresponda según mis repasos pendientes y prerrequisitos. Dedica unos diez minutos a una sola sesión, espera mis respuestas antes de revelar las soluciones y registra únicamente el progreso realmente evaluado conforme a AGENTS.md.
