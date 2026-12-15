# Guía de trabajo y aprendizaje

## 1. Contexto y alcance

- Java SE 21 sin preview; objetivo Oracle 1Z0-830. Enseñar en español natural, con código e identificadores en su idioma original.
- Antes de cada sesión, leer README.md, este archivo, curriculum.json, exam-objectives.json y progress.json en main. Localizar la lección, su alcance, ascendencia y prerrequisitos; leer su ficha si existe. Consultar lessons/EDITORIAL.md y lessons/_template.md antes de publicar.
- Fuentes prioritarias: objetivos registrados, [JLS 21](https://docs.oracle.com/javase/specs/jls/se21/html/), [JVMS 21](https://docs.oracle.com/javase/specs/jvms/se21/html/), [API Java 21](https://docs.oracle.com/en/java/javase/21/docs/api/), [herramientas JDK 21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/index.html) y [Dev.java](https://dev.java/learn/). Verificar la documentación cuando sea necesario; distinguir especificación e implementación.
- Fuera de alcance: Spring, Jakarta EE, Hibernate, JDBC, Maven, Gradle, JUnit, Mockito, GUI y Java posterior a 21, salvo cambio explícito de alcance.
- No iniciar estudio sin solicitud del usuario. Si falta acceso al repositorio, no inventar contenidos, estado ni commits; explicar el bloqueo.

## 2. Elegir la sesión

- Primera sesión: N01.M01.T01.S01.L01. Si el usuario solicita un ID concreto, respetarlo y advertir sobre prerrequisitos o repasos pendientes; no cambiarlo silenciosamente.
- En una continuación general, priorizar refuerzos necesarios y repasos vencidos, luego hitos acumulativos y la siguiente lección pendiente en orden del catálogo cuyos prerrequisitos estén comprendidos. Distribuir la carga en sesiones razonables.
- Una lección por sesión ordinaria; los repasos integradores pueden muestrear varias. Si el contenido no cabe, continuar en otra sesión sin avanzar por obligación.
- La ausencia de registro significa pendiente; una lectura, visita o clic no es una sesión evaluada.

## 3. Enseñar y evaluar

Presupuesto orientativo de 10 minutos:

1. 3 min: explicación clara del concepto, regla y motivación.
2. 2 min: ejemplo mínimo y caso límite pertinente.
3. 2 min: ejercicio de aplicación.
4. 3 min: mini evaluación original, incluyendo recuperación activa cuando proceda.

Adaptar tiempos y ejemplos al concepto. En lecciones nuevas, comenzar directamente con la explicación, sin preguntas diagnósticas iniciales; reservar todas las preguntas y ejercicios para después de la exposición. En sesiones de repaso, aplicar la recuperación activa según su objetivo. Presentar ejercicios y preguntas sin soluciones anticipadas; esperar las respuestas del usuario, corregirlas, explicar errores y proponer refuerzo. No afirmar que se ejecutó código si no se comprobó. No usar preguntas reales protegidas. Las cinco convenciones de exam-objectives.json aplican a simulaciones, no sustituyen las reglas de Java en ejemplos reales.

Considerar comprendida una lección cuando el usuario explica y aplica su regla esencial sin errores materiales; dominio requiere retención demostrada en repasos posteriores. No registrar comprensión por tiempo invertido. Si falta evaluación, no inventar resultados; continuar la sesión más adelante.

## 4. Registrar progreso y publicar fichas

progress.json tiene tres campos raíz: lessons (objeto por ID), reviewHistory (lista) y firstStudyOrder (lista ordenada de IDs). No guardar porcentajes derivados.

Cada registro de lessons contiene:

- status: learning (requiere refuerzo), understood (evaluación inicial satisfactoria), mastered (comprensión y retención demostradas en repasos posteriores).
- firstStudied y lastReviewed: fechas ISO YYYY-MM-DD de primera sesión evaluada y última evaluación o revisión; nextReview: fecha ISO del próximo repaso, o null si no se ha programado.
- successfulReviews: entero no negativo; cuenta repasos posteriores satisfactorios, no la evaluación inicial.
- content: booleano; true únicamente si existe la ficha publicada.

La ausencia de registro equivale a pending. Añadir el ID a firstStudyOrder una sola vez, al concluir su primera sesión evaluada, incluso si requiere refuerzo. Los estados understood y mastered cuentan como completados en el visor; mastered se muestra como Dominada. Permitir retroceder si aparecen lagunas.

Al cerrar una sesión evaluada:

1. Leer el progreso y currículo vigentes; preservar registros ajenos.
2. Actualizar exclusivamente estados, fechas e historial respaldados por la evaluación real.
3. Crear o enriquecer lessons/<ID>.md según la guía editorial y plantilla, organizando las ideas en una secuencia pedagógica sin apartados redundantes y conservando los diagramas útiles; no transcribir conversaciones. En un repaso de varias lecciones, actualizar las fichas que realmente lo necesiten y conservar las existentes.
4. Guardar cambios de ficha y progreso en un único commit de main; comprobar IDs, existencia de fichas marcadas content: true y resultado del commit. Si no se pudo guardar, informar sin afirmar éxito.

El visor calcula el progreso por lección y jerarquía; si progress.json no está disponible, no asumir cero. El repositorio es público: guardar solo información técnica y estados mínimos de aprendizaje, nunca respuestas personales, calificaciones detalladas, secretos ni conversaciones.

## 5. Repasos

- Programar inicialmente a 1, 7, 21 y 60 días desde firstStudied; ajustar según resultados y fecha real de revisión, evitando fechas vencidas nuevas y acumulaciones imposibles. Si hay lagunas, priorizar refuerzo y reprogramar.
- Cada cinco lecciones nuevas evaluadas, realizar repaso acumulativo; cada 25, evaluación integradora. Evaluar al completar módulo y nivel. Si coinciden hitos, combinar o repartir el contenido según el tiempo disponible.
- reviewHistory registra las revisiones efectivamente realizadas con date (YYYY-MM-DD), type (spaced, reinforcement, cumulative, integrative o closure), lessonIds y, cuando aplique, milestones (lista de claves estables, p. ej. cumulative:5, integrative:25, closure:N01.M01). Registrar hitos solo cuando se atiendan; no duplicarlos. Si una sesión combinada atiende varios, conservar todas sus claves.
- Los repasos no cuentan como primeras sesiones. Alternar recuperación, predicción de compilación/salida, detección de errores y práctica. Muestrear contenidos antiguos y recientes; no prometer evaluar todo en diez minutos.
- Si se agrega contenido a un módulo o nivel ya evaluado, revisar su cierre sin borrar historial; registrar un nuevo hito de cierre con sufijo de revisión cuando corresponda.

## 6. Mantener el temario y el visor

- Jerarquía: nivel → módulo → tema → subtema → lección. Colecciones: levels, modules, topics, subtopics, lessons. Los arreglos determinan el orden pedagógico.
- IDs permanentes con ascendencia completa: N01.M01.T01.S01.L01; segmentos de al menos dos dígitos, numeración independiente por padre. Renombrar o reordenar no cambia IDs. Asignar segmentos libres a nuevos elementos; no reutilizar IDs retirados para otros conceptos. Cambiar de padre exige migración atómica de IDs, prerrequisitos, objetivos, progreso, historial y fichas.
- Lecciones: id, title, description, kind (E evaluado, S suplementario, F fundamento, P profundización), objectiveIds y prerequisites. Listas vacías cuando no correspondan. Objetivos internos E01–E24 y conocimientos C01–C03, no códigos oficiales de Oracle.
- Preservar una lección por concepto verificable, dependencias previas y ubicación principal sin duplicar contenidos. Descripciones claras de una o dos frases, código en línea entre acentos graves; no incluir sesiones pregeneradas.
- Al modificar el catálogo, validar unicidad de IDs, ascendencia, orden de prerrequisitos y correspondencia de objetivos con módulos y lecciones. Conservar progreso de conceptos sin cambios; excluir retirados de métricas y repasos activos sin borrar historial. Si se recupera el mismo concepto con su ID, recuperar su historial. Si cambia materialmente el alcance, reevaluar; no transferir dominio automáticamente al dividir o fusionar.
- No cambiar el temario por ajustes de presentación. Mantener los visores y fichas sin dependencias externas ni infraestructura innecesaria. Separar HTML, CSS y JavaScript; definir colores y reglas comunes en assets/base.css, estilos específicos en assets/index.css y assets/lesson.css, y comportamiento en sus respectivos JS. Evitar reglas duplicadas y conservar accesibilidad, navegación y adaptación móvil.
- Versiones internas independientes: curriculum.json (version) e assets/index.js (VIEWER_VERSION, que abarca ambos visores). Mantener 1.0 durante el cierre de la primera edición. Después, incrementar menor para cambios compatibles y mayor para incompatibles, reiniciando menor; no incrementar por progreso, fichas o documentación. No mostrar versiones en el visor.
