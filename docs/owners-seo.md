# Registro de owners por intención

Qué URL manda en cada intención de búsqueda. Sirve para una cosa muy concreta:
antes de escribir una página nueva o de reescribir una que existe, mirar aquí
y no volver a poner dos URLs a competir por lo mismo.

Decidido el 21 de diciembre de 2026 con datos reales de Search Console
(20/9/2026 a 19/12/2026). La evidencia está en
`manu-seo-evidencia/hsgservice/2026-12/gsc/baseline.md`.

Regla: **una intención, una URL owner.** Las demás páginas pueden tocar el tema,
pero enlazan a la owner y no compiten por su consulta principal.

## Financiación

Es el tema con más demanda del sitio: **1.689 impresiones y 10 clics** entre las
dos URLs, un CTR del 0,59 %.

| URL | Clics | Impresiones | CTR | Posición |
|---|---|---|---|---|
| `/blog/financiar-tratamientos-dentales-pacientes/` | 8 | 1.050 | 0,8 % | **11,4** |
| `/financiacion-para-clinicas/` | 5 | 847 | 0,6 % | **36,3** |

**Hay solape y lo gana el artículo.** Las dos páginas se disputan
`financiacion pacientes dentales`, `financiacion pacientes clinica dental` y
`financiación clínica dental`, y el artículo está veinticinco posiciones por
delante de la landing en todas.

### Owners

- **`/financiacion-para-clinicas/` — owner comercial.** Manda en todo lo que
  sea contratar el servicio: `financiacion clinicas dentales`,
  `financiación dental`, `gestión financiera en clínicas dentales`,
  `implantes dentales financiacion`. Es la página que cierra.
- **`/blog/financiar-tratamientos-dentales-pacientes/` — owner informacional.**
  Manda en el cómo: `cómo ofrecer financiación en mi clínica`,
  `tratamientos dentales a plazos`, `cómo financiar un tratamiento dental caro`.
  Enlaza a la landing en el primer párrafo, y así se queda.

### Lo que hay que entender antes de tocar nada

El artículo recibe consultas escritas en lenguaje de paciente
(«¿cómo puedo financiar un tratamiento dental caro?», «¿qué clínicas dentales
en barcelona tienen financiación?»), pero **está escrito para la clínica**, y eso
está bien: el producto de HSG es que la clínica ofrezca financiación a sus
pacientes. No hay que reorientarlo a paciente ni despreciar ese tráfico, pero sí
conviene saber que parte de esas 1.050 impresiones son personas buscando un
préstamo para su propia corona, y que esas nunca serán clientes de HSG.

La conclusión práctica: el artículo está a un empujón de la primera página
(posición 11,4) y la landing está fuera de combate (36,3). Sale mucho más a
cuenta ganar el clic en el artículo y que él empuje a la landing, que intentar
subir la landing veintiséis posiciones.

## Central de compras

| URL | Clics | Impresiones |
|---|---|---|
| `/central-de-compras-dental/` | 4 | 134 |

**Owner: `/central-de-compras-dental/`.** En las comprobaciones manuales del
21/12/2026 el sitio salía **1.º** en «grupo de compra para clínicas dentales» y
**3.º** en «central de compras dental», además de citado en la vista con IA.
Es la posición más fuerte que tiene HSG y no hay ninguna otra URL disputándosela.

El artículo `/blog/central-de-compras-dental/` es el informacional del mismo
tema y enlaza a la landing.

## Marca

**Owner: la home.** Se lleva 93 de los 130 clics del sitio, casi todos de
`hsg service` (48 clics, 124 impresiones, **CTR 39 %**). Funciona. No tocar su
title ni su intención para perseguir genéricos.

Ojo con una cosa al leer los informes: el acrónimo HSG también es una prueba
médica (histerosalpingografía), así que entran impresiones como
`catéter hsg aprobado por la fda`. No es tráfico perdido, nunca fue para HSG.

## Pendientes de owner

Estas intenciones no tienen owner asignado porque todavía no hay datos ni
estudio de palabras clave que lo respalde: formación, coaching y consultoría,
maquinaria, implantes, ortodoncia y clínicas estéticas. Se asignan cuando esté
hecho el KWR transaccional.

Mientras tanto, cada artículo enlaza con un bloque fijo a la landing de su tema.
La correspondencia está en `src/_data/ofertas.js` y va por `categoria`: si se
crea una categoría nueva, se añade allí.

## URLs antiguas

Comprobadas el 21/12/2026, las dos correctas: 1:1, directas, sin cadenas.

- `/departamentos/financiacion/` → 301 → `/financiacion-para-clinicas/`
- `/solicitar-cita/` → 301 → `/contacta/`

Search Console sigue registrando impresiones contra `/departamentos/financiacion/`
(842 en tres meses). Es normal mientras Google consolida la redirección y no hay
nada que arreglar; esas impresiones son las mismas que las de la URL nueva, no
tráfico aparte.
