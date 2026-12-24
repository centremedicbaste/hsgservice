# Decisiones de SEO que parecen errores y no lo son

Este documento existe para que nadie «arregle» algo que está decidido a
propósito. Cada punto dice qué se ve desde fuera, qué se decidió y por qué.
Si una decisión cambia, se cambia aquí.

Última revisión: 24 de diciembre de 2026.

## 174 enlaces internos hacia páginas noindex

**Qué se ve.** Las 28 páginas enlazan al aviso legal, a la política de cookies
y a la política de privacidad, y las tres llevan `noindex`. Un rastreador lo
cuenta como 174 enlaces hacia URL no indexables y suele marcarlo en rojo.

**Qué se decidió.** Se mantiene tal cual.

**Por qué.** Son enlaces del pie, obligatorios por ley y necesarios para el
usuario. El `noindex` es correcto: no son páginas que deban competir en el
buscador. Que Google no las indexe no impide que las rastree ni que las use
como señal de confianza del sitio. Quitar el `noindex` metería tres páginas
legales en el índice compitiendo con el contenido comercial, y quitar los
enlaces incumpliría el RGPD y la LSSI.

## Las ilustraciones llevan `alt=""`

**Qué se ve.** Trece imágenes del sitio tienen el texto alternativo vacío: las
cinco de la rejilla de `/departamentos/`, las cuatro de
`/central-de-compras-dental/` y la de cabecera de cada página de departamento.

**Qué se decidió.** Se quedan vacías, y además se marcan con
`role="presentation"` para que la intención quede explícita en el código.

**Por qué.** Cada ilustración vive dentro de una tarjeta que ya lleva el título
del servicio y su descripción, o ilustra el `<h1>` de la página. Un `alt`
descriptivo haría que el lector de pantalla leyera dos veces el mismo concepto
dentro del mismo enlace, que es justo lo que las pautas de accesibilidad piden
evitar. Son decorativas, y ahora lo dicen.

Ojo: esto **no** aplica a los logos de clínicas del carrusel de la portada.
Desde el 24 de diciembre de 2026 llevan como `alt` el nombre que se lee en cada
logo. Queda vacío el 7 (`logo-7.webp`), que es un símbolo sin texto: no se ha
adivinado de qué clínica es. La segunda pasada del carrusel sigue vacía porque
es una copia para que el bucle no tenga corte.

## La home pesa 1.160 KB en escritorio y 152 KB en móvil

**Qué se ve.** Una diferencia de 1 MB entre escritorio y móvil que parece un
problema de imágenes sin `srcset`.

**Qué se decidió.** Se mantiene.

**Por qué.** No son las imágenes: el hero sirve cinco anchos con `sizes`, y en
escritorio el navegador escoge la variante de 720 px (24 KB), no la de 1920.
La diferencia es el vídeo de fondo del hero (`satin.webm`, 305 KB, con
`satin.mp4` de respaldo para quien no lea webm). `src/assets/js/ui.js` solo lo
carga si la pantalla mide 900 px o más, si el visitante no ha pedido reducir el
movimiento y si el navegador no avisa de conexión lenta o ahorro de datos.
Además se pide con `preload="none"` y en el primer hueco libre después de
pintar la página, así que no entra en el camino crítico ni afecta al LCP.

En resumen: en móvil no se descarga, y en escritorio se descarga cuando ya no
molesta. Medido el 21 de diciembre de 2026 en local a 1440 px: el navegador
pide el vídeo, la variante de 720 px del hero y tres ficheros de fuente.

## Las tipografías son locales

**Qué se ve.** Seis declaraciones `@font-face` en `ds.css` y una carpeta
`assets/fonts` de 560 KB.

**Qué se decidió.** Seguir autoalojando, y decirlo en la política de privacidad.

