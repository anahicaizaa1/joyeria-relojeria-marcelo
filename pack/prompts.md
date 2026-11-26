
Archivo: prompts.md
# Prompts

## Prompt 01 · Identidad · Configuración global de estilos y diseño
**Tarea:** Configurar las variables de color, tipografía con @font-face, grosor de borde, sombra, esquina y animación en Tailwind y CSS global.
**Datos:** brief, secciones 3 (Paleta de color), 4 (Tipografías), 5 (Forma) y 6 (Animación).
**Pega estos archivos (versión actual, con su ruta):**
- `src/styles/global.css`
- `src/components/ui/Contenedor.astro`
- `src/datos/sitio.ts`
**Devuélveme completos:**
- `src/styles/global.css` (REEMPLAZA)
- `src/components/ui/Contenedor.astro` (REEMPLAZA)
- `src/datos/sitio.ts` (REEMPLAZA)
**Borrar:** nada
**Terminado cuando:**
- Se visualizan los colores de fondo (#F9F8F5), superficie (#F2EFE9), texto (#0C1824) y marca (#14273E) correctamente en el navegador.
- Los contenedores aplican el ancho máximo `max-w-5xl`, bordes de 1px y esquinas rectas (`0px`).
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 02 · Marco · Navegación, pie de página y estructura de rutas
**Tarea:** Configurar los metadatos globales del sitio, el menú centrado fijo con sticky header, el pie de página con datos de contacto y crear las 5 páginas vacías del sitio.
**Datos:** brief, secciones 1 (Marca), 7 (Logo y menú), 8 (Mapa del sitio), 10 (Contacto y pie de página) y referencias 1a.
**Pega estos archivos (versión actual, con su ruta):**
- `src/datos/sitio.ts`
- `src/pages/index.astro`
- `src/components/Encabezado.astro`
**Devuélveme completos:**
- `src/datos/sitio.ts` (REEMPLAZA)
- `src/pages/index.astro` (REEMPLAZA)
- `src/pages/nuestra-historia.astro` (NUEVO)
- `src/pages/catalogo.astro` (NUEVO)
- `src/pages/servicios.astro` (NUEVO)
- `src/pages/contacto.astro` (NUEVO)
- `src/components/Encabezado.astro` (REEMPLAZA)
**Borrar:**
- `src/components/inicio/Portada.astro`
- `src/components/inicio/Comprobacion.astro`
- `src/components/inicio/Pasos.astro`
**Terminado cuando:**
- El encabezado permanece fijo arriba al hacer scroll y muestra navegación con logo centrado estilo joyería de lujo.
- Las rutas `/`, `/nuestra-historia`, `/catalogo`, `/servicios` y `/contacto` cargan sin error 404.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 03 · Inicio · Sección Hero Banner
**Tarea:** Crear la sección principal de bienvenida con el título H1, texto descriptivo, botón de llamada a la acción e imagen destacada.
**Datos:** brief, sección 9, Página Inicio, Sección Hero Banner.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/Hero.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: texto e imagen apilados verticalmente; computadora: dos columnas 50/50, bloque de texto a la izquierda con subtítulo superior, título H1, párrafo y botón CTA, imagen fotográfica de modelo a la derecha.
**Referencia:** ninguna
**Terminado cuando:**
- El título H1 "Joyas y Relojes con Historia" y el párrafo se leen nítidamente con la tipografía designada.
- El botón "Ver Colección" enlaza a `/catalogo`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 04 · Inicio · Sección Categorías Rápidas
**Tarea:** Crear la barra interactiva de navegación rápida por tipos de joya con miniaturas circulares.
**Datos:** brief, sección 9, Página Inicio, Sección Categorías Rápidas.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/CategoriasRapidas.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: fila horizontal de botones con íconos circulares; computadora: fila horizontal centrada con cinco íconos circulares con fotografía de producto y etiqueta de texto debajo.
**Referencia:** detalle 2a (fila horizontal de miniaturas circulares que filtran por categoría).
**Terminado cuando:**
- Se visualizan las 5 categorías circulares (Anillos, Cadenas, Dijes, Aretes, Relojes) alineadas horizontalmente.
- Cada elemento muestra su etiqueta de texto correspondiente.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 05 · Inicio · Sección Destacados
**Tarea:** Construir la cuadrícula de 4 tarjetas de productos destacados con imágenes en primer plano y en uso real.
**Datos:** brief, sección 9, Página Inicio, Sección Destacados (Tendencias).
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/Destacados.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: cuadrícula de 2 columnas con tarjetas de productos; computadora: encabezado con etiqueta y título a la izquierda con enlace "VER TODO" a la derecha, seguido de una cuadrícula simétrica de 4 columnas compuesta por tarjetas con fotografía de producto, nombre y precio.
**Referencia:** detalle 2b (cuadrícula simétrica de 4 columnas con tarjetas de producto combinando pieza aislada y uso en piel).
**Terminado cuando:**
- Se muestran los 4 productos destacados con su nombre y precio correspondiente.
- El botón "VER TODO" redirige a `/catalogo`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 06 · Inicio · Sección A Medida
**Tarea:** Crear el bloque promocional destacado para el servicio de personalización y diseño de joyas a medida.
**Datos:** brief, sección 9, Página Inicio, Sección A Medida (Personalización).
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/AMedida.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: tarjeta contenedor apilada verticalmente con texto arriba e imagen debajo; computadora: bloque contenedor horizontal con tarjeta que ubica texto y botón CTA a la izquierda y fotografía de anillos/proceso artesanal a la derecha.
**Referencia:** ninguna
**Terminado cuando:**
- Se visualiza el contenedor destacado con título, descripción y botón "AGENDAR UNA CITA".
- El botón enlaza hacia la página `/contacto`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 07 · Inicio · Sección Reseñas & Garantía
**Tarea:** Implementar el bloque final de garantía de calidad y respaldo de marca en la página de inicio.
**Datos:** brief, sección 9, Página Inicio, Sección Reseñas & Garantía.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/ResenasGarantia.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: bloque centrado apilado; computadora: contenedor centrado con mensaje de garantía y respaldo del taller.
**Referencia:** ninguna
**Terminado cuando:**
- La sección se inserta antes del pie de página con espaciado equilibrado.
- Se integra armoniosamente con la paleta de colores del brief.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 08 · Nuestra Historia · Sección Cabecera Editorial
**Tarea:** Crear la cabecera editorial con el título principal H1 de la página de historia y fotografía de taller orfebre.
**Datos:** brief, sección 9, Página Nuestra Historia, Sección Cabecera Editorial.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/nuestra-historia.astro`
**Devuélveme completos:**
- `src/components/nuestra-historia/CabeceraEditorial.astro` (NUEVO)
- `src/pages/nuestra-historia.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título, párrafo e imagen apilados; computadora: disposición editorial de dos columnas asimétricas con título principal H1 y texto a la izquierda y fotografía destacada del taller a la derecha.
**Referencia:** ninguna
**Terminado cuando:**
- Se presenta el H1 "El Oficio de la Orfebrería" junto al texto de trayectoria.
- La maquetación refleja un estilo editorial sobrio de alta gama.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 09 · Nuestra Historia · Sección Crónica & Valores
**Tarea:** Construir la sección narrativa sobre el origen familiar y la tradición artesanal del taller.
**Datos:** brief, sección 9, Página Nuestra Historia, Sección Crónica & Valores.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/nuestra-historia.astro`
**Devuélveme completos:**
- `src/components/nuestra-historia/CronicaValores.astro` (NUEVO)
- `src/pages/nuestra-historia.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: imagen y texto apilados; computadora: dos columnas, fotografía de mesa de trabajo a la izquierda y bloque de texto narrativo a la derecha.
**Referencia:** ninguna
**Terminado cuando:**
- El texto sobre los más de 50 años de tradición familiar se renderiza de forma clara y legible.
- Las dos columnas se equilibran correctamente en pantallas grandes.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 10 · Nuestra Historia · Sección Proceso Orfebre
**Tarea:** Maquetar la sección sobre el trabajo manual, los materiales nobles (oro de 18k) y la selección de gemas.
**Datos:** brief, sección 9, Página Nuestra Historia, Sección Proceso Orfebre (Taller).
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/nuestra-historia.astro`
**Devuélveme completos:**
- `src/components/nuestra-historia/ProcesoOrfebre.astro` (NUEVO)
- `src/pages/nuestra-historia.astro` (REEMPLAZA)
**Borrar:** nada
**Disposi-ción:** celular: texto y fotografía apilados; computadora: bloque de texto a la izquierda con fotografías del proceso orfebre a la derecha.
**Referencia:** ninguna
**Terminado cuando:**
- El bloque destaca el título "La belleza en su forma más pura" y su contenido técnico/artesanal.
- La composición visual mantiene el espaciado y márgenes del sistema de diseño.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 11 · Nuestra Historia · Sección Compromiso de Calidad
**Tarea:** Implementar el bloque final de garantía de por vida y autenticidad de materiales.
**Datos:** brief, sección 9, Página Nuestra Historia, Sección Compromiso de Calidad.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/nuestra-historia.astro`
**Devuélveme completos:**
- `src/components/nuestra-historia/CompromisoCalidad.astro` (NUEVO)
- `src/pages/nuestra-historia.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: bloque centrado con marco sutil; computadora: banner centrado horizontal con borde fino de 1px, subtítulo "NUESTRA PROMESA", título y texto centrado.
**Referencia:** ninguna
**Terminado cuando:**
- Se visualiza el recuadro con borde fino de 1px en color champagne envejecido.
- El texto de promesa de autenticidad se lee centrado y ordenado.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 12 · Catálogo · Sección Cabecera Colección
**Tarea:** Crear la cabecera del catálogo general con el título principal de la sección y banner destacado lateral.
**Datos:** brief, sección 9, Página Catálogo, Sección Cabecera Colección.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/catalogo.astro`
**Devuélveme completos:**
- `src/components/catalogo/CabeceraColeccion.astro` (NUEVO)
- `src/pages/catalogo.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título de página centrado; computadora: título a la izquierda alineado con el contenido y banner promocional "Nueva Colección Nupcial" a la derecha.
**Referencia:** ninguna
**Terminado cuando:**
- Se renderiza el título "CATÁLOGO" con estilo tipográfico Cormorant Garamond.
- El banner lateral nupcial se sitúa a la derecha sin romper la cuadrícula.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 13 · Catálogo · Sección Hub Selector y Productos
**Tarea:** Construir el cuerpo central del catálogo con filtros técnicos laterales, selector rápido por miniaturas circulares y cuadrícula de productos.
**Datos:** brief, sección 9, Página Catálogo, Sección Hub Selector y Productos; y referencias 1b, 2a, 2b.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/catalogo.astro`
**Devuélveme completos:**
- `src/components/catalogo/HubSelectorProductos.astro` (NUEVO)
- `src/pages/catalogo.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: selector superior deslizable, botón desplegable de filtros y cuadrícula de 2 columnas de tarjetas de producto; computadora: columna lateral izquierda con panel de filtros y ordenación, cabecera de categoría con selector rápido horizontal, y cuadrícula principal de 4 columnas con tarjetas de productos.
**Referencia:** 1b (panel lateral de filtros y radio buttons de orden), 2a (miniaturas circulares) y 2b (cuadrícula de 4 columnas de productos).
**Terminado cuando:**
- La columna lateral muestra los grupos de filtros (Material, Engaste, Precio, Ordenación).
- La cuadrícula contiene tarjetas de piezas de muestra con nombre y precio.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 14 · Catálogo · Sección Banner Asesoría
**Tarea:** Maquetar la sección de cierre de catálogo ofreciendo atención personalizada para piezas a pedido.
**Datos:** brief, sección 9, Página Catálogo, Sección Banner Asesoría.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/catalogo.astro`
**Devuélveme completos:**
- `src/components/catalogo/BannerAsesoria.astro` (NUEVO)
- `src/pages/catalogo.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: banner vertical centrado; computadora: franja horizontal al final del catálogo para orientación personalizada.
**Referencia:** ninguna
**Terminado cuando:**
- El banner se ubica después de la cuadrícula de catálogo.
- Presenta enlace directo o botón de contacto para consultas.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 15 · Servicios · Sección Encabezado Servicios
**Tarea:** Crear la portada de la página de servicios con título descriptivo e imagen de relojería técnica.
**Datos:** brief, sección 9, Página Servicios y Cuidado, Sección Encabezado Servicios.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/servicios.astro`
**Devuélveme completos:**
- `src/components/servicios/EncabezadoServicios.astro` (NUEVO)
- `src/pages/servicios.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: texto e imagen apilados; computadora: dos columnas, texto explicativo a la izquierda y fotografía de relojería de alta gama a la derecha.
**Referencia:** ninguna
**Terminado cuando:**
- Se muestra el título principal "Servicios Especializados y Cuidado para tus Piezas".
- La distribución a dos columnas mantiene coherencia visual con las otras páginas interiores.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 16 · Servicios · Sección Taller & Relojería
**Tarea:** Maquetar la cuadrícula con los 4 servicios especializados del taller (Reparación, Mantenimiento, Grabado, Engaste).
**Datos:** brief, sección 9, Página Servicios y Cuidado, Sección Taller & Relojería (Reparaciones).
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/servicios.astro`
**Devuélveme completos:**
- `src/components/servicios/TallerRelojeria.astro` (NUEVO)
- `src/pages/servicios.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: 4 tarjetas apiladas verticalmente; computadora: fila de 4 columnas compuestas por tarjetas individuales con ícono, título, descripción y enlace de acción.
**Referencia:** ninguna
**Terminado cuando:**
- Se presentan las 4 tarjetas con su correspondiente icono, título y texto descriptivo.
- Cada tarjeta contiene el enlace "MÁS INFORMACIÓN" apuntando a `/contacto`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 17 · Servicios · Sección Guía de Cuidado
**Tarea:** Desarrollar el bloque informativo y didáctico de cuidado de joyas y relojes con tarjetas explicativas.
**Datos:** brief, sección 9, Página Servicios y Cuidado, Sección Guía de Cuidado de Joyas.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/servicios.astro`
**Devuélveme completos:**
- `src/components/servicios/GuiaCuidado.astro` (NUEVO)
- `src/pages/servicios.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: texto introductorio seguido de tarjetas apiladas en columna; computadora: dos columnas, a la izquierda bloque con subtítulo "GUÍA DE CUIDADO", título, texto y botón CTA; a la derecha cuadrícula de 4 tarjetas con fotografía, título y enlace.
**Referencia:** ninguna
**Terminado cuando:**
- Se aprecian los 4 consejos de mantenimiento (limpieza, humedad, almacenamiento, revisión).
- El botón "VER GUÍA COMPLETA" enlaza correctamente.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 18 · Servicios · Sección Cita y Contacto
**Tarea:** Construir la llamada a la acción horizontal final para agendar citas de diagnóstico o revisión en el taller.
**Datos:** brief, sección 9, Página Servicios y Cuidado, Sección Botón Cita/Contacto.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/servicios.astro`
**Devuélveme completos:**
- `src/components/servicios/CitaContacto.astro` (NUEVO)
- `src/pages/servicios.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: tarjeta centrada con texto y botón apilados; computadora: franja horizontal destacada con texto a la izquierda y botón de llamado a la acción a la derecha.
**Referencia:** ninguna
**Terminado cuando:**
- Se visualiza el banner "¿Necesitas una revisión o mantenimiento?".
- El botón "AGENDAR EN TALLER" redirige a `/contacto`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 19 · Contacto · Sección Cabecera de Página
**Tarea:** Crear la cabecera de la página de contacto con mensaje de bienvenida e imagen alusiva.
**Datos:** brief, sección 9, Página Contacto, Sección Cabecera de Página.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/contacto.astro`
**Devuélveme completos:**
- `src/components/contacto/CabeceraContacto.astro` (NUEVO)
- `src/pages/contacto.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: texto e imagen apilados verticalmente; computadora: dos columnas, a la izquierda subtítulo "CONTACTO", título y párrafo; a la derecha fotografía de detalle de relojería.
**Referencia:** ninguna
**Terminado cuando:**
- Se visualiza el H1 "Estamos aquí para ayudarte" y su párrafo introductorio.
- La maquetación encaja dentro del contenedor principal sin desbordes.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 20 · Contacto · Sección Formulario de Citas
**Tarea:** Desarrollar el formulario interactivo de agendamiento de citas con los campos requeridos.
**Datos:** brief, sección 9, Página Contacto, Sección Formulario de Citas.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/contacto.astro`
**Devuélveme completos:**
- `src/components/contacto/FormularioCitas.astro` (NUEVO)
- `src/pages/contacto.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: formulario apilado a ancho completo; computadora: columna izquierda del contenedor principal con campos ordenados y botón de envío al pie.
**Referencia:** ninguna
**Terminado cuando:**
- El formulario incluye inputs para nombre, correo, teléfono, selector de servicio, fecha y mensaje.
- El botón de envío "SOLICITAR CITA" utiliza el color de token `marca`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 21 · Contacto · Sección Datos de Local y Mapa Interactivo
**Tarea:** Implementar el bloque con dirección, teléfono, enlace de WhatsApp, horarios de atención y el mapa de ubicación.
**Datos:** brief, sección 9, Página Contacto, Sección Datos de Local & WhatsApp y Mapa Interactivo.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/contacto.astro`
**Devuélveme completos:**
- `src/components/contacto/DatosLocalMapa.astro` (NUEVO)
- `src/pages/contacto.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: datos de contacto, horarios y mapa apilados verticalmente debajo del formulario; computadora: columna derecha del contenedor principal que agrupa información de local, botón de WhatsApp, horarios de atención y contenedor de mapa interactivo integrado.
**Referencia:** ninguna
**Terminado cuando:**
- Se visualiza la dirección física (Quito, Ecuador), horarios de atención y teléfono de contacto.
- El botón de WhatsApp y el recuadro del mapa se despliegan en la columna derecha.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 22 · Global · Revisión final
**Tarea:** Auditar minuciosamente cada una de las 5 páginas y sus componentes en responsive, contraste y accesibilidad.
**Datos:** brief completo (secciones 1 a 10).
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
- `src/pages/nuestra-historia.astro`
- `src/pages/catalogo.astro`
- `src/pages/servicios.astro`
- `src/pages/contacto.astro`
**Devuélveme completos:**
- Los archivos de página o componentes donde se detecten discrepancias o errores de código (REEMPLAZA).
**Borrar:** nada
**Terminado cuando:**
- Se audita a 360 px (móvil), 768 px (tablet) y 1280 px (escritorio), sin desbordes ni scroll horizontal.
- Todos los textos alternativos `alt` de imágenes están presentes y no vacíos.
- Todos los botones y enlaces del menú, footer y llamadas a la acción responden correctamente.
- `npm run verificar` termina con 0 errores y 0 advertencias.