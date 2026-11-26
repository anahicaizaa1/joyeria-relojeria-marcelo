Archivo: brief.md
# Brief de la marca
> **Estudiante:** este archivo lo genera la IA (fase 2) a partir de tu
plan aprobado. Revísalo antes de usar Cline: todo lo que dice aquí es lo
que se va a construir.
> Si algo dice `POR DEFINIR`, decídelo tú y pídele a la IA que lo
actualice.
>
> **Agente:** este brief es la única fuente de decisiones de diseño y
contenido.
> Si un campo que necesitas dice `POR DEFINIR` o está vacío, **detente y
pregunta**: no inventes, no busques en otros archivos, no supongas.
> Copia los textos tal cual están escritos (no los reescribas ni
"mejores").

## 1. Marca
| Campo | Decisión |
| --- | --- |
| Nombre de la marca | JOYERIA Y RELOJERIA MARCELO |
| Tipo | Marca real |
| Qué hace, en una frase | Diseñamos y elaboramos joyas personalizadas de manera artesanal y ofrecemos servicio técnico de relojeria. |
| Para quién es (público) | Hombres y mujeres de 25 a 55 años que buscan joyas personalizadas y diseños a medida, que valoren el trabajo artesanal. |
| Personalidad (3 adjetivos) | Sofisticada, Artesanal, Confiable |
| Eslogan | “Tu historia hecha joya, forjada a mano con precisión” |
| Descripción para Google (máx. 155 caracteres) | Joyería y relojería artesanal: creamos piezas únicas y personalizadas en oro y plata con la maestría y precisión de la orfebrería tradicional. |

## 2. Referencias
Qué tomar de cada sitio de referencia (las capturas están en el plan, `pack/plan.pdf`).
| Ref | Sitio | Detalle que tomamos | Dónde se aplica |
| --- | --- | --- | --- |
| 1a | Cartier | Barra de navegación superior fija (sticky header) con el logotipo en posición central prominente, tipografía sobria con amplio espaciado entre letras y accesos directos sin saturación visual. | En el encabezado (header) superior fijo de todas las páginas del sitio web. |
| 1b | Cartier | Barra lateral o acordeón desplegable minimalista con tipografía sobria, botones de selección (radio buttons) para ordenar por relevancia/precio y casillas (checkboxes) para filtrar por atributos específicos. | En la columna lateral izquierda de la página de Catálogo / Colecciones. |
| 2a | Pandora | Fila horizontal interactiva de botones/filtros representados por íconos circulares con fotos de producto y texto inferior que define la categoría de la joya. | En la cabecera del catálogo de productos y galería de joyas (justo debajo del título de sección y antes de la cuadrícula de artículos). |
| 2b | Pandora | Cuadrícula simétrica de 4 columnas compuesta por tarjetas de producto individuales, combinando fotografías de piezas aisladas con tomas en primer plano de la joya puesta sobre la mano, acompañadas debajo por un distintivo promocional, el nombre de la pieza, el precio y un botón directo de acción (CTA). | En la página o sección principal de Catálogo |

## 3. Paleta de color
Exactamente estos 7 colores, en hex (`#1a1a1a`). No se agregan otros.
`npm run verificar` exige contraste 4.5:1 o más en: `texto` sobre `fondo` y `superficie`, `texto-suave` sobre `fondo`, `marca-contraste` sobre `marca`.
| Token | Hex | Para qué se usa |
| --- | --- | --- |
| `fondo` | #F9F8F5 | Fondos de secciones generales, fichas de producto, blog y áreas de lectura cómoda. |
| `superficie` | #F2EFE9 | Tarjetas de catálogo de joyas, contenedores de bloques destacados, acordeón de filtros |
| `texto` | #0C1824 | Tipografia principal, titulos |
| `texto-suave` | #1E252D | Subtítulos, descripciones, especificaciones, metadatos y enlaces de navegación. |
| `borde` | #C5A059 | Botones de llamado a la acción (CTAs), íconos decorativos. |
| `marca` | #14273E | Botones de llamado a la acción principales, etiquetas |
| `marca-contraste` | #FFFFFF | Tipografía en blanco sobre botones principales y fondos destacados |

