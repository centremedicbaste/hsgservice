# Pendiente: lo que no se arregla desde el código

Sale de la auditoría del 24 de diciembre de 2026. Marca cada punto al hacerlo.

## Al publicar

- [ ] Enviar un formulario de prueba desde `/contacta/` y comprobar que llega a
      Citapanel con su canal de origen.
- [ ] Comprobar que `https://hsgservice.netlify.app/` responde 301 al dominio.
- [ ] Reenviar el sitemap en Search Console y pedir indexación de las cuatro
      páginas de `/departamentos/`, `/contacta/` y `/central-de-compras-dental/`.
- [ ] Pasar la prueba de resultados enriquecidos de Google a `/formacion/`,
      `/nosotros/` y un artículo.

## Legal: que lo revise quien lleve la protección de datos

- [ ] La política de privacidad no cita a Citapanel (alojado en Supabase) ni a
      Telegram, y los dos reciben datos de los formularios.
- [ ] La misma política dice que el alojamiento está en la UE. Confirmarlo con
      la configuración real de Netlify.
- [ ] Decidir si el origen de la visita (`sessionStorage`) puede guardarse sin
      consentimiento. Hoy se guarda y la política de cookies lo explica.
- [ ] Revisar el aviso legal: dirección, teléfono y erratas.

## Datos que tiene que dar HSG

- [ ] Casos reales con cifras: gasto antes y después, con permiso de la clínica.
- [ ] Marcas de implantes y de maquinaria con condiciones de grupo.
- [ ] Nombres de las cuatro entidades financieras, si se pueden publicar.
- [ ] Precio de la cuota de socio, o al menos cómo se calcula.
- [ ] De qué clínica es `logo-7.webp`.
- [ ] Fotos reales del equipo y de las sedes.

## Fuera de la web

- [ ] Ficha de Google Business Profile de cada sede con los mismos nombre,
      dirección y teléfono que `/contacta/`.
- [ ] Página de empresa en LinkedIn. Al crearla, añadirla a `sameAs`.
- [ ] Reseñas de clínicas socias y menciones en prensa del sector.
