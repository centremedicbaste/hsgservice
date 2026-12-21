# Decisiones de SEO que parecen errores y no lo son

Este documento existe para que nadie «arregle» algo que está decidido a
propósito. Cada punto dice qué se ve desde fuera, qué se decidió y por qué.
Si una decisión cambia, se cambia aquí.

Última revisión: 21 de diciembre de 2026.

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

Ojo: esto **no** aplica a los nueve logos de clínicas del carrusel de la
portada, que también tienen el `alt` vacío. Esos sí deberían llevar el nombre
de cada clínica y están pendientes de que HSG los facilite.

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