## 4. Tipografías
Archivos (`.woff2`, `.woff`, `.ttf` u `.otf`) en `pack/fuentes/`. Solo fuentes con licencia libre.
| Uso | Nombre de la fuente | Archivo(s) en `pack/fuentes/` | Grosores |
| --- | --- | --- | --- |
| Títulos | Cormorant Garamond | POR DEFINIR | Regular (400), SemiBold (600), Bold (700) |
| Texto | Montserrat | POR DEFINIR | Light (300), Regular (400), Medium (500) |

## 5. Forma
| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Esquinas (`radio`) | `0px` recto · `4px` · `8px` · `16px` · `9999px` píldora | `0px` |
| Grosor de borde | `0px` sin borde · `1px` · `2px` · `3px` | `1px` |
| Sombra | `none` · suave `0 4px 12px rgb(0 0 0 / 0.12)` · dura `4px 4px 0 0 <hex de borde>` | suave `0 4px 12px rgb(0 0 0 / 0.12)` |
| Ancho máximo del contenido | `max-w-3xl` estrecho · `max-w-5xl` medio · `max-w-7xl` ancho | `max-w-5xl` |

## 6. Animación
| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Intensidad | `ninguna` · `sutil` · `marcada` | `sutil` |

## 7. Logo y menú
| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Logo (archivo en `pack/logos/` + texto alternativo) | o "sin logo, solo nombre" | POR DEFINIR |
| Tipo de menú | `barra` (enlaces siempre visibles) · `desplegable` (botón "Menú" en celular y tablet, barra en computadora) · `desplegable-siempre` (botón en todas las pantallas) | `barra` |
| Encabezado fijo arriba al bajar | `sí` · `no` | `sí` |

## 8. Mapa del sitio
Una fila por página. La primera es Inicio.
| Página | Ruta | Archivo | Texto en el menú | Título de la pestaña |
| --- | --- | --- | --- | --- |
| Inicio | `/` | `src/pages/index.astro` | INICIO | POR DEFINIR |
| Nuestra Historia | `/nuestra-historia` | `src/pages/nuestra-historia.astro` | NUESTRA HISTORIA | POR DEFINIR |
| Catálogo | `/catalogo` | `src/pages/catalogo.astro` | CATALOGO | POR DEFINIR |
| Servicios | `/servicios` | `src/pages/servicios.astro` | SERVICIOS | POR DEFINIR |
| Contacto | `/contacto` | `src/pages/contacto.astro` | CONTACTO | POR DEFINIR |

## 9. Contenido por página

### Página: Inicio (`/`)

#### Sección: Hero Banner
- **id:** hero
- **Título:** Joyas y Relojes con Historia
- **Texto:** Diseños artesanales en oro de 18k y piedras preciosas hechos en nuestro taller.
- **Elementos:** ninguno
- **Imágenes:** POR DEFINIR
- **Botones:** Ver Colección → `/catalogo`
- **Disposición:** celular: texto e imagen apilados verticalmente; computadora: dos columnas 50/50, bloque de texto a la izquierda con subtítulo superior, título H1, párrafo y botón CTA, imagen fotográfica de modelo a la derecha.
- **Referencia aplicada:** ninguna

#### Sección: Categorías Rápidas
- **id:** categorias-rapidas
- **Título:** POR DEFINIR
- **Texto:** POR DEFINIR
- **Elementos:**
  - Anillos: enlace/filtro a categoría
  - Cadenas: enlace/filtro a categoría
  - Dijes: enlace/filtro a categoría
  - Aretes: enlace/filtro a categoría
  - Relojes: enlace/filtro a categoría
- **Imágenes:** POR DEFINIR
- **Botones:** ninguno
- **Disposición:** celular: fila horizontal de botones con íconos circulares; computadora: fila horizontal centrada con cinco íconos circulares con fotografía de producto y etiqueta de texto debajo.
- **Referencia aplicada:** 2a

#### Sección: Destacados (Tendencias)
- **id:** destacados
- **Título:** Piezas seleccionadas para ti
- **Texto:** POR DEFINIR
- **Elementos:**
  - Anillo Solitario Oro 18k: $ 1.450
  - Cadena con Dije: $ 980
  - Anillo Piedra de Color: $ 1.980
  - Aretes Clásicos: $ 780
