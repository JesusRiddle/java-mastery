# Guía de trabajo y aprendizaje

## Construcción del temario

- Trabajar con Java SE 21, sin características preview. Conservar los 9 niveles y 61 módulos aprobados salvo corrección justificada.
- Jerarquía: nivel → módulo → tema → subtema → microtema. Los microtemas son las únicas unidades de estudio diario.
- Temas y subtemas: id estable, title, y colección de hijos (subtopics o microtopics). No agregar niveles de relleno ni repetir conceptos.
- Microtema: id estable, title (nombre visible), description (alcance preciso y resultado de aprendizaje), kind (E: evaluado, S: suplementario, F: fundamento, P: profundización), objectiveIds (referencias pertinentes a exam-objectives.json), prerequisites (IDs previos imprescindibles, si los hay). Usar listas vacías cuando no corresponda. Un ID no cambia al reordenar o renombrar.
- Un microtema aborda una sola regla, comportamiento o concepto verificable en aproximadamente 10 minutos. Si no cabe, dividirlo. No fijar un número arbitrario de microtemas.
- Desarrollar de lo básico a lo avanzado; introducir cada requisito antes de utilizarlo. Una ubicación principal por concepto, con referencias cruzadas cuando corresponda.
- Auditar objetivos y conocimientos suplementarios contra los microtemas reales antes de declarar cobertura completa. No confundir cobertura estructural con dominio o preparación para aprobar.
- En la fase de construcción guardar únicamente el índice y sus metadatos útiles; no redactar lecciones, preguntas, respuestas ni ejercicios anticipadamente.
- Fuentes prioritarias: objetivos oficiales registrados, [JLS 21](https://docs.oracle.com/javase/specs/jls/se21/html/), [JVMS 21](https://docs.oracle.com/javase/specs/jvms/se21/html/), [API Java 21](https://docs.oracle.com/en/java/javase/21/docs/api/), [herramientas JDK 21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/index.html) y [Dev.java](https://dev.java/learn/).
- Fuera de alcance: Spring, Jakarta EE, Hibernate, JDBC, Maven, Gradle, JUnit, Mockito, GUI y características posteriores a Java 21, salvo revisión explícita del objetivo.

## Generación de una sesión diaria

Leer el microtema solicitado, su descripción, su contexto jerárquico y los requisitos previos pertinentes. Consultar la documentación oficial cuando sea necesario. Generar en español, con identificadores y código Java en su idioma original.

Presupuesto orientativo:
1. 1 minuto: recuperación activa de un conocimiento previo pertinente.
2. 3 minutos: explicación precisa del concepto, regla y motivación.
3. 2 minutos: ejemplo mínimo, con predicción de compilación o ejecución cuando aplique; incluir un caso límite relevante.
4. 2 minutos: ejercicio breve de aplicación.
5. 2 minutos: mini evaluación original, sin revelar respuestas antes del intento.

Adaptar el reparto al concepto; no forzar código cuando sea innecesario. Priorizar calidad sobre cantidad. No presentar preguntas reales protegidas del examen ni afirmar que un ejemplo se ejecutó si no se comprobó.

Evaluar las respuestas, explicar errores y proponer refuerzo si el usuario no demuestra comprensión. El tiempo invertido no equivale a dominio. Reutilizar conceptos en repasos espaciados y evaluaciones acumulativas. Si el tema necesita más de una sesión, dividir el aprendizaje sin avanzar por obligación. Aplicar las convenciones oficiales del examen al generar ejercicios de simulación, no a código real fuera de ese contexto.

## Mantenimiento

Mantener los cambios pequeños y revisables. No añadir infraestructura, aplicación web, dependencias ni registro de resultados personales sin una petición concreta. No almacenar secretos ni datos personales en este repositorio público.
