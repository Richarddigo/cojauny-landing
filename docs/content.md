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

### Qué puede prometer la guía de la beta

El 14 de diciembre de 2026 TestFlight distribuyó **1.0.0 (90)** a los
testers internos. Las referencias a la App en esta tabla llevan a la revisión
compilada, `1c6fbd34e`. Coinciden con las fuentes revisadas para las cinco guías
en verificación de correo, Jaunts, valoraciones y acciones de seguridad.
La disponibilidad para un viajero depende de su invitación, de la versión
instalada y de los servicios habilitados. [Identidad de la IPA distribuida](https://github.com/Richarddigo/cojauny-app/blob/84c9f4eceaaddef537fb21e011a94bd12f862bfd/docs/evidence/task051-testflight-90-artifact-20261214.json).

| Tema | Estado comprobado y alcance de la copia en los cuatro idiomas |
| --- | --- |
| Registro y correo | La web guarda la solicitud y el correo pendiente en la misma transacción. Describe el resultado como inscripción en la lista de espera. La recepción del correo y la invitación son pasos posteriores. [Registro](../src/app/api/beta-signups/route.ts) · [Correo de bienvenida](../src/lib/email/templates.ts) |
| Referidos | La persona inscrita puede consultar las estadísticas de su enlace mediante su sesión. El contador mide actividad. Cualquier anuncio de prioridad o fecha de acceso requiere una regla de admisión confirmada por el responsable. [Estadísticas](../src/app/api/referral/stats/route.ts) · [Plantillas en cuatro idiomas](../src/lib/email/templates.ts) |
| Identidad | La app permite confirmar el correo de la cuenta. La beta interna 90 lleva desactivada la recogida de documentos oficiales. Especifica qué atributo se ha comprobado cuando menciones la verificación. [Pantalla de verificación](https://github.com/Richarddigo/cojauny-app/blob/1c6fbd34e8bd3d7dbd4a53e9817c6231c1af3aaf/lib/src/ui/screens/login_page/email_verification_screen.dart) · [Configuración de v1](https://github.com/Richarddigo/cojauny-app/blob/1c6fbd34e8bd3d7dbd4a53e9817c6231c1af3aaf/lib/src/core/config/v1_features.dart) |
| Jaunts y valoraciones | Un Jaunt sirve para acordar un traslado entre viajeros del mismo vuelo. La ficha muestra la valoración disponible del organizador cuando hay datos. El historial de viaje ofrece la acción de valorar. [Lenguaje de producto](https://github.com/Richarddigo/cojauny-app/blob/1c6fbd34e8bd3d7dbd4a53e9817c6231c1af3aaf/docs/PRODUCT_LANGUAGE.md) · [Ficha del Jaunt](https://github.com/Richarddigo/cojauny-app/blob/1c6fbd34e8bd3d7dbd4a53e9817c6231c1af3aaf/lib/src/ui/screens/events/widgets/event_detail_sections.dart) · [Historial](https://github.com/Richarddigo/cojauny-app/blob/1c6fbd34e8bd3d7dbd4a53e9817c6231c1af3aaf/lib/src/ui/screens/trip_history/trip_detail_screen.dart) |
| Bloqueo y denuncia | Existen controles de seguridad en la app. Para publicar instrucciones concretas sobre dónde pulsar, comprueba el recorrido en la versión de beta que recibirán los lectores. [Acciones de seguridad](https://github.com/Richarddigo/cojauny-app/blob/1c6fbd34e8bd3d7dbd4a53e9817c6231c1af3aaf/lib/src/shared/widgets/reputation/user_safety_actions.dart) |
| Avisos de vuelos y chat sin conexión | El refresco de vuelos dispone de pruebas de frescura con un proveedor simulado. La entrega de avisos y adjuntos entre dispositivos conserva criterios físicos pendientes. Describe el alcance de la versión y los dispositivos en que se ha comprobado antes de prometer tiempos o compatibilidad. [Validación de vuelos](https://github.com/Richarddigo/cojauny-app/pull/306) · [Entrega de adjuntos](https://github.com/Richarddigo/cojauny-app/pull/297) |
| Premium y pagos | La configuración compilada en la beta interna 90 desactiva la monetización digital. Los pagos por traslado y los planes de operadores están aplazados a v2. Los ejemplos de reparto de gastos son cálculos ilustrativos de los viajeros. [Configuración y alcance comercial](https://github.com/Richarddigo/cojauny-app/blob/1c6fbd34e8bd3d7dbd4a53e9817c6231c1af3aaf/lib/src/core/config/v1_features.dart) |

El chat de proximidad y el emparejamiento parten desactivados en el código de esta beta. El 14 de diciembre se cotejaron esos controles con la configuración que Firebase servía al proyecto de la IPA. La conexión entre dispositivos y la entrega sin red requieren comprobar el recorrido en la beta instalada antes de anunciarlo. [Flags de la beta 90](https://github.com/Richarddigo/cojauny-app/blob/1c6fbd34e8bd3d7dbd4a53e9817c6231c1af3aaf/lib/src/core/services/feature_flags_service.dart).

Para cerrar PROD-01 quedan la recepción real del correo de prueba, la
confirmación del responsable sobre la admisión y la comprobación de los
controles en la beta instalada. [Criterios de la guía de acceso](../tareas/tareas-05.md)

### Comprobaciones de cada edición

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
