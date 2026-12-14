# Java Mastery

Dominar Java SE 21 desde los fundamentos y preparar la certificación Oracle 1Z0-830 mediante sesiones diarias de aproximadamente 10 minutos.

- [Visor del temario](https://jesusriddle.github.io/java-mastery/) (requiere activar GitHub Pages en Settings → Pages, rama main, carpeta /root).
- [Temario maestro v3.19](curriculum.json): 9 niveles y 61 módulos con auditoría estructural definitiva completada; granularización y auditoría de los niveles 1 a 7 completadas. Pendientes los niveles 8 a 9.
- [Objetivos del examen](exam-objectives.json): resumen y correspondencia con los módulos.
- [Guía de aprendizaje](AGENTS.md): reglas para desarrollar el índice y generar sesiones bajo demanda.

No se almacenan lecciones ni exámenes pregenerados. Para estudiar, indica el identificador o nombre del microtema a ChatGPT y solicita la sesión correspondiente. El temario es la fuente de verdad para determinar qué contenidos están desarrollados y cuáles siguen pendientes.

## Retomar el proyecto en un chat nuevo

Copia y pega este prompt en ChatGPT. Sustituye [N] por el nivel que quieras desarrollar (el siguiente pendiente es el Nivel 8) y, si corresponde, indica un módulo concreto.

> Retomemos mi proyecto Java Mastery: https://github.com/JesusRiddle/java-mastery
>
> Lee README.md, AGENTS.md, curriculum.json y exam-objectives.json para recuperar el contexto y verificar el estado vigente. El índice maestro v3.19 (9 niveles y 61 módulos) ya superó la auditoría estructural definitiva. Estamos en la fase de granularización de Java SE 21 para la certificación Oracle 1Z0-830. Desarrolla exclusivamente el Nivel [N], módulo por módulo, respetando su orden y alcance. Si ya hay trabajo realizado, audítalo y continúa desde el primer módulo pendiente, sin duplicar ni sobrescribir contenidos válidos.
>
> Construye la jerarquía tema → subtema → microtema conforme a AGENTS.md. Cada microtema debe abordar un único concepto o comportamiento verificable en aproximadamente 10 minutos, con ID permanente, título, descripción precisa, clasificación E/S/F/P, referencias a objetivos del examen y prerrequisitos imprescindibles. No fijes cantidades arbitrarias ni generes lecciones, ejercicios o preguntas anticipadamente.
>
> Contrasta con los objetivos oficiales registrados, la JLS/JVMS 21, las API y herramientas oficiales del JDK 21 y Dev.java. Excluye características preview, versiones posteriores y contenidos ajenos al alcance acordado. Comprueba cobertura, exactitud técnica, granularidad, progresión, dependencias y ausencia de duplicidades dentro del módulo y respecto a los demás módulos. Conserva los IDs existentes y los niveles ajenos al trabajo solicitado. Si detectas una corrección estructural imprescindible fuera del alcance, señálala antes de modificarla.
>
> Aplica los cambios directamente en main, actualiza la versión del currículo y su referencia en el README cuando corresponda, y verifica los datos guardados: IDs únicos, jerarquía y campos válidos, objetivos y prerrequisitos existentes, sin dependencias circulares ni requisitos posteriores al microtema que los necesita. Al concluir cada módulo, audítalo antes de declararlo terminado. Al terminar el nivel, realiza una auditoría transversal de sus módulos y da luz verde para avanzar solo si no quedan defectos estructurales o de cobertura conocidos. Entrega únicamente un resumen breve, el avance real y las limitaciones pendientes. No declares cobertura definitiva de todo el examen hasta haber granularizado y auditado el currículo completo.
