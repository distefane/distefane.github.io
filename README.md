# Multinegocios Creativos S.A. — Propuesta 01 · Identidad MCSA

Sitio estático multipágina construido con HTML, CSS y JavaScript puro. Sin dependencias, compilación ni CDN. Todas las rutas son relativas y funcionan en un repositorio de GitHub Pages.

## Publicar
1. Descomprime el ZIP y sube **el contenido** de la carpeta (index.html, demás HTML, CSS, JS y assets/) a la raíz de tu repositorio.
2. En GitHub abre Settings → Pages → Build and deployment → Deploy from a branch.
3. Selecciona la rama que contiene los archivos (por ejemplo main) y / (root). Guarda.
4. Abre la URL que GitHub Pages muestre cuando termine el despliegue.

Para probar localmente, abre index.html o ejecuta `python -m http.server 8000` desde la carpeta y visita http://localhost:8000.

## Estructura
- `index.html`: portada y navegación hacia el portafolio.
- `hospedaje.html`: cinco propiedades y enlaces Airbnb del documento maestro.
- `comercial.html`: cinco espacios, filtros, comparación de superficies y consulta preseleccionada.
- `proyectos.html`: ocho apartamentos previstos para 2027 y formulario de suscripción.
- `contacto.html`: filosofía, formulario de consulta y contacto.
- `styles.css`: sistema visual, variables de color, responsive y accesibilidad.
- `script.js`: navegación móvil, portada interactiva, filtros, formularios y enlaces configurables.
- `config.js`: datos de contacto, redes y endpoints públicos.
- `assets/`: ilustraciones conceptuales SVG originales, logo oficial, emblema y favicon derivados del archivo proporcionado.

## Pendientes antes de publicación comercial
- Logo oficial incorporado en todas las páginas. La cabecera usa un recorte del emblema original y el pie de página usa el logo completo. La paleta grafito, champán, acero y marfil se inspira en los colores del logo; no se recibió un manual de marca oficial.
- Reemplaza las ilustraciones SVG por fotos reales autorizadas; cambia sus textos alternativos y elimina las etiquetas de ilustración solo cuando corresponda. Los nombres visibles de los alojamientos se deducen de las URL aportadas, confirmar denominaciones oficiales, amenidades, ubicaciones y disponibilidad. No se inventaron precios, direcciones ni características técnicas particulares. Los enlaces Airbnb se copiaron del documento, no se verificó disponibilidad.
- Completa `config.js` con número WhatsApp internacional (sin +), URLs de redes y servicios de formularios. Mientras no existan endpoints, los formularios validan campos pero no transmiten ni almacenan datos. El botón flotante lleva a contacto hasta configurar WhatsApp. Los endpoints deben aceptar POST JSON y CORS desde el dominio GitHub Pages, devolver HTTP 2xx solo cuando la solicitud se haya recibido correctamente y gestionar seguridad/consentimiento/antispam del lado servidor. No pongas API keys privadas en este repositorio público. Ajusta la política de privacidad antes de activar envíos.
- Agrega fichas técnicas, planos y especificaciones reales de los espacios comerciales cuando estén disponibles.

La propuesta adapta el texto maestro a una lectura web más breve. Cada página tiene su propio título y descripción SEO. No usa un backend ni hace reservas internas.
