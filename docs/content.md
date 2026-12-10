# Contenido y traducciones de Landing

## Dónde editar el texto

- **Portada, navegación y pie.** El adaptador de mensajes agrupa el texto
  de cada idioma para next-intl. Los componentes y estilos mantienen la
  composición de guía de llegada. [Texto de Landing](../src/locales/copy.ts) ·
  [Mensajes compartidos](../src/locales/common.ts) ·
  [Adaptador](../src/i18n/messages.ts) ·
  [Composición de portada](../src/components/LandingPageContent.tsx) ·
  [Estilos](../src/styles/travel-guide.css).
- **Soporte, privacidad y eliminación de cuenta.** Consulta los textos de
  soporte y las políticas de los cuatro idiomas. La página de eliminación de
  cuenta contiene sus propias instrucciones. [Soporte](../src/locales/support.ts) ·
  [Texto legal](../src/locales/legal.ts) · [Rutas legales](../src/app/[locale]/legal) ·
  [Eliminación de cuenta](../src/app/[locale]/account-deletion/page.tsx).
- **Blog.** El catálogo combina los artículos generales con las guías de
  aeropuertos. Las etiquetas del blog se traducen en su propio archivo.
  [Catálogo](../src/content/blog/posts.ts) ·
  [Guías de aeropuertos](../src/content/blog/airport-blog-posts.ts) ·
  [Etiquetas](../src/locales/blog.ts).
- **Páginas de aeropuertos.** Los datos de cada aeropuerto y los textos de sus
  páginas tienen fuentes propias. [Datos](../src/content/airports.ts) ·
  [Textos](../src/locales/airports.ts).
- **Documentación pública y contacto.** El plan del SDK usa sus propias
  traducciones. Las rutas antiguas de contacto redirigen a Studio.
  [Plan del SDK](../src/app/[locale]/docs/sdk-plan/page.tsx) ·
  [Traducciones](../src/locales/docs.ts) · [Redirecciones](../next.config.mjs).

## Revisar una edición

1. Revisa la ruta y sus componentes para identificar qué fuente de texto usa.
   Comprueba inglés, español, alemán y francés, incluidos los enlaces y los
   metadatos de cada traducción.
2. Usa la terminología del producto. Un Jaunt permite que pasajeros del mismo
   vuelo coordinen el transporte terrestre. Conserva el nombre «Jaunt» en todos
   los idiomas y verifica cualquier afirmación sobre identidad, reservas,
   pagos o disponibilidad antes de publicarla. Consulta la
   [guía de lenguaje de la app](https://github.com/Richarddigo/cojauny-app/blob/main/docs/PRODUCT_LANGUAGE.md)
   y la [política comercial](https://github.com/Richarddigo/cojauny-app/blob/main/agent-rules/monetization.md).
3. En el blog, usa un `postId` común para las traducciones del mismo artículo.
   Revisa el `slug`, las fechas, el texto alternativo y las fuentes de cada
   versión. Prepara el borrador con la plantilla y añade el resultado al catálogo
   TypeScript. [Plantilla editorial](../src/content/blog/templates/post-template.mdx) ·
   [Ruta del artículo](../src/app/[locale]/blog/[slug]/page.tsx).
4. Comprueba en la página renderizada los enlaces, el título, el idioma del
   documento y las URL canónicas. Valida los recorridos afectados.
   [Pruebas locales](../README.md#validación-local).
