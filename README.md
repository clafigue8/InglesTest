# Ruta B2

Sitio web estático para subir tu nivel de inglés por los niveles del Marco Común Europeo (MCER), del B1 al C1, con un test que mide de A1 a C2.

## Qué incluye

| Sección | Qué hace |
|---|---|
| **Test de nivel** | Lo primero que ve un estudiante nuevo. Test adaptativo de 10 a 20 preguntas (A1 a C2) que estima su nivel real. Al terminar elige ritmo (estándar o intensivo) y si empieza en su nivel o desde la unidad 1. |
| **Plan** | 16 unidades en 4 fases (base B1, B1 avanzado, B2 y C1). Rutina diaria según el ritmo, horas registradas y estimación honesta del tiempo que falta para el siguiente nivel. |
| **Práctica** | Repaso de errores con repetición espaciada (vuelven a 1, 3, 7, 16 y 35 días), dictados con voz del navegador y un control semanal adaptativo con gráfico de evolución. |
| **Gramática** | 16 temas de B1 a C1 con explicación en español, ejemplos, error típico de hispanohablantes, ejercicios y frases completas para escribir (traducción del español, comparada palabra a palabra). |
| **Vocabulario** | 104 tarjetas más las palabras que añada el estudiante, con sistema Leitner. Modo inglés → español (girar) o español → inglés (escribir). |
| **Escritura** | Tareas tipo examen Cambridge. Claude corrige tu texto: nivel, notas, errores explicados, texto corregido y consejos. |
| **Conversación** | Tutor de Claude con 5 situaciones que se adapta a tu nivel y corrige tus errores en español. Admite dictado por voz en Chrome y Edge. |
| **Recursos** | Enlaces gratuitos para practicar el listening y preparar exámenes oficiales. |

XP, racha, horas, errores, controles y progreso se guardan en el `localStorage` del navegador.

## Ritmo estándar e intensivo

Subir un nivel del MCER lleva unas 150–250 horas de práctica real (estimaciones habituales de *guided learning hours*; depende de la persona y de la exposición fuera del curso). El sitio no promete atajos:

- **Estándar**: 45 min, 5 días por semana (≈3,75 h/semana), una unidad por semana.
- **Intensivo**: 2 h 30 min, 6 días por semana (≈15 h/semana), dos unidades por semana y tareas extra (repaso diario, dictado, frases propias, 1 h de listening o lectura fuera del sitio).

El intensivo no reduce las horas necesarias: las concentra en menos semanas (unas 4 veces menos). El tiempo dentro del sitio se registra solo; el de fuera se añade con los botones del plan.

## Cómo funciona el test de nivel

El test no cuenta aciertos sin más. Es un **test adaptativo** basado en un modelo de respuesta al ítem (3 parámetros):

- Cada pregunta del banco (`BANK` en `js/data.js`) tiene una dificultad en una escala continua: A1 ≈ -2.5, A2 ≈ -1.25, B1 ≈ 0, B2 ≈ 1.25, C1 ≈ 2.5, C2 ≈ 3.75.
- Empieza con una autoevaluación que solo sirve para elegir la primera pregunta.
- Tras cada respuesta, se recalcula la habilidad estimada (estimación bayesiana). Acertar una pregunta difícil sube más que acertar una fácil, fallar una fácil baja más, y se descuenta el 25 % de probabilidad de acertar al azar. «No lo sé» cuenta como fallo sin azar, así que es más preciso que adivinar.
- La siguiente pregunta es la que más información aporta en la habilidad estimada, alternando gramática, vocabulario y lectura y evitando repetir tema.
- Termina cuando la estimación es precisa (mínimo 10 preguntas, máximo 20).
- El resultado incluye el nivel (con «+» en el tercio alto de cada nivel), la seguridad de la estimación, el nivel aproximado por destreza, los temas que conviene reforzar, un aviso si hay respuestas incoherentes (posible azar) y la unidad recomendada para empezar.

Las dificultades están asignadas según los descriptores del MCER, no calibradas con datos reales de estudiantes. El test orienta: no sustituye a un examen oficial.

El **control semanal** usa el mismo motor, partiendo del último nivel estimado, con 8 a 12 preguntas.

Para comprobar el algoritmo y la lógica de práctica:

```bash
node tests/placement.test.mjs   # estudiantes simulados de A1 a C2
node tests/practice.test.mjs    # corrección de frases, repaso espaciado y horas
```

## Estructura

```
index.html        página principal
css/styles.css    estilos (tema claro y oscuro)
js/data.js        contenido: plan, banco de preguntas del test, gramática, tarjetas, tareas, situaciones
js/app.js         lógica de la interfaz
js/placement.js   motor del test adaptativo
js/practice.js    corrección de frases, repaso espaciado y cálculo de horas
tests/            pruebas del test y de la práctica
js/claude.js      conexión con la API de Claude (corrección y tutor)
```

Para añadir temas, preguntas o tarjetas, edita `js/data.js`. No hace falta compilar nada.

## Probarlo en tu ordenador

El sitio usa módulos de JavaScript, así que hay que abrirlo desde un servidor local (al abrir `index.html` con doble clic no funciona):

```bash
cd ruta-b2
python3 -m http.server 8000
# o bien: npx serve .
```

Después abre <http://localhost:8000>.

## Publicarlo gratis con GitHub Pages

1. Crea un repositorio en GitHub y sube estos archivos.
2. En el repositorio, ve a **Settings → Pages**.
3. En **Source**, elige *Deploy from a branch*, la rama `main` y la carpeta `/ (root)`.
4. En uno o dos minutos tu sitio estará en `https://<tu-usuario>.github.io/<nombre-del-repo>/`.

También funciona en Netlify, Vercel o Cloudflare Pages arrastrando la carpeta.

## Activar la corrección y el tutor (opcional)

Estas dos funciones llaman a la API de Claude (modelo `claude-opus-5-5`) directamente desde el navegador:

1. Crea una clave de API en <https://platform.claude.com/>. El uso se cobra en esa cuenta.
2. Abre el sitio, ve a **Ajustes** y pega la clave.

La clave se guarda solo en el `localStorage` de tu navegador y se envía únicamente a la API de Claude. Nunca se sube al repositorio. Si publicas el sitio, cada visitante tiene que poner su propia clave. No guardes tu clave en ordenadores compartidos.

El resto del sitio (plan, test, práctica, gramática, vocabulario y recursos) funciona sin clave. Con clave, también puedes pedir a Claude que revise una frase escrita que el corrector automático no reconoce.
