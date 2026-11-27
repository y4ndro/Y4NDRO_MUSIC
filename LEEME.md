# Y4NDRO Producciones — sitio web

## Publicar
1. Descomprime el ZIP y sube **el contenido** de la carpeta al repositorio GitHub (no el ZIP).
2. En Vercel, crea un proyecto e importa ese repositorio.
3. Elige Other como framework. El archivo vercel.json establece el comando de construcción `npm run build` y el directorio de salida `dist`.
4. Despliega. El sitio es estático y no necesita una base de datos.
5. Hobby es solo para uso personal/no comercial; para vender servicios usa Pro u otro alojamiento que permita uso comercial.

## Agregar canciones
En tu repositorio GitHub abre audio/, pulsa Add file > Upload files, sube MP3 (preferentemente comprimidos) y confirma con Commit changes. El nombre de cada archivo será el título visible. El sitio se recompila automáticamente e incluye los nuevos reproductores. Si quieres ordenar las canciones, empieza el nombre con 01, 02, 03, etc. Para quitar una pista, elimina su archivo del repositorio. Usa clips que tengas derecho a publicar. No hay panel privado ni subida directa desde la página pública.

## Editar
- index.html: textos, contacto y tarifas individuales.
- style.css: colores y diseño.
- script.js: número de WhatsApp y paquetes.
- assets/: imagen de estudio y catálogo PDF.
- audio/: tus archivos de música.

El número y redes se tomaron del PDF original. Verifica que sigan vigentes antes de publicar. El sitio no cobra pagos ni procesa formularios; los prospectos te escriben por WhatsApp.

## Vista previa local
Con Node.js instalado: abre una terminal en la carpeta, ejecuta `npm run build` y luego `python3 -m http.server 8000 --directory dist`. Visita http://localhost:8000. También puedes abrir index.html directamente para ver el diseño inicial.