**Por qué.** Pedir las fuentes a un CDN de terceros comunica la IP del visitante
sin consentimiento, que es exactamente lo que la AEPD viene sancionando. Las
tres caras de Source Sans 3 se sirven del propio dominio, en woff2, con
`font-display: swap` y con `unicode-range` separando latin de latin-ext, de modo
que una página en español solo descarga los tres ficheros latin (28 KB cada
uno). Los ficheros de la familia Atlas están en disco pero no se declaran: no
los descarga nadie.

## Los datos estructurados solo declaran dos perfiles sociales

**Qué se ve.** El `sameAs` de la organización lista Instagram y Facebook, y no
LinkedIn ni YouTube.

**Qué se decidió.** Declarar solo perfiles reales que enlazan de vuelta a
hsgservice.es.

**Por qué.** Antes apuntaba a `linkedin.com/`, `instagram.com/` y `youtube.com/`,
es decir, a las portadas de las tres redes. Eso no identifica a nadie y resta
credibilidad al bloque entero. Instagram (`@hsgservice`) y Facebook
(`@hsgservice11`) existen y enlazan de vuelta al sitio, que es lo que hace
válido un `sameAs`. Cuando exista la página de empresa en LinkedIn se añade su
URL en `src/_data/global.json` y una línea en `src/_includes/base.njk`.

## La fecha de una página solo cambia si cambia el contenido

**Qué se ve.** Varias páginas llevan `updated` en el front matter y el sitemap
no usa la fecha de compilación.

**Qué se decidió.** `lastmod`, `dateModified` y el «Actualizado el…» del blog
salen de `updated` y, si falta, de `date`. Se cambia a mano al tocar el texto.

**Por qué.** Con la fecha de compilación, todas las URLs decían haber cambiado en
cada despliegue. Google ignora el `lastmod` de un sitio cuando comprueba que no
es fiable. Lo que se paga: hay que acordarse de ponerla.

## `/site/` lleva noindex y no está bloqueada en robots.txt

**Por qué.** Antes estaba bloqueada en robots.txt **y** con `noindex`. Un robot
que no puede entrar en la página no llega a leer el `noindex`, así que las dos
cosas juntas se anulan.

## hsgservice.netlify.app redirige al dominio

**Por qué.** El subdominio servía una copia entera del sitio con código 200. La
canónica ya apuntaba bien, pero eso es una sugerencia y un 301 no. Las vistas
previas de Netlify usan otro host y no se ven afectadas.

## El mapa de contacto se carga al pulsar

**Por qué.** El iframe de Google Maps comunica la IP del visitante y puede poner
cookies antes de que haya aceptado nada. Las tres sedes tienen dirección en
texto y enlace «Cómo llegar», así que nadie se queda sin la información.

## La CSP solo cubre cuatro directivas

**Qué se ve.** `Content-Security-Policy` declara `base-uri`, `object-src`,
`frame-ancestors` y `form-action`, y no `script-src`.

**Por qué.** El CSS, la configuración de medición y los datos estructurados van
incrustados en el HTML, y Tag Manager puede inyectar etiquetas. Una `script-src`
con `unsafe-inline` no protege de nada, y sin él rompería la medición. Las
cuatro que hay son las que protegen sin romper nada.

## Las landings de servicio no dan precios ni porcentajes de ahorro

**Qué se ve.** Implantes, maquinaria, ortodoncia y consultoría explican cómo
calcular el ahorro, pero no dicen cuánto es.

**Por qué.** Son compromisos comerciales y HSG no los ha confirmado. Se publica
la fórmula para que cada clínica la haga con sus facturas. Si HSG facilita datos
reales, son lo primero que conviene añadir: es lo que más citan los buscadores
con IA.

## Ortodoncia, implantes y contacto dicen que HSG no trata pacientes

**Por qué.** En tres meses hubo 278 impresiones de consultas de paciente y cero
clics. Decirlo claro evita formularios que HSG no puede atender y le dice al
buscador para quién es la página.
