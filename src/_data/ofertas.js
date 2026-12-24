/* A qué página de servicio manda cada artículo, según su `categoria`.
 *
 * Es la aplicación práctica de docs/owners-seo.md: el artículo explica y la
 * landing cierra, así que cada artículo enlaza a la suya con el mismo bloque.
 * Una categoría que no esté aquí usa la de «Gestión dental».
 */
const consultoria = {
  url: "/departamentos/coaching/",
  titulo: "Dirigir la clínica con números",
  texto: "Auditoría de tu situación, plan de acción a medida y un coach en la clínica cada semana o cada quince días.",
  boton: "Ver la consultoría",
};

module.exports = {
  "Gestión dental": consultoria,
  "Compra agrupada": {
    url: "/central-de-compras-dental/",
    titulo: "Compra con el volumen de más de 360 clínicas",
    texto: "Material, implantes, maquinaria y ortodoncia a precio de grupo, sin exclusividad ni volumen mínimo.",
    boton: "Ver la central de compras",
  },
  "Abrir clínica": {
    url: "/financiacion-para-clinicas/",
    titulo: "Financia el equipamiento sin vaciar la caja",
    texto: "Financiación para la inversión de la clínica y para los tratamientos de tus pacientes, con simulador de cuota.",
    boton: "Ver la financiación",
  },
  "Financiación": {
    url: "/financiacion-para-clinicas/",
    titulo: "Financiación con condiciones de grupo",
    texto: "4 entidades, de 120 € a 18.000 €, de 3 a 72 meses y abono a la clínica en 24-48 horas desde la aprobación.",
    boton: "Ver condiciones y simulador",
  },
  "Primeras visitas": {
    url: "/formacion/",
    titulo: "Forma a todo el equipo en primeras visitas",
    texto: "Masterclass en directo con certificado: perfil del paciente, protocolo, presentación del plan y formas de pago.",
    boton: "Ver la formación",
  },
  "Digitalización": {
    url: "/departamentos/maquinaria/",
    titulo: "Escáneres y maquinaria a precio de grupo",
    texto: "Escáneres intraorales, sillones, TAC y autoclaves con precio de asociado y financiación.",
    boton: "Ver maquinaria y escáneres",
  },
  "Ortodoncia": {
    url: "/departamentos/ortodoncia/",
    titulo: "Alineadores Suresmile a precio de grupo",
    texto: "Ofrece ortodoncia invisible en tu clínica con las condiciones que se negocian para todo el grupo.",
    boton: "Ver ortodoncia invisible",
  },
};
