# Java Mastery

Dominar Java SE 21 desde los fundamentos y preparar la certificación Oracle 1Z0-830 mediante sesiones diarias de aproximadamente 10 minutos.

- [Visor del temario](https://jesusriddle.github.io/java-mastery/) (requiere activar GitHub Pages en Settings → Pages, rama main, carpeta /root).
- [Temario maestro v3.33](curriculum.json): Los 9 niveles y 61 módulos cuentan con 1,798 microtemas tras la auditoría transversal posterior a la renumeración del 14 de diciembre de 2026.
- [Objetivos del examen](exam-objectives.json): resumen y correspondencia con los módulos.
- [Guía de aprendizaje](AGENTS.md): reglas para desarrollar el índice y generar sesiones bajo demanda.

No se almacenan lecciones ni exámenes pregenerados. Para estudiar, indica el identificador o nombre del microtema a ChatGPT y solicita la sesión correspondiente. El temario define los contenidos. El dominio se acredita mediante comprensión y retención demostradas durante el estudio.

## Revisión editorial de las descripciones

En v3.25 se reescribieron las 318 descripciones de microtemas y los 12 alcances de módulos del nivel 1. En v3.26 se realizó una segunda revisión integral del mismo nivel, recuperando matices técnicos y mejorando la claridad y el formato. En v3.27 se reescribieron y revisaron por segunda vez los 291 microtemas y los 16 alcances de módulos del nivel 2. En v3.28 se reescribieron y revisaron por segunda vez los 239 microtemas y los 7 alcances de módulos del nivel 3. En v3.29 se reescribieron y revisaron por segunda vez los 203 microtemas y los 7 alcances de módulos del nivel 4. En v3.30 se reescribieron y revisaron por segunda vez los 214 microtemas y los 5 alcances de módulos del nivel 5. En v3.31 se reescribieron y revisaron por segunda vez los 206 microtemas y los 6 alcances de módulos del nivel 6. En v3.32 se reescribieron y revisaron por segunda vez los 173 microtemas y los 3 alcances de módulos del nivel 7. En v3.33 se reescribieron y revisaron por segunda vez los 127 microtemas y los 4 alcances de módulos del nivel 8. El visor admite código en línea delimitado por acentos graves. La revisión editorial se realiza por nivel, con una segunda lectura integral antes de avanzar. No modifica la estructura ni los identificadores del índice aprobado.

**Estado editorial (actualizar después de cada avance):**

- [x] L01 · Fundamentos del lenguaje (318 microtemas; reescritura y segunda revisión completadas).
- [x] L02 · Programación orientada a objetos (291 microtemas; reescritura y segunda revisión completadas).
- [x] L03 · Características y API intermedias (239 microtemas; reescritura y segunda revisión completadas).
- [x] L04 · Estructuras de datos y colecciones (203 microtemas; reescritura y segunda revisión completadas).
- [x] L05 · Programación funcional (214 microtemas; reescritura y segunda revisión completadas).
- [x] L06 · Concurrencia y paralelismo (206 microtemas; reescritura y segunda revisión completadas).
- [x] L07 · Entrada y salida de datos (173 microtemas; reescritura y segunda revisión completadas).
- [x] L08 · Infraestructura y distribución (127 microtemas; reescritura y segunda revisión completadas).
- [ ] L09 · Certificación profesional (siguiente nivel).

## Identificadores del temario

La v3.23 renumeró el índice una sola vez antes de iniciar el registro de progreso. Los IDs quedan estables a partir de esa versión. Los microtemas nuevos reciben IDs no utilizados aunque se inserten antes de otros: el orden de estudio es el orden de los arreglos JSON, no el orden numérico del ID. Para interpretar referencias anteriores, consulta el [índice v3.22](https://github.com/JesusRiddle/java-mastery/blob/2e6690b51acdd3d56d8671babb6220f365b2996d/curriculum.json) por título y contexto.

## Alcance de la auditoría

Se contrastaron los microtemas de los niveles 1 a 8 con los 24 objetivos evaluados y los 3 conocimientos suplementarios registrados en [exam-objectives.json](exam-objectives.json). Las cinco convenciones de examen se trabajan en M61, de U6101 a U6105. La revisión incluyó el orden de aprendizaje, las dependencias y la conservación de identificadores.

En v3.24 se verificaron 2,425 identificadores únicos y 3,062 referencias de prerrequisitos válidas y anteriores a su uso, sin títulos de microtemas exactamente duplicados. Se preservaron los IDs de v3.23. Se reforzaron los contratos funcionales antes de Map y Optional, el uso de monitores antes de BLOCKED y de la fijación de hilos virtuales, ThreadLocal antes de sus costes, casos límite de sobrecarga de texto y opcionales primitivos; además se precisaron reglas de excepciones, codificación y rutas. La comprobación de estructura y correspondencias no equivale a verificar exhaustivamente cada afirmación de la especificación ni a garantizar la aprobación del examen.

La referencia es el resumen del temario aportado el 13 de diciembre de 2026. No se pudo cotejar la versión vigente en [Oracle MyLearn](https://mylearn.oracle.com/ou/exam/java-se-21-developer-professional-1z0-830/105037/139080/220555). Antes de una simulación completa, verifica allí el formato, la duración y las condiciones aplicables.

## Retomar el proyecto en un chat nuevo

### Continuar la revisión editorial del temario (fase actual)

> Retomemos Java Mastery en https://github.com/JesusRiddle/java-mastery. Lee las versiones vigentes de README.md, AGENTS.md, curriculum.json, exam-objectives.json e index.html en main. Consulta la lista de estado editorial del README y continúa únicamente con el primer nivel pendiente (actualmente L09), salvo que te pida revisar otro. Revisa individualmente todos los microtemas y alcances de los módulos de ese nivel, tomando L01 como referencia editorial. Reescribe en español natural, cercano, preciso y didáctico, con una o dos frases claras por microtema que expliquen qué aprenderé y, cuando aporte valor, para qué sirve o qué caso límite debo reconocer. Evita descripciones telegráficas, fórmulas repetitivas, tecnicismos innecesarios y explicaciones que adelanten una lección completa. Delimita con acentos graves de Markdown el código en línea: comandos, opciones, clases, métodos, campos, variables, objetos expresados como código, palabras clave, operadores y ejemplos breves; nunca bloques ni saltos de línea. Mantén Java SE 21 sin preview. Contrasta cada redacción con el alcance original y las fuentes oficiales cuando exista una duda técnica; no pierdas detalles ni introduzcas errores al simplificar. Haz una segunda revisión integral del mismo nivel antes de considerarlo terminado, verificando claridad, precisión, consistencia de términos y formato, y corrige las deficiencias. Conserva IDs, títulos, estructura, orden, tipos, objetivos y prerrequisitos, así como los niveles ajenos a esta iteración; si detectas un problema estructural o técnico que requiera cambiar esos metadatos, informa de él antes de modificar el alcance de esta fase. Valida que el JSON sea válido, que todas las descripciones sean de una sola línea con delimitadores de código balanceados y que no se haya alterado el resto del temario. Actualiza la versión, el estado editorial y este prompt del README según el avance real; integra los cambios en main, verifica el resultado y dame un resumen breve con el siguiente nivel pendiente. No avances a otro nivel sin mi autorización ni comiences todavía las sesiones de estudio.

### Comenzar el estudio (fase posterior)

Para comenzar el estudio, copia este prompt. Si ya hay sesiones registradas, se aplicará el calendario de repasos.

> Retomemos Java Mastery en https://github.com/JesusRiddle/java-mastery. Lee README.md, AGENTS.md, curriculum.json y exam-objectives.json en main. Consulta progress.json si existe. Aplica la guía de aprendizaje en español con Java SE 21 sin preview. Si es mi primera sesión, comienza con U101. Si ya tengo progreso, selecciona la sesión que corresponda según mis repasos pendientes y prerrequisitos. Dedica unos diez minutos a una sola sesión, espera mis respuestas antes de revelar las soluciones y registra únicamente el progreso realmente evaluado conforme a AGENTS.md.