- **Imágenes:** POR DEFINIR
- **Botones:** VER TODO → `/catalogo`
- **Disposición:** celular: cuadrícula de 2 columnas con tarjetas de productos; computadora: encabezado con etiqueta y título a la izquierda con enlace "VER TODO" a la derecha, seguido de una cuadrícula simétrica de 4 columnas compuesta por tarjetas con fotografía de producto, nombre y precio.
- **Referencia aplicada:** 2b

#### Sección: A Medida (Personalización)
- **id:** a-medida
- **Título:** Diseña tu joya a medida
- **Texto:** Convierte tus ideas en una pieza única. Nuestro equipo de artesanos te acompaña en todo el proceso, desde el diseño hasta la creación.
- **Elementos:** ninguno
- **Imágenes:** POR DEFINIR
- **Botones:** AGENDAR UNA CITA → `/contacto`
- **Disposición:** celular: tarjeta contenedor apilada verticalmente con texto arriba e imagen debajo; computadora: bloque contenedor horizontal con tarjeta que ubica texto y botón CTA a la izquierda y fotografía de anillos/proceso artesanal a la derecha.
- **Referencia aplicada:** ninguna

#### Sección: Reseñas & Garantía
- **id:** resenas-garantia
- **Título:** POR DEFINIR
- **Texto:** POR DEFINIR
- **Elementos:** POR DEFINIR
- **Imágenes:** POR DEFINIR
- **Botones:** ninguno
- **Disposición:** celular: bloque centrado apilado; computadora: contenedor centrado con mensaje de garantía y respaldo del taller.
- **Referencia aplicada:** ninguna

### Página: Nuestra Historia (`/nuestra-historia`)

#### Sección: Cabecera Editorial
- **id:** cabecera-editorial
- **Título:** El Oficio de la Orfebrería
- **Texto:** Más de 30 años creando piezas únicas y reparando relojería fina de forma tradicional.
- **Elementos:** ninguno
- **Imágenes:** POR DEFINIR
- **Botones:** ninguno
- **Disposición:** celular: título, párrafo e imagen apilados; computadora: disposición editorial de dos columnas asimétricas con título principal H1 y texto a la izquierda y fotografía destacada del taller a la derecha.
- **Referencia aplicada:** ninguna

#### Sección: Crónica & Valores
- **id:** cronica-valores
- **Título:** Una historia que nace de la pasión
- **Texto:** Marcelo nace como un sueño familiar, transmitido de generación en generación. Desde hace más de 50 años, nuestra familia ha dedicado su vida al arte de la joyería y la relojería, combinando tradición, experiencia y un profundo respeto por los detalles.
- **Elementos:** ninguno
- **Imágenes:** POR DEFINIR
- **Botones:** ninguno
- **Disposición:** celular: imagen y texto apilados; computadora: dos columnas, fotografía de mesa de trabajo a la izquierda y bloque de texto narrativo a la derecha.
- **Referencia aplicada:** ninguna

#### Sección: Proceso Orfebre (Taller)
- **id:** proceso-orfebre
- **Título:** La belleza en su forma más pura
- **Texto:** Seleccionamos cuidadosamente cada gema y trabajamos exclusivamente con oro de 18 quilates, garantizando calidad, durabilidad y un brillo que perdura en el tiempo. Cada pieza es elegida y revisada por nuestros expertos para ofrecerte lo mejor de la naturaleza y la artesanía.
- **Elementos:** ninguno
- **Imágenes:** POR DEFINIR
- **Botones:** ninguno
- **Disposición:** celular: texto y fotografía apilados; computadora: bloque de texto a la izquierda con fotografías del proceso orfebre a la derecha.
- **Referencia aplicada:** ninguna

#### Sección: Compromiso de Calidad
- **id:** compromiso-calidad
- **Título:** Garantía de autenticidad y excelencia
- **Texto:** Cada pieza de Marcelo incluye certificado de autenticidad y garantía de por vida en materiales y manufactura.
- **Elementos:** ninguno
- **Imágenes:** POR DEFINIR
- **Botones:** ninguno
- **Disposición:** celular: bloque centrado con marco sutil; computadora: banner centrado horizontal con borde fino de 1px, subtítulo "NUESTRA PROMESA", título y texto centrado.
- **Referencia aplicada:** ninguna

