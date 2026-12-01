# David López Félix · Sala azul / luz ámbar

Portafolio cinematográfico estático con Astro y TypeScript. Inicio, Obra, Perfil, Contacto y seis fichas generan HTML independiente bajo `/david-lopez-felix-portfolio/`.

Sitio: https://valenfelix.github.io/david-lopez-felix-portfolio/

## Desarrollo

Requiere Node.js 24 o posterior. Ejecuta `npm ci`, `npm run dev`, `npm run check`, `npm test`, `npm run build` y `npm run preview`.

La base se configura en `astro.config.mjs`. `SITE_BASE=/` permite otra raíz, pero el despliegue oficial mantiene el prefijo del repositorio. Todas las rutas pasan por `localPath`.

## Dirección y contenido

EB Garamond y Manrope autoalojadas; azul tinta, marfil y acentos naranja. La portada utiliza un montaje silencioso de doce segundos a partir de películas suministradas. La selección editorial de tres obras es independiente del orden de los originales. Obra contiene seis portadas auténticas distintas. La apertura conserva su diseño y dura 3,5 segundos: 0,3 de presentación y 3,2 de apertura de máscara. Se completa mediante el evento de fin de animación, independientemente de la carga del póster; su seguridad excepcional es de 5,5 segundos. Se puede omitir desde el principio, aparece una vez por sesión y muestra la página inmediatamente con movimiento reducido. La navegación funciona sin JavaScript. Los enlaces utilizan texto y subrayados, sin flechas ni símbolos personalizados de reproducción.

`src/data/portfolio.ts` centraliza la biografía suministrada para el perfil, los títulos, estado editorial, duración, créditos comprobados, imágenes, reproductores y contacto. Los títulos pendientes llevan una nota editorial en su ficha. Los roles publicados se comprobaron en créditos de los originales o fueron confirmados por David; los años y sinopsis desconocidos permanecen vacíos.

Los títulos editoriales utilizan EB Garamond 500, la misma fuente del nombre aprobado en portada. Su representación original se conserva; los demás títulos cargan subconjuntos Latin y Latin-ext completos. Solo `люθρonske々` emplea Noto Serif con respaldo Noto Serif JP para el símbolo final. Estas fuentes se autoalojan. Los títulos confirmados `Martés` (Dirección y guion) y `люθρonske々` conservan respectivamente los slugs `tallas` y `pieza-audiovisual`, y todos sus medios originales asociados.

Perfil utiliza la variante `compactFooter` del layout: mantiene el contacto principal y el pie básico sin duplicar la invitación de contacto. Inicio conserva las dos líneas del enlace «Ver toda la obra», pero omite el borde superior redundante de su footer. La portada no muestra una barra inferior de controles; la opción secundaria «Movimiento» en escritorio y el menú móvil permiten pausar y reanudar el fondo, con teclado y restauración de foco. La pausa elegida por la persona prevalece al salir y volver al área visible.

La fotografía real conserva identidad y composición. Se redimensionó y comprimió a WebP sin IA generativa ni retoque facial. Los fotogramas conservan el color del material suministrado.

## Contacto

Instagram: https://www.instagram.com/david.lf12/ . El correo personal es `davidlf1207@gmail.com`. `profile.email` y `emailProvisional: false` en `src/data/portfolio.ts` activan el enlace `mailto:` en Perfil, Contacto y el pie.

## Medios

Los originales están fuera del repositorio y no se modifican. Se permiten únicamente derivados web en `public/media/`, sin Git LFS. Los manifiestos públicos contienen rutas relativas, tamaños, duraciones y procedencia temporal de fotogramas, sin rutas locales privadas, cookies ni inventarios de Drive.

Las seis películas completas están integradas: cinco MP4 (Azul, Comezón, Mujer muñeca, Martés y люθρonske々) y Doble mediante HLS de vídeo bajo demanda. Doble conserva sus 30:41 con 307 segmentos de unos seis segundos: se solicitan progresivamente al reproducir y al buscar. El fragmento MP4 de 30 s permanece como alternativa explícita si HLS no es compatible o falla. Nunca se presenta ese fragmento como película completa.

Los MP4 usan H.264, AAC, píxeles compatibles y faststart; conservan proporción y cadencia. Las películas no se solicitan hasta pulsar reproducir. Solo se activa un preview decorativo a la vez. Hero y previews no tienen audio; se pausan fuera de pantalla o con la pestaña oculta. El reproductor nativo admite pausa, búsqueda, volumen y pantalla completa, y libera el medio al cerrar.

El modelo también admite fuentes públicas de YouTube, Vimeo o Drive, y HLS local con carga diferida de hls.js. La fuente externa debe comprobarse sin iniciar sesión antes de activarla. No se inventan enlaces. Un fallo muestra una alternativa claramente identificada, no una reproducción supuestamente verificada.

## Publicación

Settings → Pages → GitHub Actions. El workflow `Publish portfolio` se ejecuta manualmente desde Actions. Realiza `npm ci`, comprobaciones, pruebas, build y despliegue. Un push por sí solo no publica. Verifica el SHA del run y vuelve a abrir la URL oficial después de cada despliegue.

GitHub Pages limita el sitio a 1 GB y aplica un límite flexible de transferencia de 100 GB/mes; los archivos Git normales deben ser menores de 100 MiB. Se adopta margen inferior a 90 MiB por archivo. Consulta los límites actuales: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits . Este portafolio no usa Git LFS. Ante crecimiento de tráfico, migra las fuentes completas a alojamiento audiovisual externo.

## Revisión

`VERIFICACION.md` registra qué se ha comprobado realmente. Las capturas y los informes completos se conservan en `qa-local/`, excluido de Git. Las licencias de fuentes están en `public/fonts/`. Los materiales audiovisuales mantienen los derechos de sus titulares.
