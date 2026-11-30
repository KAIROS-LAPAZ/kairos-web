# Kairós La Paz — primera versión visual

Frontend local en React + Vite. No tiene API ni base de datos. Las cuentas, inscripciones y pagos son únicamente explicaciones visuales, sin captura ni envío de datos.

## Ejecutar en VS Code

```powershell
cd kairos-web
npm install
npm run dev
```

Abre la dirección local que imprima Vite. Para generar la versión de producción: `npm run build`.

## Archivos

- `src/main.jsx`: punto de entrada de React (sólo monta la página).
- `src/App.jsx`: secciones e interacciones de la página.
- `src/content.js`: preguntas frecuentes.
- `src/gallery.json`: lista generada de las 70 fotografías de la galería.
- `src/style.css`: identidad visual, diseños responsive y animaciones. Respeta la preferencia de movimiento reducido.
- `public/images`: copias optimizadas de las fotografías originales; los originales se conservan.

La galería está en `/galeria`, accesible desde el menú superior; no aparece en el inicio. Admite ampliación y navegación con flechas del teclado; Escape cierra las ventanas. Para alojar el sitio, configura las rutas de la aplicación para servir `index.html` también en `/galeria`.

## Cambiar las fotografías

Agrega las fotos a `../images_kairos/imagenes_galeria`. Al ejecutar `npm run sync:gallery`, `scripts/sync-gallery.mjs` copia todas las imágenes a `public/images/galeria` y actualiza `src/gallery.json`. También puedes ejecutar `npm run sync:gallery` y recargar la página si agregas fotos con el servidor abierto. Los originales se conservan.

- Campamentos (antes `camp.webp`): `kampa3lapaz.jpg`.
- Comunidad (antes `community.webp`): `comunidadog.jpg`.
- `gathering` no se usaba en la página; su reemplazo es `public/images/gathering.jpg`, desde `kampasnajo.jpg`, también presente en la galería.
- Portada: `../images_kairos/imagen_inicio.jpg`, copiada sin compresión adicional a `public/images/hero-original.jpg`.
- Los lugares donde se muestran las imágenes se editan en `src/App.jsx`.

Paleta del manual: azul #002E63, verde #00BF63, verde oscuro #006647, naranja #F56600, amarillo #FEDD00. Tipografía: Poppins / Roboto (Google Fonts; con alternativas del sistema si no hay conexión).

Próxima etapa: conectar el contenido con la API Python, registro por WhatsApp y Mercado Pago cuando se autorice esa implementación.

## Rendimiento de la galería

La sincronización genera miniaturas WebP de 800 × 800 y versiones de hasta 1920 píxeles para ampliar. Los originales se conservan en `images_kairos`; las copias de la galería en `public` están reducidas. Se reutilizan las conversiones mientras no cambie el original o el script. La página muestra 20 fotos por tanda, con carga diferida y el botón «Ver más fotos».

El menú contextual y el arrastre están desactivados en las fotos de la galería. Esto únicamente dificulta la descarga casual: las imágenes públicas siguen siendo accesibles y se pueden capturar. Para controlar quién puede ver fotos privadas sería necesario implementar autenticación y almacenamiento con acceso restringido.

## GitHub y Netlify

El repositorio funciona por sí solo con las imágenes preparadas en `public` y la lista `src/gallery.json`. `npm run dev` y `npm run build` no necesitan la carpeta externa de originales. Solo `npm run sync:gallery` la necesita para actualizar las fotos; después incluye las imágenes y la lista actualizadas en el siguiente commit.

En Netlify importa este repositorio y selecciona la rama `main`. La configuración `netlify.toml` establece Node 22, el comando `npm run build`, la carpeta de publicación `dist` y la ruta de respaldo para `/galeria`. No se requieren variables de entorno.

Para instalar las versiones registradas: `npm ci`. Para compilar: `npm run build`.