### Página: Catálogo (`/catalogo`)

#### Sección: Cabecera Colección
- **id:** cabecera-coleccion
- **Título:** CATÁLOGO
- **Texto:** POR DEFINIR
- **Elementos:** POR DEFINIR
- **Imágenes:** POR DEFINIR
- **Botones:** POR DEFINIR
- **Disposición:** celular: título de página centrado; computadora: título a la izquierda alineado con el contenido y banner promocional "Nueva Colección Nupcial" a la derecha.
- **Referencia aplicada:** ninguna

#### Sección: Hub Selector y Productos
- **id:** hub-selector-productos
- **Título:** POR DEFINIR
- **Texto:** POR DEFINIR
- **Elementos:**
  - Anillo Solitario: producto de muestra
  - Cadena Clásica: producto de muestra
  - Aretes Perla: producto de muestra
  - Filtros técnicos: panel lateral con radio buttons para ordenar (Recomendado, Precio descendente, Precio ascendente) y checkboxes para filtrar por Material, Engaste (Pavé, Semipavé, Sin pavé) y Precio.
  - Filtros rápidos circulares: fila superior interactiva con miniaturas por tipo de joya.
- **Imágenes:** POR DEFINIR
- **Botones:** POR DEFINIR
- **Disposición:** celular: selector superior deslizable, botón desplegable de filtros y cuadrícula de 2 columnas de tarjetas de producto; computadora: columna lateral izquierda con panel de filtros y ordenación, cabecera de categoría con selector rápido horizontal, y cuadrícula principal de 4 columnas con tarjetas de productos.
- **Referencia aplicada:** 1b, 2a, 2b

#### Sección: Banner Asesoría
- **id:** banner-asesoria
- **Título:** POR DEFINIR
- **Texto:** POR DEFINIR
- **Elementos:** ninguno
- **Imágenes:** POR DEFINIR
- **Botones:** POR DEFINIR
- **Disposición:** celular: banner vertical centrado; computadora: franja horizontal al final del catálogo para orientación personalizada.
- **Referencia aplicada:** ninguna

### Página: Servicios y Cuidado (`/servicios`)

#### Sección: Encabezado Servicios
- **id:** encabezado-servicios
- **Título:** Servicios Especializados y Cuidado para tus Piezas
- **Texto:** Porque cada joya y reloj merece atención experta.
- **Elementos:** ninguno
- **Imágenes:** POR DEFINIR
- **Botones:** ninguno
- **Disposición:** celular: texto e imagen apilados; computadora: dos columnas, texto explicativo a la izquierda y fotografía de relojería de alta gama a la derecha.
- **Referencia aplicada:** ninguna

#### Sección: Taller & Relojería (Reparaciones)
- **id:** taller-relojeria
- **Título:** POR DEFINIR
- **Texto:** POR DEFINIR
- **Elementos:**
  - Reparación de joyas: Restauramos la funcionalidad y belleza de tus piezas, con la experiencia de nuestros maestros orfebres y relojeros.
  - Mantenimiento de relojes: Servicio técnico especializado para mantener el rendimiento y la precisión de tus relojes.
  - Grabado a mano: Personaliza tus joyas y relojes con un grabado único y significativo.
  - Engaste: Realzamos la belleza de tus gemas con técnicas precisas y materiales de la más alta calidad.
- **Imágenes:** POR DEFINIR
- **Botones:**
  - MÁS INFORMACIÓN → `/contacto`
- **Disposición:** celular: 4 tarjetas apiladas verticalmente; computadora: fila de 4 columnas compuestas por tarjetas individuales con ícono, título, descripción y enlace de acción.
- **Referencia aplicada:** ninguna

