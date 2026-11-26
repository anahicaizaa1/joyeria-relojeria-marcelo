## 2026-11-05 · Prompt 01 · Identidad
- Archivos: `src/styles/global.css`, `src/components/ui/Contenedor.astro`, `src/datos/sitio.ts`
- Qué cambió: Se configuraron los tokens de la marca (colores #F9F8F5, #F2EFE9, #0C1824, #1E252D, #C5A059, #14273E, #FFFFFF), fuentes locales Cormorant Garamond y Montserrat con @font-face, esquinas rectas (0px), borde de 1px, sombra suave, ancho máximo max-w-5xl, y los datos globales del sitio (nombre, descripción, correo, pie, tipo de menú "barra", encabezado fijo y rutas del menú) correspondientes al brief.
## 2026-11-05 · Prompt 02 · Marco
- Archivos: `src/datos/sitio.ts`, `src/components/Encabezado.astro`, `src/pages/index.astro`, `src/pages/nuestra-historia.astro`, `src/pages/catalogo.astro`, `src/pages/servicios.astro`, `src/pages/contacto.astro`
- Qué cambió: Se configuró el encabezado fijo y centrado estilo Cartier con amplio espaciado entre letras y menú siempre visible tipo "barra"; se eliminaron las secciones de ejemplo en `index.astro` y se crearon las páginas base vacías correspondientes al mapa del sitio (`/nuestra-historia`, `/catalogo`, `/servicios`, `/contacto`).
## 2026-11-05 · Ajuste Logo · Encabezado
- Archivos: `src/components/Encabezado.astro`
- Qué cambió: Se sustituyó el texto tipográfico del encabezado por el archivo de imagen `pack/logos/Logotipo joyería Marcelo.png` mediante `<Image />` con `alt="JOYERIA Y RELOJERIA MARCELO"`, manteniéndose centrado y dentro del menú fijo.
## 2026-11-05 · Ajuste Tamaño Logo · Encabezado
- Archivos: `src/components/Encabezado.astro`
- Qué cambió: Se incrementó la escala del logotipo en el encabezado (de h-12/sm:h-14 a h-16/sm:h-20/md:h-24 con ancho máximo proporcional hasta 400px) para otorgarle mayor visibilidad y presencia central prominente.
## 2026-11-05 · Actualización Fuentes · global.css
- Archivos: `src/styles/global.css`
- Qué cambió: Se actualizaron las rutas y formatos de @font-face para apuntar a los archivos `.ttf` reales en `pack/fuentes/` (`CormorantGaramond-Regular.ttf`, `CormorantGaramond-Semibold.ttf`, `CormorantGaramond-Bold.ttf`, `Montserrat-Light.ttf`, `Montserrat-Regular.ttf`, `Montserrat-Medium.ttf`) con formato `truetype`.
## 2026-11-05 · Prompt 04 · Inicio · Categorías Rápidas
- Archivos: `src/components/inicio/CategoriasRapidas.astro`, `src/pages/index.astro`
- Qué cambió: Se creó el componente `CategoriasRapidas.astro` aplicando la referencia 2a (miniaturas circulares interactivas con foto y texto inferior) con las categorías Anillos, Dijes, Aretes y Aros de matrimonio usando las imágenes locales `anillos.jpg`, `dije.jpg`, `aretes.jpg` y `aros de matrimonio.jpg`. Se integró la sección en `index.astro` inmediatamente después del Hero.
## 2026-11-05 · Prompt 06 · Inicio · A Medida
- Archivos: `src/components/inicio/AMedida.astro`, `src/pages/index.astro`
- Qué cambió: Se creó el componente `AMedida.astro` con la tarjeta destacada en `bg-superficie` con borde y sombra de marca, que ubica el título "Diseña tu joya a medida", la descripción y el botón "AGENDAR UNA CITA &rarr;" apuntando a `/contacto` a la izquierda, y la imagen `personalizado.png` con `alt="agendar ccita"` a la derecha (apilados verticalmente en pantallas móviles). Se integró la sección en `index.astro`.
## 2026-11-05 · Prompt 07 · Inicio · Reseñas & Garantía
- Archivos: `src/components/inicio/ResenasGarantia.astro`, `src/pages/index.astro`
- Qué cambió: Se creó el componente `ResenasGarantia.astro` con cabecera de calificación de Google (5.0 estrellas), 3 tarjetas de testimonios reales de clientes con avatar superior flotante (Anahí Caiza, Jacqueline Barriga y Óscar Paredes), y el bloque central de respaldo con "NUESTRA PROMESA", título "Garantía de autenticidad y excelencia" y texto descriptivo con la garantía de 30 días de retorno y ajuste. Se colocó antes de la sección `AMedida` en `index.astro`.
## 2026-11-10 · Prompt 08 · Nuestra Historia · Cabecera Panorámica
- Archivos: `src/components/nuestra-historia/CabeceraEditorial.astro`
- Qué cambió: Se rediseñó la cabecera editorial al formato panorámico de la captura: línea dorada con etiqueta "NUESTRA HISTORIA", título H1 "El Oficio de la Orfebrería" y la imagen `personalizado.png` posicionada a la derecha con un degradado que se funde con el fondo cálido.
## 2026-11-10 · Prompt 10 · Nuestra Historia · Proceso Orfebre
- Archivos: `src/components/nuestra-historia/ProcesoOrfebre.astro`, `src/pages/nuestra-historia.astro`
- Qué cambió: Se creó el componente `ProcesoOrfebre.astro` con el texto de fundición y forja en metales nobles (oro y plata 625 legítima) ubicado en la parte superior y la imagen `Joyería Marcelo_ Arte y Fuego.png` colocada debajo a lo ancho del contenedor; se corrigieron las rutas de importación en `nuestra-historia.astro`.
## 2026-11-10 · Activación Interactiva Mega Menú · Encabezado
- Archivos: `src/components/Encabezado.astro`
- Qué cambió: Se reemplazó el selector CSS con soporte de eventos nativos en JavaScript (`mouseenter`/`mouseleave` con temporizador de tolerancia de 150ms) para garantizar la apertura y permanencia del Mega Menú al pasar el cursor sobre "CATÁLOGO" tanto en la barra como dentro del panel desplegable, activando a su vez el fondo blanco y contraste del encabezado en cualquier página.
## 2026-11-10 · Cabecera Panorámica Catálogo · CabeceraColeccion
- Archivos: `src/components/catalogo/CabeceraColeccion.astro`
- Qué cambió: Se rediseñó la cabecera de la página de Catálogo para replicar exactamente el estilo panorámico de Nuestra Historia, integrando la imagen `catalogoportada.jpg` a la derecha con degradado fundido y el H1 "Catálogo" con línea dorada y descripción a la izquierda.
## 2026-11-10 · Prompt 13 · Catálogo · Hub Selector y Productos
- Archivos: `src/components/catalogo/HubSelectorProductos.astro`, `src/pages/catalogo.astro`
- Qué cambió: Se construyó la sección central del catálogo incorporando: 1) Barra rápida superior de categorías con miniaturas circulares (Pandora 2a), 2) Panel lateral izquierdo de filtros técnicos (ordenación por precio, material, engaste y rango) (Cartier 1b), y 3) Cuadrícula simétrica de 9 productos en formato cuadrado (`aspect-square` con `object-contain`), con nombre, corazón de favoritos, precio y botón de consulta directa hacia `/contacto` utilizando las imágenes locales especificadas.
## 2026-11-11 · Prompt 14 · Catálogo · Banner Asesoría
- Archivos: `src/components/catalogo/BannerAsesoria.astro`, `src/pages/catalogo.astro`
- Qué cambió: Se creó la sección `BannerAsesoria.astro` como franja horizontal destacada en `bg-superficie` con borde y sombra de marca, que incluye la etiqueta "ATENCIÓN PERSONALIZADA", el título "¿Buscas una pieza única o un diseño especial?", descripción de acompañamiento orfebre y botón "SOLICITAR ASESORÍA &rarr;" enlazado hacia `/contacto`. Se integró como cierre en `catalogo.astro`.
## 2026-11-11 · Prompt 15 · Servicios · Encabezado Panorámico
- Archivos: `src/components/servicios/EncabezadoServicios.astro`, `src/pages/servicios.astro`
- Qué cambió: Se creó el componente `EncabezadoServicios.astro` con el diseño panorámico unificado de las páginas interiores: etiqueta con línea dorada "SERVICIOS Y CUIDADO", H1 "Servicios Especializados y Cuidado para tus Piezas", texto descriptivo y la imagen local `Servicios.jpg` posicionada a la derecha con degradado hacia el fondo cálido. Se integró como primera sección en `servicios.astro`.
## 2026-11-11 · Prompts 18 a 21 · Cierre de Servicios y Página de Contacto Completa
- Archivos: `src/components/servicios/CitaContacto.astro`, `src/pages/servicios.astro`, `src/components/contacto/CabeceraContacto.astro`, `src/components/contacto/FormularioCitas.astro`, `src/components/contacto/DatosLocalMapa.astro`, `src/pages/contacto.astro`
- Qué cambió:
  1. Se agregó la sección `CitaContacto.astro` al pie de Servicios con el botón CTA "AGENDAR EN TALLER &rarr;".
  2. Se creó la cabecera panorámica `CabeceraContacto.astro` con H1 "Estamos aquí para ayudarte".
  3. Se construyó el formulario interactivo `FormularioCitas.astro` con campos de nombre, correo, teléfono, selector de servicio, fecha y mensaje.
  4. Se implementó `DatosLocalMapa.astro` con dirección oficial, teléfono, enlace a Google Maps, botón directo de WhatsApp (+593 995091288), horarios del taller y mapa interactivo embebido.
  5. Se estructuró `contacto.astro` con disposición a dos columnas (7/5 en computadora, apilado en celular).
  ## 2026-11-12 · Selector de Tallas Interactivo y Tono Artesanal · Catálogo
