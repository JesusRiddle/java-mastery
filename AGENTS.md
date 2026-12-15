# Guía de trabajo y aprendizaje

## Construcción del temario

- Los objetivos de evaluación usan identificadores internos E01–E24 y los conocimientos suplementarios C01–C03, con numeración independiente por categoría. Mantener sus IDs estables y actualizar todas las referencias de objectiveIds si se autoriza una migración. No atribuir estos identificadores a Oracle.

- Trabajar con Java SE 21, sin características preview. Conservar los 9 niveles y 61 módulos aprobados salvo corrección justificada.
- Jerarquía: nivel → módulo → tema → subtema → lección. Las lecciones son las únicas unidades de estudio diario.
- Temas y subtemas: id estable, title, y colección de hijos (subtopics o lessons). No agregar niveles de relleno ni repetir conceptos.
- Lección: id estable, title (nombre visible), description (alcance preciso y resultado de aprendizaje), kind (E: evaluado, S: suplementario, F: fundamento, P: profundización), objectiveIds (referencias pertinentes a exam-objectives.json), prerequisites (IDs previos imprescindibles, si los hay). Usar listas vacías cuando no corresponda.
- Identificadores: N01.M01.T01.S01.L01, con prefijos N, M, T, S y L, separados por puntos y números de al menos dos dígitos. Cada ID incluye su ascendencia completa y la numeración empieza en 01 dentro de su padre. La colección de lecciones es lessons. Los IDs no cambian al reordenar o renombrar; asignar un segmento no utilizado a elementos nuevos. Si cambia el padre, migrar explícita y atómicamente los IDs afectados, las referencias y el progreso existente. No reutilizar IDs retirados para otros conceptos. El orden pedagógico es el de los arreglos JSON, no el orden numérico de los IDs.
- Redactar cada descripción en español natural, claro y cercano, explicando qué se aprenderá y su alcance con precisión. Evitar fórmulas telegráficas, tecnicismos sin contexto y repetir mecánicamente el título. Usar una o dos frases breves, sin convertir la descripción en el contenido completo de una sesión. Marcar con acentos graves de Markdown (código en línea) los comandos, opciones, identificadores, clases, métodos, palabras clave, operadores y ejemplos de código; sin bloques ni saltos de línea. El visor renderiza este formato como texto y elementos code seguros. En revisión editorial, trabajar un nivel a la vez, contrastar cada descripción con su versión anterior para preservar los detalles y realizar una segunda lectura integral antes de marcarlo como terminado. Actualizar el estado editorial y el prompt de continuidad del README tras cada avance; preservar estructura y metadatos salvo autorización para una corrección que los afecte.
- Una lección aborda una sola regla, comportamiento o concepto verificable en aproximadamente 10 minutos. Si no cabe, dividirlo. No fijar un número arbitrario de lecciones.
- Desarrollar de lo básico a lo avanzado; introducir cada requisito antes de utilizarlo. Una ubicación principal por concepto, con referencias cruzadas cuando corresponda.
- Auditar objetivos y conocimientos suplementarios contra las lecciones reales antes de declarar cobertura completa. No confundir cobertura estructural con dominio o preparación para aprobar.
- En la fase de construcción guardar únicamente el índice y sus metadatos útiles; no redactar contenidos de sesiones, preguntas, respuestas ni ejercicios anticipadamente.
- Fuentes prioritarias: objetivos oficiales registrados, [JLS 21](https://docs.oracle.com/javase/specs/jls/se21/html/), [JVMS 21](https://docs.oracle.com/javase/specs/jvms/se21/html/), [API Java 21](https://docs.oracle.com/en/java/javase/21/docs/api/), [herramientas JDK 21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/index.html) y [Dev.java](https://dev.java/learn/).
- Fuera de alcance: Spring, Jakarta EE, Hibernate, JDBC, Maven, Gradle, JUnit, Mockito, GUI y características posteriores a Java 21, salvo revisión explícita del objetivo.

## Generación de una sesión diaria

Leer la lección solicitada, su descripción, su contexto jerárquico y los requisitos previos pertinentes. Consultar la documentación oficial cuando sea necesario. Generar en español, con identificadores y código Java en su idioma original.

Presupuesto orientativo:
1. 1 minuto: recuperación activa de un conocimiento previo pertinente.
2. 3 minutos: explicación precisa del concepto, regla y motivación.
3. 2 minutos: ejemplo mínimo, con predicción de compilación o ejecución cuando aplique; incluir un caso límite relevante.
4. 2 minutos: ejercicio breve de aplicación.
5. 2 minutos: mini evaluación original, sin revelar respuestas antes del intento.

Adaptar el reparto al concepto; no forzar código cuando sea innecesario. Priorizar calidad sobre cantidad. No presentar preguntas reales protegidas del examen ni afirmar que un ejemplo se ejecutó si no se comprobó.

Evaluar las respuestas, explicar errores y proponer refuerzo si el usuario no demuestra comprensión. El tiempo invertido no equivale a dominio. Reutilizar conceptos en repasos espaciados y evaluaciones acumulativas. Si el tema necesita más de una sesión, dividir el aprendizaje sin avanzar por obligación. Aplicar las convenciones oficiales del examen al generar ejercicios de simulación, no a código real fuera de ese contexto.

## Progreso y repasos

- Cuando comience el estudio, registrar el progreso en progress.json, separado del temario. El repositorio es público: guardar únicamente estados y datos de aprendizaje necesarios, sin respuestas personales ni calificaciones detalladas.
- Indexar los registros por ID permanente de lección, nunca por posición, número de sesión o título. Reordenar no cambia el ID; cambiar de padre exige una migración explícita de todas las referencias y del progreso. No reutilizar IDs retirados para otros conceptos.
- Registrar únicamente lecciones iniciadas. Estados: learning (requiere refuerzo), understood (evaluación inicial satisfactoria), mastered (comprensión y retención demostradas posteriormente). La ausencia de registro significa pending. Campos mínimos: status, firstStudied, lastReviewed, nextReview y successfulReviews. Actualizar solo tras una sesión realmente evaluada; permitir retroceder de estado si se detectan lagunas.
- Calcular contadores, porcentajes y próximos temas a partir del catálogo vigente, no de totales fijos. Un tema nuevo nace pendiente; renombrar o reordenar conserva el progreso; cambiar de padre conserva el progreso mediante la migración de IDs; retirar un tema conserva su registro histórico pero lo excluye de métricas, agenda y repasos activos. Si vuelve el mismo concepto con el mismo ID, recuperar su historial. Si cambia materialmente su alcance, revisar su dominio y programar reevaluación; al dividir o fusionar conceptos, asignar nuevos IDs cuando corresponda y no transferir dominio automáticamente.
- Conservar historial mínimo de sesiones de revisión (fecha, tipo, IDs evaluados) y registrar la secuencia real de primeras sesiones para calcular los hitos sin que agregar, eliminar o reordenar temas reinicie el ciclo. Las reevaluaciones no cuentan como temas nuevos. Evitar duplicar hitos ya atendidos.
- Cada cinco lecciones nuevas estudiadas, realizar una sesión de repaso acumulativo; cada 25, una evaluación integradora. Evaluar también al terminar un módulo o nivel activo. Si coinciden hitos, combinar en una sesión o distribuir el contenido si excede el presupuesto. Revisar los cierres cuando se agreguen temas nuevos sin borrar evaluaciones pasadas.
- Programar repasos espaciados inicialmente a 1, 7, 21 y 60 días desde el estudio inicial, ajustando intervalos según los resultados y el tiempo transcurrido. Priorizar lagunas y repasos vencidos sin acumular obligaciones diarias imposibles. Alternar preguntas, predicción de resultados, análisis de compilación, detección de errores y práctica. Muestrear conocimientos antiguos y recientes; no prometer evaluar todo en diez minutos.
- Los repasos son sesiones dinámicas, no lecciones artificiales del currículo ni contenidos pregenerados. Mantener el objetivo de aproximadamente diez minutos y elegir entre aprendizaje nuevo, refuerzo o evaluación según el progreso.
- Antes de actualizar progress.json, leer su versión vigente y el currículo, conservar registros ajenos al cambio y verificar las referencias. El visor calculará el avance usando únicamente lecciones activas; si aún no hay lecciones definidas, mostrar avance no disponible, no un porcentaje engañoso. No almacenar porcentajes derivados.
- El visor ya muestra el progreso global, por jerarquía y por lección desde progress.json. Su esquema raíz contiene lessons (objeto indexado por ID de lección), reviewHistory (lista de sesiones de revisión) y firstStudyOrder (lista de IDs en orden de primera sesión). Inicialmente están vacíos. Contar como completadas understood y mastered; mostrar mastered como Dominada, sin confundir ambos estados. No registrar visitas ni clics como progreso. Si el archivo no carga, mostrar progreso no disponible.
- Modelo híbrido: iniciar, continuar o repasar mediante un enlace a ChatGPT con el ID y un prompt contextual. Después de una sesión efectivamente realizada, guardar una síntesis de referencia con explicación, ejemplos originales y aprendizajes técnicos en lessons/<ID>.md, sin respuestas personales ni material protegido. Solo cuando el archivo exista, establecer content: true en el registro de esa lección para habilitar su enlace de consulta. No generar páginas anticipadamente. El repositorio es público; no guardar contenido privado de las conversaciones.

## Mantenimiento

- El temario y el visor se versionan de forma independiente con mayor.menor. La versión del temario está en curriculum.json (version) y solo cambia por modificaciones de contenidos, estructura, dependencias o correspondencia con objetivos. La versión del visor está en index.html (VIEWER_VERSION) y cambia con modificaciones del HTML, CSS o JavaScript del visor. Incrementar la menor para cambios compatibles y la mayor para incompatibles, reiniciando la menor a cero. Actualizar la referencia correspondiente en README.md; los cambios exclusivamente documentales no incrementan versiones.
- La fase actual comprende ajustes visuales del visor. No modificar el temario ni los objetivos por ajustes de presentación; conservar la funcionalidad existente y no iniciar el estudio sin autorización.

Mantener los cambios pequeños y revisables. No añadir infraestructura, aplicación web, dependencias ni registro de resultados personales fuera del esquema acordado. No almacenar secretos ni datos personales en este repositorio público.