#### Sección: Guía de Cuidado de Joyas
- **id:** guia-cuidado
- **Título:** Cómo cuidar tus joyas y relojes
- **Texto:** Pequeños gestos hacen una gran diferencia. Sigue nuestra guía de cuidados para mantener el brillo y la belleza de tus piezas por mucho más tiempo.
- **Elementos:**
  - Limpieza regular: cuidado preventivo
  - Evita la humedad: protección del metal y gemas
  - Almacenamiento adecuado: preservación sin roces
  - Revisión periódica: chequeo de engastes y maquinaria
- **Imágenes:** POR DEFINIR
- **Botones:** VER GUÍA COMPLETA → `/contacto`
- **Disposición:** celular: texto introductorio seguido de tarjetas apiladas en columna; computadora: dos columnas, a la izquierda bloque con subtítulo "GUÍA DE CUIDADO", título, texto y botón CTA; a la derecha cuadrícula de 4 tarjetas con fotografía, título y enlace.
- **Referencia aplicada:** ninguna

#### Sección: Botón Cita/Contacto
- **id:** cita-contacto
- **Título:** ¿Necesitas una revisión o mantenimiento?
- **Texto:** Agenda una cita previa en nuestro taller para evaluar tu joya o reloj sin compromiso.
- **Elementos:** ninguno
- **Imágenes:** POR DEFINIR
- **Botones:** AGENDAR EN TALLER → `/contacto`
- **Disposición:** celular: tarjeta centrada con texto y botón apilados; computadora: franja horizontal destacada con texto a la izquierda y botón de llamado a la acción a la derecha.
- **Referencia aplicada:** ninguna

### Página: Contacto (`/contacto`)

#### Sección: Cabecera de Página
- **id:** cabecera-contacto
- **Título:** Estamos aquí para ayudarte
- **Texto:** Agenda una cita, escríbenos o visítanos. Será un placer atenderte en nuestro taller o en tienda.
- **Elementos:** ninguno
- **Imágenes:** POR DEFINIR
- **Botones:** ninguno
- **Disposición:** celular: texto e imagen apilados verticalmente; computadora: dos columnas, a la izquierda subtítulo "CONTACTO", título y párrafo; a la derecha fotografía de detalle de relojería.
- **Referencia aplicada:** ninguna

#### Sección: Formulario de Citas
- **id:** formulario-citas
- **Título:** Contáctanos
- **Texto:** Completa el formulario y te contactaremos para confirmar tu cita en el horario que mejor te convenga.
- **Elementos:**
  - Campo Nombre: campo de texto básico
  - Campo Email: campo de correo electrónico
  - Campo Teléfono: campo numérico
  - Campo Servicio de interés: menú selector
  - Campo Fecha preferida: selector de fecha
  - Campo Mensaje adicional: área de texto libre
- **Imágenes:** ninguna
- **Botones:** SOLICITAR CITA → `/contacto`
- **Disposición:** celular: formulario apilado a ancho completo; computadora: columna izquierda del contenedor principal con campos ordenados y botón de envío al pie.
- **Referencia aplicada:** ninguna

#### Sección: Datos de Local & WhatsApp y Mapa Interactivo
- **id:** datos-local-mapa
- **Título:** Visítanos en nuestra joyería
- **Texto:** POR DEFINIR
- **Elementos:**
  - Dirección local: Av. 12 de Octubre y González Suárez, Quito, Ecuador
  - Teléfono: +593 2 382 4567
  - WhatsApp: enlace directo
  - Horario de atención: Lunes - Viernes: 9:00 - 18:00 / Sábados: 9:00 - 14:00 / Domingos y feriados: Cerrado
  - Mapa: bloque interactivo de ubicación en Quito
- **Imágenes:** POR DEFINIR
- **Botones:** ESCRIBENOS POR WHATSAPP → POR DEFINIR
- **Disposición:** celular: datos de contacto, horarios y mapa apilados verticalmente debajo del formulario; computadora: columna derecha del contenedor principal que agrupa información de local, botón de WhatsApp, horarios de atención y contenedor de mapa interactivo integrado.
- **Referencia aplicada:** ninguna

## 10. Contacto y pie de página
| Campo | Decisión |
| --- | --- |
| Correo | info@marcelojoyeria.com |
| Redes (nombre → enlace) | POR DEFINIR |
| Texto del pie | © 2024 Marcelo. Todos los derechos reservados. |