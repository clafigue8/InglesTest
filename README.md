# Ruta B2

Sitio web estático para subir tu nivel de inglés de A2/B1 a **B2** en 12 semanas, siguiendo el Marco Común Europeo de Referencia (MCER).

## Qué incluye

| Sección | Qué hace |
|---|---|
| **Plan** | 12 semanas en 3 fases (base B1, B1 avanzado y B2). Cada semana tiene 5 tareas que puedes marcar. Rutina diaria de 45 minutos. |
| **Test de nivel** | 15 preguntas de A2 a B2. Estima tu nivel y te dice en qué semana empezar. |
| **Gramática** | 12 temas clave de B1–B2 con explicación en español, ejemplos, error típico de hispanohablantes y ejercicios corregidos. |
| **Vocabulario** | 44 tarjetas (phrasal verbs, collocations, false friends, conectores) con repetición espaciada (sistema Leitner) y pronunciación. |
| **Escritura** | Tareas tipo examen Cambridge. Claude corrige tu texto: nivel, notas, errores explicados, texto corregido y consejos. |
| **Conversación** | Tutor de Claude con 5 situaciones (entrevista, aeropuerto, hotel, debate...) que corrige tus errores en español. Admite dictado por voz en Chrome y Edge. |
| **Recursos** | Enlaces gratuitos para practicar el listening y preparar exámenes oficiales. |

XP, racha y progreso se guardan en el `localStorage` del navegador.

## Estructura

```
index.html        página principal
css/styles.css    estilos (tema claro y oscuro)
js/data.js        contenido del curso: plan, test, gramática, tarjetas, tareas, situaciones
js/app.js         lógica de la interfaz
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

El resto del sitio (plan, test, gramática, vocabulario y recursos) funciona sin clave.
