const path = require("path");
const { DateTime } = require("luxon");
const pluginTOC = require("eleventy-plugin-toc");
const markdownIt = require("markdown-it");
const markdownItAnchor = require("markdown-it-anchor");
const markdownItHighlightJS = require("markdown-it-highlightjs");
const embeds = require("eleventy-plugin-embed-everything");
const eleventyWebcPlugin = require("@11ty/eleventy-plugin-webc");
const { eleventyImagePlugin } = require("@11ty/eleventy-img");
const mdOptions = {
  html: true,
  breaks: true,
  linkify: true,
  typographer: true,
};
// Solo ids en los encabezados. Los permalinks generaban un <a> con un espacio
// por encabezado: invisible, sin nombre accesible y sin utilidad.
// El slug va sin tildes: por defecto "Cómo empezar" daba #c%C3%B3mo-empezar, que
// se rompe al copiarlo y queda feo en el índice de los artículos.
const slugSinTildes = (texto) =>
  String(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const mdAnchorOpts = {
  permalink: false,
  slugify: slugSinTildes,
  level: [1, 2, 3, 4],
};
module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("./src/assets");
  eleventyConfig.addPassthroughCopy("src/53da5864ad133ed4140cf1eb84f7a6d1.txt"); // IndexNow (pekeseo)
  eleventyConfig.addPassthroughCopy("src/site.webmanifest");
  eleventyConfig.addPassthroughCopy("src/_redirects");
  eleventyConfig.addPassthroughCopy("src/_headers");

  // ds.css ya no se enlaza: lo incrusta base.njk leyendolo desde
  // src/_data/estilos.js. Sin esto, en `npm start` habria que reiniciar el
  // servidor para ver un cambio de estilos.
  eleventyConfig.addWatchTarget("./src/assets/css/ds.css");



  // --- SEO: atributos de imagen inyectados en build -------------------------
  // Recorre el HTML final y, para cada <img>:
  //   * normaliza width/height invalidos: el atributo HTML solo admite enteros,
  //     asi que width="150px" pasa a width="150" y width="100%" se mueve a
  //     style="width:100%" para no cambiar como se ve.
  //   * anade width y height leidos del fichero real, manteniendo la proporcion
  //     si ya habia uno de los dos, para que el navegador reserve el hueco y la
  //     pagina no de saltos al cargar (CLS). Requiere img{height:auto} en CSS.
  //   * anade loading y decoding: la primera imagen de cada pagina se marca
  //     eager y con prioridad alta porque suele ser la que mide el LCP; el
  //     resto van en diferido.
  // Identico en hsgservice.es, centredentalbaste.com y centremedicbaste.com.
  const imageSize = require("image-size");
  const dimCache = new Map();
  const realSize = (src) => {
    const file = require("path").join("src", src.trim());
    if (!dimCache.has(file)) {
      try {
        const { width, height } = imageSize(file);
        dimCache.set(file, width && height ? { width, height } : null);
      } catch (e) {
        dimCache.set(file, null);
      }
    }
    return dimCache.get(file);
  };
  eleventyConfig.addTransform("imgDimensions", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    let n = 0;
    return content.replace(/<img\b[^>]*>/g, (tag) => {
      n += 1;
      let out = tag;
      const num = (name) => {
        const m = out.match(new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`));
        if (!m) return null;
        const v = m[1].trim();
        if (/^\d+$/.test(v)) return parseInt(v, 10);
        const px = v.match(/^(\d+(?:\.\d+)?)px$/);
        if (px) {
          out = out.replace(m[0], `${name}="${Math.round(parseFloat(px[1]))}"`);
          return Math.round(parseFloat(px[1]));
        }
        // valor no expresable como entero (100%, auto, 10em): fuera del atributo
        out = out.replace(m[0], "");
        if (v !== "auto") {
          out = /\bstyle\s*=\s*"/.test(out)
            ? out.replace(/\bstyle\s*=\s*"/, `style="${name}:${v};`)
            : out.replace(/<img\b/, `<img style="${name}:${v}"`);
        }
        return null;
      };
      let w = num("width");
      let h = num("height");
      if (w === null || h === null) {
        const m = out.match(/src="\s*(\/[^"]+)\s*"/);
        const real = m ? realSize(m[1]) : null;
        if (real) {
          if (w === null && h === null) { w = real.width; h = real.height; }
          else if (h === null) h = Math.round(w * real.height / real.width);
          else w = Math.round(h * real.width / real.height);
          if (!/\bwidth\s*=/.test(out)) out = out.replace(/<img\b/, `<img width="${w}"`);
          if (!/\bheight\s*=/.test(out)) out = out.replace(/<img\b/, `<img height="${h}"`);
        }
      }
      if (!/\bloading\s*=/.test(out)) {
        out = out.replace(/<img\b/, n === 1 ? '<img loading="eager" fetchpriority="high"' : '<img loading="lazy"');
      }
      if (!/\bdecoding\s*=/.test(out)) out = out.replace(/<img\b/, '<img decoding="async"');
      return out.replace(/\s{2,}/g, " ");
    });
  });

  eleventyConfig.addPairedShortcode("myShortcode", function (content) {
    // Method A: ✅ ideal para encapsular {% myShortcode %}  dfdfdf  {% endmyShortcode %}
    return `<div class="grid grid--3">${content}</div>`;
  });
  eleventyConfig.addPlugin(embeds);
  const md = markdownIt(mdOptions)
    .use(markdownItAnchor, mdAnchorOpts)
    .use(markdownItHighlightJS);
  // Una tabla de tres o cuatro columnas no cabe en un móvil y el body lleva
  // overflow-x:hidden, así que lo que sobraba se cortaba sin forma de verlo. Va
  // dentro de una caja con scroll propio; el tabindex es para poder desplazarla
  // con el teclado.
  md.renderer.rules.table_open = () =>
    '<div class="tabla" tabindex="0" role="region" aria-label="Tabla de datos"><table>\n';
  md.renderer.rules.table_close = () => "</table></div>\n";
  // Los párrafos que empiezan por "**En resumen:**" son la respuesta corta de
  // la página. Se marcan solos para que salgan destacados.
  md.core.ruler.push("resumen", (state) => {
    state.tokens.forEach((t, i) => {
      if (t.type === "inline" && /^\*\*En resumen:\*\*/.test(t.content) &&
          state.tokens[i - 1].type === "paragraph_open") {
        state.tokens[i - 1].attrJoin("class", "resumen");
      }
    });
  });
  eleventyConfig.setLibrary("md", md);
  eleventyConfig.addPlugin(pluginTOC);
  eleventyConfig.addFilter("postDate", (dateObj) => {
    // Sin setLocale salía en inglés ("Dec 21, 2026"), que es el idioma del
    // servidor de Netlify. Y en UTC, porque el front matter se lee en UTC.
    return DateTime.fromJSDate(dateObj, { zone: "utc" })
      .setLocale("es").toLocaleString(DateTime.DATE_FULL);
  });
  eleventyConfig.addFilter("fechaIso", (dateObj) =>
    DateTime.fromJSDate(new Date(dateObj), { zone: "utc" }).toISODate());
  // Medidas reales de una imagen de /assets, para og:image:width y height.
  eleventyConfig.addFilter("medidas", (src) => (src ? realSize(src) : null));
  // "Sigue leyendo": primero los de la misma categoría y luego los más nuevos.
  eleventyConfig.addFilter("relacionados", (posts, url, categoria, n) =>
    (posts || [])
      .filter((p) => p.url !== url)
      .sort((a, b) =>
        (b.data.categoria === categoria) - (a.data.categoria === categoria) ||
        b.date - a.date)
      .slice(0, n || 3));
  // WebC
  eleventyConfig.addPlugin(eleventyWebcPlugin, {
    components: [
      // …
      // Add as a global WebC component
      "npm:@11ty/eleventy-img/*.webc",
    ],
  });
  eleventyConfig.addPlugin(eleventyImagePlugin, {
    // Set global default options
    formats: ["webp"],
    urlPath: "/assets/static/",
    outputDir: "public/assets/static/",
    // Notably `outputDir` is resolved automatically
    // to the project output directory  npm install eleventy-plugin-seo --save falta este
    defaultAttributes: {
      loading: "lazy",
      decoding: "async",
    },
  });
  return {
    dir: {
      data: "_data",
      input: "src",
      output: "public",
    },
    passthroughFileCopy: true,
  };
};
