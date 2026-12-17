# MCSA · Propuesta 01 / edición oscura

Sitio estático, sin frameworks. Publicar los archivos de esta carpeta en la raíz del repositorio de GitHub Pages (Settings → Pages → Deploy from a branch → main / root).

## Fotografías

Conserva las fotografías que ya tienes en `assets/` al actualizar el sitio. El ZIP contiene el logo oficial, pero no las fotografías de los apartamentos: solo se recibió una captura de sus nombres.

El sitio busca automáticamente JPG, JPEG, PNG, WebP y AVIF (también extensiones en mayúsculas). Los nombres base, respetando mayúsculas y minúsculas, son:

| Archivo (nombre base) | Anuncio Airbnb |
| --- | --- |
| meraki1 | meraki101802 |
| meraki2 | meraki101902 |
| meraki3 | meraki101405 |
| brunello | brunello1004 |
| shift | shift611d |

Se asumió que los tres Meraki siguen el orden del documento maestro. Verificar correspondencia antes de publicar. Si las rutas o extensiones difieren, editar `photos` en `config.js`, por ejemplo `meraki1: 'assets/meraki1.jpg'`. Si no se encuentra un archivo válido, se muestra un espacio neutro con el nombre del alojamiento, nunca una foto inventada.

La portada permite recorrer las cinco propiedades; la página de hospedaje permite filtrar por edificio. Para espacios comerciales y proyectos se usa información tipográfica sin fotos de referencia ficticias.

## Contacto

En `config.js` configurar `whatsapp` (código de país y número, sin símbolos), URLs de redes y endpoints HTTPS de formularios. El modo demostración no envía datos. No incluir claves privadas. Los endpoints deben aceptar POST JSON y permitir CORS para el dominio de GitHub Pages.

## Archivos

- index.html, hospedaje.html, comercial.html, proyectos.html, contacto.html
- styles.css, script.js, config.js
- assets/ (logo, emblema, favicon y tus fotos)