- Archivos: `src/components/catalogo/HubSelectorProductos.astro`
- Qué cambió: Se reemplazó el texto estático de tallas por botones interactivos clicables (tallas 5 a 10, longitudes o broches) que resaltan la opción seleccionada y la adjuntan automáticamente al mensaje de WhatsApp de compra; se humanizó la redacción técnica sustituyendo descripciones impersonales por detalles del taller ("Metal y pureza", "Engaste y piedras", "Tiempo en taller").
## 2026-11-12 · Humanización y Realismo de Taller · Servicios
- Archivos: `src/components/servicios/TallerRelojeria.astro`, `src/components/servicios/GuiaCuidado.astro`, `src/components/servicios/DudasTaller.astro`, `src/pages/servicios.astro`
- Qué cambió:
  1. Se reescribió `TallerRelojeria.astro` con lenguaje directo de mostrador (tiempos reales, diagnóstico sin costo, pesaje frente al cliente en balanza digital y tarjetas cuadradas con enlace de consulta WhatsApp).
  2. Se adaptó `GuiaCuidado.astro` con consejos prácticos de orfebre (el truco del cepillo suave, vapor caliente en relojes, garras que enganchan tela).
  3. Se creó el nuevo componente `DudasTaller.astro` con preguntas frecuentes auténticas (fundir oro viejo roto, tiempos de ajuste, garantías y seguridad de las piezas).
  4. Se integró la nueva sección a `servicios.astro`.
  ## 2026-11-12 · Carrusel Vertical Interactivo · GuiaCuidado.astro
