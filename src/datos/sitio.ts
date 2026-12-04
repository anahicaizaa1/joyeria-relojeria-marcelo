/*
  Datos generales del sitio, en un solo lugar.
  Salen del brief (pack/brief.md): secciones 1, 6, 7, 8 y 10.
  Encabezado, pie de página y <head> leen de aquí: si cambias algo, cambia
  en todo el sitio.
*/

export const sitio = {
  nombre: "JOYERIA Y RELOJERIA MARCELO",
  descripcion:
    "Joyería y relojería artesanal: creamos piezas únicas y personalizadas en oro y plata con la maestría y precisión de la orfebrería tradicional.",
  correo: "joyeria.marcelo@outlook.com",
  telefono: "+593 995091288",
  direccion: "Av. Gran colombia y Antonio de Elizalde",
  mapsUrl: "https://maps.app.goo.gl/E9efgXHVcBquMmys6",
  horarios: {
    semana: "Lunes a Viernes: 8:30 a 18:00",
    sabado: "Sábados: 9:00 - 14:00",
    domingo: "Domingos y feriados: Cerrado",
  },
  pie: "© 2026 Marcelo. Todos los derechos reservados.",
  animacion: "sutil" as "ninguna" | "sutil" | "marcada",
};

/*
  Tipo de menú (sección 7 del brief):
  - "barra": enlaces siempre visibles (en celular bajan a otra línea si no caben).
  - "desplegable": botón "Menú" en celular y tablet; barra desde computadora.
  - "desplegable-siempre": botón "Menú" en todas las pantallas.
  fijo: true = el encabezado queda pegado arriba al bajar.
*/
export const encabezado = {
  menu: "barra" as "barra" | "desplegable" | "desplegable-siempre",
  fijo: true,
};

/* Menú principal: un enlace por página del mapa del sitio (sección 8 del brief). */
export const menu: { texto: string; href: string }[] = [
  { texto: "INICIO", href: "/" },
  { texto: "NUESTRA HISTORIA", href: "/nuestra-historia" },
  { texto: "CATÁLOGO", href: "/catalogo" },
  { texto: "SERVICIOS", href: "/servicios" },
  { texto: "CONTACTO", href: "/contacto" },
];

/* Redes sociales con sus URLs oficiales. */
export const redes = [
  {
    nombre: "Facebook",
    href: "https://www.facebook.com/marcelojoyeriaytaller/",
  },
  {
    nombre: "Instagram",
    href: "https://www.instagram.com/joyeria_marcelo_ec/",
  },
];
export const maps = {
  mapsUrl: "https://maps.app.goo.gl/iyeGS5e1QBxWywny8",
};
