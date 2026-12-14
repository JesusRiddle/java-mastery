# Java Mastery

Dominar Java SE 21 desde los fundamentos y preparar la certificación Oracle 1Z0-830 mediante sesiones diarias de aproximadamente 10 minutos.

- [Visor del temario](https://jesusriddle.github.io/java-mastery/) (requiere activar GitHub Pages en Settings → Pages, rama main, carpeta /root).
- [Temario maestro v3.25](curriculum.json): Los 9 niveles y 61 módulos cuentan con 1,798 microtemas tras la auditoría transversal posterior a la renumeración del 14 de diciembre de 2026.
- [Objetivos del examen](exam-objectives.json): resumen y correspondencia con los módulos.
- [Guía de aprendizaje](AGENTS.md): reglas para desarrollar el índice y generar sesiones bajo demanda.

No se almacenan lecciones ni exámenes pregenerados. Para estudiar, indica el identificador o nombre del microtema a ChatGPT y solicita la sesión correspondiente. El temario define los contenidos. El dominio se acredita mediante comprensión y retención demostradas durante el estudio.

## Revisión editorial de las descripciones

En v3.25 se reescribieron las 318 descripciones de microtemas y los 12 alcances de módulos del nivel 1. El visor admite código en línea delimitado por acentos graves. Los niveles 2–9 conservan sus descripciones mientras avanza la revisión editorial por nivel.

## Identificadores del temario

La v3.23 renumeró el índice una sola vez antes de iniciar el registro de progreso. Los IDs quedan estables a partir de esa versión. Los microtemas nuevos reciben IDs no utilizados aunque se inserten antes de otros: el orden de estudio es el orden de los arreglos JSON, no el orden numérico del ID. Para interpretar referencias anteriores, consulta el [índice v3.22](https://github.com/JesusRiddle/java-mastery/blob/2e6690b51acdd3d56d8671babb6220f365b2996d/curriculum.json) por título y contexto.

## Alcance de la auditoría

Se contrastaron los microtemas de los niveles 1 a 8 con los 24 objetivos evaluados y los 3 conocimientos suplementarios registrados en [exam-objectives.json](exam-objectives.json). Las cinco convenciones de examen se trabajan en M61, de U6101 a U6105. La revisión incluyó el orden de aprendizaje, las dependencias y la conservación de identificadores.

En v3.24 se verificaron 2,425 identificadores únicos y 3,062 referencias de prerrequisitos válidas y anteriores a su uso, sin títulos de microtemas exactamente duplicados. Se preservaron los IDs de v3.23. Se reforzaron los contratos funcionales antes de Map y Optional, el uso de monitores antes de BLOCKED y de la fijación de hilos virtuales, ThreadLocal antes de sus costes, casos límite de sobrecarga de texto y opcionales primitivos; además se precisaron reglas de excepciones, codificación y rutas. La comprobación de estructura y correspondencias no equivale a verificar exhaustivamente cada afirmación de la especificación ni a garantizar la aprobación del examen.

La referencia es el resumen del temario aportado el 13 de diciembre de 2026. No se pudo cotejar la versión vigente en [Oracle MyLearn](https://mylearn.oracle.com/ou/exam/java-se-21-developer-professional-1z0-830/105037/139080/220555). Antes de una simulación completa, verifica allí el formato, la duración y las condiciones aplicables.

## Retomar el proyecto en un chat nuevo

Para comenzar el estudio, copia este prompt. Si ya hay sesiones registradas, se aplicará el calendario de repasos.

> Retomemos Java Mastery en https://github.com/JesusRiddle/java-mastery. Lee README.md, AGENTS.md, curriculum.json y exam-objectives.json en main. Consulta progress.json si existe. Aplica la guía de aprendizaje en español con Java SE 21 sin preview. Si es mi primera sesión, comienza con U101. Si ya tengo progreso, selecciona la sesión que corresponda según mis repasos pendientes y prerrequisitos. Dedica unos diez minutos a una sola sesión, espera mis respuestas antes de revelar las soluciones y registra únicamente el progreso realmente evaluado conforme a AGENTS.md.