- Archivos: `src/components/servicios/GuiaCuidado.astro`
- Qué cambió: Se transformó la cuadrícula estática de 4 consejos en un elegante carrusel vertical deslizante con foto a la izquierda y texto a la derecha; incluye botones de flechas verticales (▲/▼), contador de consejos (01/04), avance automático cada 5 segundos con pausa al pasar el cursor (hover), y el texto del tip en color azul marino profundo `text-texto` (#0C1824).
## 2026-11-12 · Botón de Favoritos y Panel Deslizable · Encabezado
- Archivos: `src/components/Encabezado.astro`
- Qué cambió: Se agregó un botón flotante con ícono de corazón y contador numérico en la barra de navegación; al hacer clic se abre un panel lateral deslizante (drawer) que almacena y muestra en tiempo real las joyas que el usuario guarda como favoritas desde el catálogo con persistencia en `localStorage`, opción de vaciar la lista y botón de consulta por WhatsApp para cada pieza guardada.
## 2026-11-12 · Favicon y Corrección de Comentario JSX
- Archivos: `src/layouts/Layout.astro`, `src/components/catalogo/HubSelectorProductos.astro`
- Qué cambió: Se configuró el favicon `<link rel="icon" type="image/png" href="/favicon.png" />` en `Layout.astro` para mostrar el logo en la pestaña del navegador; se corrigió el cierre de comentario JSX en `HubSelectorProductos.astro` resolviendo el error de "multiline comment".