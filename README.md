# Java Mastery

Dominar Java SE 21 desde los fundamentos y preparar la certificación Oracle 1Z0-830 mediante sesiones diarias de aproximadamente 10 minutos.

- [Visor del temario](https://jesusriddle.github.io/java-mastery/) (requiere activar GitHub Pages en Settings → Pages, rama main, carpeta /root).
- [Temario maestro v3.11](curriculum.json): 9 niveles y 61 módulos; se ampliará progresivamente hasta microtemas.
- [Objetivos del examen](exam-objectives.json): resumen y correspondencia con los módulos.
- [Guía de aprendizaje](AGENTS.md): reglas para desarrollar el índice y generar sesiones bajo demanda.

No se almacenan lecciones ni exámenes pregenerados. Para estudiar, indica el identificador o nombre del microtema a ChatGPT y solicita la sesión correspondiente. El temario es la fuente de verdad; todavía no contiene microtemas desarrollados.

## Retomar el proyecto en un chat nuevo

Copia y pega este prompt en ChatGPT, sustituyendo [N] por el nivel que corresponda:

> Retomemos mi proyecto Java Mastery: https://github.com/JesusRiddle/java-mastery
>
> Lee README.md, AGENTS.md, curriculum.json y exam-objectives.json para recuperar el contexto. Estamos auditando y optimizando el índice maestro de Java SE 21 (1Z0-830), nivel por nivel, antes de granularlo. Revisa exclusivamente el Nivel [N] y asegúrate de que sus módulos sean correctos, completos, apropiados y estén ordenados según sus dependencias. Contrasta con los objetivos oficiales de Oracle registrados en el repositorio, la JLS 21 y la documentación oficial pertinente. Corrige errores y aplica mejoras directamente en el repositorio; delimita el alcance de los módulos, evita duplicidades, conserva los IDs permanentes y deja intactos los demás niveles. No desarrolles todavía temas, subtemas, microtemas ni lecciones. Actualiza la versión del índice maestro y su referencia en el README si modificas el currículo. Verifica los cambios y dame únicamente un resumen muy breve y luz verde para avanzar al siguiente nivel si consideras óptimo el nivel revisado a escala estructural; señala cualquier limitación pendiente.
