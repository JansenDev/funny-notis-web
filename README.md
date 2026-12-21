# Funny Notis · página web

Página de presentación y descarga de **Funny Notis**, app para Android que arma pantallas de bloqueo de iPhone, Android o Samsung con notificaciones de mentira (WhatsApp, Instagram, TikTok y más, o de una app inventada) para hacer memes, como imagen o como video.

**Web:** https://jansendev.github.io/funny-notis-web/

## Contenido

- `index.html`, `estilos.css`: la página (sin dependencias externas, modo claro y oscuro).
- `app.js`: muestra la versión, el tamaño y la fecha del último release (API pública de GitHub).
- `img/`: icono, pantallas de bloqueo hechas con la app (en 9:16), capturas de la app, video de muestra e imagen para compartir en redes.

## Descargas

Se publican en los [releases](https://github.com/JansenDev/funny-notis-web/releases) de este repositorio, siempre con el mismo nombre: `FunnyNotis.apk`.

Los botones apuntan a `releases/latest/download/FunnyNotis.apk`, así que siempre descargan lo último.

Los releases llegan solos: cada vez que el repositorio de la app recibe cambios en `main`, su pipeline compila el APK firmado, crea la versión y copia aquí el archivo.
