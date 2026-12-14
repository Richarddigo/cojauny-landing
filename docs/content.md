# Contenido y traducciones de Landing

## Dónde editar el texto

- **Portada, navegación y pie.** El adaptador de mensajes agrupa el texto
  de cada idioma para next-intl. Los componentes y estilos mantienen la
  composición de guía de llegada. [Texto de Landing](../src/locales/copy.ts) ·
  [Mensajes compartidos](../src/locales/common.ts) ·
  [Adaptador](../src/i18n/messages.ts) ·
  [Composición de portada](../src/components/LandingPageContent.tsx) ·
  [Estilos](../src/styles/travel-guide.css).
- **Soporte, privacidad y eliminación de cuenta.** Soporte usa su propio
  catálogo. Los avisos de privacidad, la guía de eliminación y la lista de
  subprocesadores se editan en el texto legal. [Soporte](../src/locales/support.ts) ·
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

## Fuente y catálogos

Next-intl carga los mensajes de ejecución desde el adaptador TypeScript.
Los catálogos JSON versionados sirven de referencia para traducción.
[Carga de mensajes](../src/i18n/request.ts) · [Adaptador](../src/i18n/messages.ts).

Mantén estos bloques en ambos formatos para inglés (`en`), español (`es`),
alemán (`de`) y francés (`fr`).

- El plan del SDK corresponde a `docs.sdkPlan` en los catálogos y se lee en
  `/docs/sdk-plan`. [Fuente del SDK](../src/locales/docs.ts).
- Privacidad (`legal.privacy`), eliminación de cuenta
  (`legal.accountDeletion`) y subprocesadores (`legal.subprocessors`)
  se leen en `/legal/privacy`, `/account-deletion` y
  `/legal/subprocessors`, respectivamente. [Fuente legal](../src/locales/legal.ts).

Compara cada bloque con el catálogo de su idioma.
[Inglés](../messages/en.json) · [Español](../messages/es.json) ·
[Alemán](../messages/de.json) · [Francés](../messages/fr.json).

## Revisar una edición

1. Identifica la ruta y edita su fuente TypeScript. Revisa los cuatro idiomas
   y refleja el cambio en los bloques JSON afectados. Si usas
   `npm run i18n:sync`, ten en cuenta que reescribe los catálogos completos.
   Revisa el diff y conserva los cambios de esta edición en los bloques
   correspondientes. [Generador de catálogos](../scripts/sync-messages-from-copy.ts).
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
4. Ejecuta `npm run docs:check` para comprobar los archivos y referencias
   de la documentación. Comprueba la correspondencia TypeScript–JSON
   de los cuatro idiomas al revisar el diff.
   [Alcance del verificador local](../README.md#validación-local).
5. Abre la página local en cada idioma. En inglés usa la ruta sin prefijo y
   una sesión con inglés como idioma preferido. En los otros idiomas añade
   `/es`, `/de` o `/fr` delante de la ruta. Comprueba el texto y sus
   enlaces, el atributo `lang`, el título, la etiqueta `rel="canonical"`
   y las alternas con `hreflang`. Compara cada URL con el dominio de
   `siteMetadata` y la ruta de su idioma, también en el servidor local.
   Registra el resultado como comprobación del entorno local.
   [Rutas por idioma](../src/i18n/routing.ts) ·
   [URL canónicas y alternas](../src/lib/jsonld.ts) ·
   [Pruebas locales](../README.md#validación-local).
