# Learningall

Sitio web estático para aprender idiomas por los niveles del Marco Común Europeo (MCER). Incluye dos cursos: **inglés** (del B1 al C1) y **francés** (del A1 al B2), los dos con un test que mide de A1 a C2. El estudiante elige idioma en la bienvenida o en la cabecera, y cada idioma guarda su propio progreso.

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
| **Cuentas** (opcional) | Registro con email o Google. El progreso se sincroniza entre dispositivos; al cerrar sesión se borra del navegador. Cada estudiante puede borrar su cuenta y sus datos. |
| **Administración** (opcional) | Solo para administradores: lista de usuarios con nivel, horas, avance del plan y última conexión, y el registro de actividad de cada uno. |

XP, racha, horas, errores, controles y progreso se guardan en el `localStorage` del navegador. Si activas las cuentas (ver abajo), además se guardan en la nube y el estudiante puede seguir desde cualquier dispositivo.

## Idiomas

- El contenido de cada idioma está en `js/lang/en.js` y `js/lang/fr.js`, con el mismo formato (plan, gramática, frases, tarjetas, test, redacciones, situaciones y recursos).
- El idioma se elige con el selector o con `?lang=fr` en la dirección; se recuerda en el navegador.
- El progreso es independiente por idioma, también en la cuenta (`users/{uid}/progress/en` y `.../fr`).
- En francés, las frases escritas se aceptan aunque falten tildes, pero el sitio muestra la versión correcta.
- **French (in English)** (`js/lang/fe.js`, `?lang=fe`) es el curso de francés para angloparlantes: explicaciones, frases para traducir, tarjetas y errores típicos en inglés. Comparte con `fr.js` el test, las redacciones y las situaciones, que están en francés. Toda la interfaz se muestra en inglés con `js/i18n.js` y el diccionario `js/i18n-en.js`: si añades un texto nuevo en español, añade también su traducción ahí.
- Para añadir otro idioma: copia `js/lang/fr.js`, traduce el contenido y añádelo a `LANGS` en `js/app.js`.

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
js/cloud.js       cuentas, sincronización y registro de actividad (Firebase)
js/firebase-config.js  configuración de tu proyecto de Firebase
js/vendor/        Firebase compilado (no editar)
firestore.rules   reglas de seguridad de la base de datos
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

## Activar las cuentas y el registro de actividad (Firebase, gratis)

Sin esto, el sitio funciona igual y guarda el progreso solo en el navegador.

1. Entra en <https://console.firebase.google.com/> con tu cuenta de Google y crea un proyecto (Google Analytics no hace falta).
2. **Authentication → Sign-in method**: activa *Correo electrónico/contraseña* y *Google*.
3. **Authentication → Settings → Authorized domains**: añade el dominio donde publicas el sitio (por ejemplo `tu-usuario.github.io`).
4. **Firestore Database → Crear base de datos** (modo producción, la región más cercana).
5. **Firestore → Reglas**: pega el contenido de `firestore.rules` y publica.
6. **Configuración del proyecto → Tus apps → Web (`</>`)**: registra una app y copia el objeto `firebaseConfig` en `js/firebase-config.js` (este repositorio ya tiene la del proyecto Learningall). Estos valores no son secretos; la seguridad la dan las reglas.
7. Sube los cambios. Aparecerá la pestaña **Entrar**.

**Hacerte administrador**: crea tu cuenta en el sitio, abre **Entrar → Privacidad y borrar la cuenta** y copia tu identificador de usuario. En Firestore, crea la colección `admins` con un documento cuyo ID sea ese identificador (sin campos o con uno cualquiera). Al recargar verás la pestaña **Admin**. Nadie puede hacerse administrador desde el sitio.

**Qué se registra**: entradas al sitio, inicio y cierre de sesión, test de nivel y controles (nivel y aciertos), ejercicios de gramática, frases escritas, dictados, repasos, textos corregidos (nivel y palabras, no el texto), mensajes al tutor (solo la situación, no el contenido), tareas del plan, cambios de ritmo y horas registradas. Los estudiantes lo ven explicado al crear la cuenta. La clave de API de Claude nunca sale del navegador.

El plan gratuito de Firebase (Spark) cubre de sobra un grupo de estudiantes: 50 000 lecturas y 20 000 escrituras al día.

### Desarrollo y pruebas

```bash
npm install
npm run build:firebase        # regenera js/vendor/firebase.js
npm run emulators             # cuentas y base de datos locales (necesita Java)
node tests/rules.test.mjs     # con los emuladores en marcha: prueba las reglas de seguridad
```

Con los emuladores en marcha, abre `http://localhost:8000/?emu=1` para probar las cuentas sin un proyecto real.

## Audio natural

Las lecturas, los dictados y las tarjetas suenan con una voz neuronal grabada de antemano
([Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), licencia Apache 2.0; voces `af_heart` en inglés
y `ff_siwis` en francés). Los archivos están en `assets/audio/<idioma>/` y la lista en `js/audio/<idioma>.js`.
Si un texto no tiene grabación (por ejemplo, las respuestas del tutor), se usa la mejor voz del dispositivo.
En Ajustes se puede elegir otra voz.

Para regenerar el audio tras cambiar contenido (necesita `pip install kokoro-onnx soundfile`, ffmpeg y el
modelo ONNX de `onnx-community/Kokoro-82M-v1.0-ONNX`; `voices.npz` se arma con
`numpy.savez` a partir de `voices/af_heart.bin` y `voices/ff_siwis.bin`, cada uno con forma `(-1, 1, 256)` en float32):

```
node tools/audio-texts.mjs en > en.json
python tools/gen-audio.py en en.json model.onnx voices.npz
node tools/audio-texts.mjs fr > fr.json && node tools/audio-texts.mjs fe > fe.json
python tools/gen-audio.py fr fr.json,fe.json model.onnx voices.npz
```

Solo se graban los textos nuevos; los que ya no se usan se borran.
