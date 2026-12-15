import type { Locale } from '@/locales/config';
import { airportBlogPosts } from './airport-blog-posts';

export interface BlogPost {
  postId: string;
  slug: string;
  locale: Locale;
  title: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  heroWidth: number;
  heroHeight: number;
  body: string[];
  tags: string[];
  categories: string[];
  publishedAt: string;
  updatedAt: string;
  author: string;
  readingTimeMinutes: number;
}

export const blogPosts: BlogPost[] = [
  {
    "postId": "post-001",
    "slug": "share-airport-ride",
    "locale": "en",
    "title": "Sharing an airport ride: what to agree on",
    "summary": "Agree on the route and total price. Sharing is not always worthwhile: include waiting and detours.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Sharing an airport ride: what to agree on",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Agree on the route and total price. Sharing is not always worthwhile: include waiting and detours.",
      "Cojauny is preparing a beta to connect people with compatible flight plans. This guide offers practical advice; it does not establish available features, transport partnerships or measured savings.",
      "Check date, terminal, timing and destination. People on the same flight may need different routes, carry different luggage or leave at different times. Agree on a waiting deadline and a public, permitted meeting point.",
      "Check the airport rules and licensed operator’s conditions. Confirm seats, luggage space, accessibility and total price before booking. Keep an independent backup when details remain uncertain. Do not publish identity documents, boarding passes or bank details in the group.",
      "A confirmed email does not establish someone’s identity or guarantee their behaviour. Deleting a chat does not erase other people’s screenshots or copies. Check the service’s policies and share only what coordination requires.",
      "[Join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[Taxi, train or shared transfer: how to choose](/blog/airport-transfer-options)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2025-11-10T08:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-001",
    "slug": "share-airport-ride",
    "locale": "es",
    "title": "Compartir un traslado: qué acordar",
    "summary": "Acordad la ruta y el coste total. Compartir no compensa siempre: considerad también la espera y los desvíos.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Compartir un traslado: qué acordar",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Acordad la ruta y el coste total. Compartir no compensa siempre: considerad también la espera y los desvíos.",
      "Cojauny prepara una beta para conectar a personas con planes de vuelo compatibles. Esta guía ofrece consejos de organización; no acredita funciones disponibles, operadores asociados ni resultados de ahorro.",
      "Comprueba fecha, terminal, hora y destino. Dos personas con el mismo vuelo pueden necesitar rutas diferentes, llevar distinto equipaje o salir a horas distintas. Acuerda una hora límite de espera y un punto de encuentro público y permitido.",
      "Consulta las condiciones del aeropuerto y del operador autorizado. Confirma plazas, espacio de equipaje, accesibilidad y precio total antes de reservar. Si faltan datos, conserva una alternativa independiente. No publiques documentos, tarjetas de embarque ni datos bancarios en el grupo.",
      "Un correo confirmado no demuestra la identidad de alguien ni garantiza su comportamiento. La eliminación de un chat tampoco borra capturas o copias ajenas. Consulta las políticas del servicio que utilices y comparte solo lo necesario.",
      "[Apúntate a la lista de espera](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Taxi, tren o traslado compartido: cómo elegir](/es/blog/airport-transfer-options)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2025-11-10T08:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-001",
    "slug": "share-airport-ride",
    "locale": "fr",
    "title": "Partager un transfert : les points à convenir",
    "summary": "Convenez du trajet et du prix total. Tenez compte de l’attente et des détours.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Partager un transfert : les points à convenir",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Convenez du trajet et du prix total. Tenez compte de l’attente et des détours.",
      "Cojauny prépare une bêta pour relier des personnes ayant des projets de vol compatibles. Ce guide donne des conseils pratiques ; il ne prouve pas la disponibilité de fonctions, partenariats ou économies mesurées.",
      "Vérifiez date, terminal, horaire et destination. Des personnes sur le même vol peuvent avoir des trajets, bagages et heures de départ différents. Fixez une limite d’attente et un rendez-vous public et autorisé.",
      "Consultez les règles de l’aéroport et du transporteur autorisé. Confirmez places, bagages, accessibilité et prix total avant de réserver. Gardez une alternative indépendante. Ne publiez ni documents d’identité, ni cartes d’embarquement, ni données bancaires dans le groupe.",
      "Un e-mail confirmé ne prouve pas l’identité et ne garantit pas le comportement. Supprimer un chat n’efface pas les captures ou copies des autres. Consultez les règles du service et partagez seulement le nécessaire.",
      "[Inscrivez-vous sur la liste d’attente](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Taxi, train ou transfert partagé : comment choisir](/fr/blog/airport-transfer-options)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2025-11-10T08:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-001",
    "slug": "share-airport-ride",
    "locale": "de",
    "title": "Flughafentransfer teilen: Was ihr klären solltet",
    "summary": "Vereinbart Route und Gesamtpreis. Berücksichtigt beim Teilen auch Wartezeit und Umwege.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Flughafentransfer teilen: Was ihr klären solltet",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Vereinbart Route und Gesamtpreis. Berücksichtigt beim Teilen auch Wartezeit und Umwege.",
      "Cojauny bereitet eine Beta vor, die Menschen mit passenden Flugplänen verbinden soll. Dieser Leitfaden bietet praktische Hinweise; er belegt keine verfügbaren Funktionen, Kooperationen oder gemessenen Einsparungen.",
      "Prüfe Datum, Terminal, Uhrzeit und Ziel. Menschen auf demselben Flug können verschiedene Ziele, Gepäckmengen oder Abfahrtszeiten haben. Vereinbart eine Wartefrist und einen öffentlichen, erlaubten Treffpunkt.",
      "Prüfe Flughafenregeln und Bedingungen des zugelassenen Anbieters. Kläre Sitzplätze, Gepäckraum, Barrierefreiheit und Gesamtpreis vor der Buchung. Halte eine unabhängige Alternative bereit. Veröffentliche keine Ausweise, Bordkarten oder Bankdaten in der Gruppe.",
      "Eine bestätigte E-Mail-Adresse ist kein Identitätsnachweis und garantiert kein Verhalten. Gelöschte Chats entfernen keine fremden Screenshots oder Kopien. Prüfe die Regeln des Dienstes und teile nur nötige Daten.",
      "[Trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch einen bestimmten Flughafen oder Starttermin.",
      "## Weitere praktische Tipps",
      "[Taxi, Bahn oder geteilter Transfer: So entscheidest du](/de/blog/airport-transfer-options)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2025-11-10T08:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-002",
    "slug": "real-time-flight-coordination",
    "locale": "en",
    "title": "Coordinating a transfer when a flight changes",
    "summary": "Check airline information and reconfirm pickup after a delay. Do not assume an app automatically updates the driver.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Coordinating a transfer when a flight changes",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Check airline information and reconfirm pickup after a delay. Do not assume an app automatically updates the driver.",
      "Cojauny is preparing a beta to connect people with compatible flight plans. This guide offers practical advice; it does not establish available features, transport partnerships or measured savings.",
      "Check date, terminal, timing and destination. People on the same flight may need different routes, carry different luggage or leave at different times. Agree on a waiting deadline and a public, permitted meeting point.",
      "Check the airport rules and licensed operator’s conditions. Confirm seats, luggage space, accessibility and total price before booking. Keep an independent backup when details remain uncertain. Do not publish identity documents, boarding passes or bank details in the group.",
      "A confirmed email does not establish someone’s identity or guarantee their behaviour. Deleting a chat does not erase other people’s screenshots or copies. Check the service’s policies and share only what coordination requires.",
      "[Join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[Late arrival: prepare a transfer backup plan](/blog/late-arrival-airport-transfer-plan)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2025-11-12T09:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-002",
    "slug": "real-time-flight-coordination",
    "locale": "es",
    "title": "Coordinar un traslado cuando cambia el vuelo",
    "summary": "Consulta a la aerolínea y vuelve a confirmar la recogida tras un retraso. No asumas que una app avisará automáticamente al conductor.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Coordinar un traslado cuando cambia el vuelo",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Consulta a la aerolínea y vuelve a confirmar la recogida tras un retraso. No asumas que una app avisará automáticamente al conductor.",
      "Cojauny prepara una beta para conectar a personas con planes de vuelo compatibles. Esta guía ofrece consejos de organización; no acredita funciones disponibles, operadores asociados ni resultados de ahorro.",
      "Comprueba fecha, terminal, hora y destino. Dos personas con el mismo vuelo pueden necesitar rutas diferentes, llevar distinto equipaje o salir a horas distintas. Acuerda una hora límite de espera y un punto de encuentro público y permitido.",
      "Consulta las condiciones del aeropuerto y del operador autorizado. Confirma plazas, espacio de equipaje, accesibilidad y precio total antes de reservar. Si faltan datos, conserva una alternativa independiente. No publiques documentos, tarjetas de embarque ni datos bancarios en el grupo.",
      "Un correo confirmado no demuestra la identidad de alguien ni garantiza su comportamiento. La eliminación de un chat tampoco borra capturas o copias ajenas. Consulta las políticas del servicio que utilices y comparte solo lo necesario.",
      "[Apúntate a la lista de espera](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Llegar tarde: prepara un plan B para el traslado](/es/blog/late-arrival-airport-transfer-plan)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2025-11-12T09:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-002",
    "slug": "real-time-flight-coordination",
    "locale": "fr",
    "title": "Organiser un transfert quand le vol change",
    "summary": "Consultez la compagnie et reconfirmez la prise en charge après un retard. Ne supposez pas une notification automatique au conducteur.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Organiser un transfert quand le vol change",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Consultez la compagnie et reconfirmez la prise en charge après un retard. Ne supposez pas une notification automatique au conducteur.",
      "Cojauny prépare une bêta pour relier des personnes ayant des projets de vol compatibles. Ce guide donne des conseils pratiques ; il ne prouve pas la disponibilité de fonctions, partenariats ou économies mesurées.",
      "Vérifiez date, terminal, horaire et destination. Des personnes sur le même vol peuvent avoir des trajets, bagages et heures de départ différents. Fixez une limite d’attente et un rendez-vous public et autorisé.",
      "Consultez les règles de l’aéroport et du transporteur autorisé. Confirmez places, bagages, accessibilité et prix total avant de réserver. Gardez une alternative indépendante. Ne publiez ni documents d’identité, ni cartes d’embarquement, ni données bancaires dans le groupe.",
      "Un e-mail confirmé ne prouve pas l’identité et ne garantit pas le comportement. Supprimer un chat n’efface pas les captures ou copies des autres. Consultez les règles du service et partagez seulement le nécessaire.",
      "[Inscrivez-vous sur la liste d’attente](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Arrivée tardive : prévoir un plan B](/fr/blog/late-arrival-airport-transfer-plan)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2025-11-12T09:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-002",
    "slug": "real-time-flight-coordination",
    "locale": "de",
    "title": "Transfer abstimmen, wenn sich der Flug ändert",
    "summary": "Prüfe die Airline-Angaben und bestätige die Abholung bei Verspätung erneut. Automatische Fahrerupdates sind nicht vorauszusetzen.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Transfer abstimmen, wenn sich der Flug ändert",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Prüfe die Airline-Angaben und bestätige die Abholung bei Verspätung erneut. Automatische Fahrerupdates sind nicht vorauszusetzen.",
      "Cojauny bereitet eine Beta vor, die Menschen mit passenden Flugplänen verbinden soll. Dieser Leitfaden bietet praktische Hinweise; er belegt keine verfügbaren Funktionen, Kooperationen oder gemessenen Einsparungen.",
      "Prüfe Datum, Terminal, Uhrzeit und Ziel. Menschen auf demselben Flug können verschiedene Ziele, Gepäckmengen oder Abfahrtszeiten haben. Vereinbart eine Wartefrist und einen öffentlichen, erlaubten Treffpunkt.",
      "Prüfe Flughafenregeln und Bedingungen des zugelassenen Anbieters. Kläre Sitzplätze, Gepäckraum, Barrierefreiheit und Gesamtpreis vor der Buchung. Halte eine unabhängige Alternative bereit. Veröffentliche keine Ausweise, Bordkarten oder Bankdaten in der Gruppe.",
      "Eine bestätigte E-Mail-Adresse ist kein Identitätsnachweis und garantiert kein Verhalten. Gelöschte Chats entfernen keine fremden Screenshots oder Kopien. Prüfe die Regeln des Dienstes und teile nur nötige Daten.",
      "[Trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch einen bestimmten Flughafen oder Starttermin.",
      "## Weitere praktische Tipps",
      "[Späte Ankunft: Plan B für den Transfer](/de/blog/late-arrival-airport-transfer-plan)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2025-11-12T09:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-003",
    "slug": "minibus-team-coordination",
    "locale": "en",
    "title": "Planning a small group transfer",
    "summary": "Request a quote for the whole group including luggage and accessibility needs. Choose one contact person and check cancellation terms.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Planning a small group transfer",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Request a quote for the whole group including luggage and accessibility needs. Choose one contact person and check cancellation terms.",
      "Cojauny is preparing a beta to connect people with compatible flight plans. This guide offers practical advice; it does not establish available features, transport partnerships or measured savings.",
      "Check date, terminal, timing and destination. People on the same flight may need different routes, carry different luggage or leave at different times. Agree on a waiting deadline and a public, permitted meeting point.",
      "Check the airport rules and licensed operator’s conditions. Confirm seats, luggage space, accessibility and total price before booking. Keep an independent backup when details remain uncertain. Do not publish identity documents, boarding passes or bank details in the group.",
      "A confirmed email does not establish someone’s identity or guarantee their behaviour. Deleting a chat does not erase other people’s screenshots or copies. Check the service’s policies and share only what coordination requires.",
      "[Join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[A checklist for sharing an airport ride](/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2025-11-14T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-003",
    "slug": "minibus-team-coordination",
    "locale": "es",
    "title": "Organizar el traslado de un grupo pequeño",
    "summary": "Solicita un presupuesto para todo el grupo con equipaje y necesidades de accesibilidad. Designa una persona de contacto y revisa la cancelación.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Organizar el traslado de un grupo pequeño",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Solicita un presupuesto para todo el grupo con equipaje y necesidades de accesibilidad. Designa una persona de contacto y revisa la cancelación.",
      "Cojauny prepara una beta para conectar a personas con planes de vuelo compatibles. Esta guía ofrece consejos de organización; no acredita funciones disponibles, operadores asociados ni resultados de ahorro.",
      "Comprueba fecha, terminal, hora y destino. Dos personas con el mismo vuelo pueden necesitar rutas diferentes, llevar distinto equipaje o salir a horas distintas. Acuerda una hora límite de espera y un punto de encuentro público y permitido.",
      "Consulta las condiciones del aeropuerto y del operador autorizado. Confirma plazas, espacio de equipaje, accesibilidad y precio total antes de reservar. Si faltan datos, conserva una alternativa independiente. No publiques documentos, tarjetas de embarque ni datos bancarios en el grupo.",
      "Un correo confirmado no demuestra la identidad de alguien ni garantiza su comportamiento. La eliminación de un chat tampoco borra capturas o copias ajenas. Consulta las políticas del servicio que utilices y comparte solo lo necesario.",
      "[Apúntate a la lista de espera](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Lista de comprobación para compartir un traslado](/es/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2025-11-14T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-003",
    "slug": "minibus-team-coordination",
    "locale": "fr",
    "title": "Préparer le transfert d’un petit groupe",
    "summary": "Demandez un devis pour tout le groupe, bagages et accessibilité compris. Désignez un contact et vérifiez les conditions d’annulation.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Préparer le transfert d’un petit groupe",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Demandez un devis pour tout le groupe, bagages et accessibilité compris. Désignez un contact et vérifiez les conditions d’annulation.",
      "Cojauny prépare une bêta pour relier des personnes ayant des projets de vol compatibles. Ce guide donne des conseils pratiques ; il ne prouve pas la disponibilité de fonctions, partenariats ou économies mesurées.",
      "Vérifiez date, terminal, horaire et destination. Des personnes sur le même vol peuvent avoir des trajets, bagages et heures de départ différents. Fixez une limite d’attente et un rendez-vous public et autorisé.",
      "Consultez les règles de l’aéroport et du transporteur autorisé. Confirmez places, bagages, accessibilité et prix total avant de réserver. Gardez une alternative indépendante. Ne publiez ni documents d’identité, ni cartes d’embarquement, ni données bancaires dans le groupe.",
      "Un e-mail confirmé ne prouve pas l’identité et ne garantit pas le comportement. Supprimer un chat n’efface pas les captures ou copies des autres. Consultez les règles du service et partagez seulement le nécessaire.",
      "[Inscrivez-vous sur la liste d’attente](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Liste de contrôle pour partager un transfert](/fr/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2025-11-14T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-003",
    "slug": "minibus-team-coordination",
    "locale": "de",
    "title": "Transfer für eine kleine Gruppe planen",
    "summary": "Fordere ein Angebot für die ganze Gruppe mit Gepäck und Barrierefreiheit an. Benenne eine Kontaktperson und prüfe Stornobedingungen.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Transfer für eine kleine Gruppe planen",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Fordere ein Angebot für die ganze Gruppe mit Gepäck und Barrierefreiheit an. Benenne eine Kontaktperson und prüfe Stornobedingungen.",
      "Cojauny bereitet eine Beta vor, die Menschen mit passenden Flugplänen verbinden soll. Dieser Leitfaden bietet praktische Hinweise; er belegt keine verfügbaren Funktionen, Kooperationen oder gemessenen Einsparungen.",
      "Prüfe Datum, Terminal, Uhrzeit und Ziel. Menschen auf demselben Flug können verschiedene Ziele, Gepäckmengen oder Abfahrtszeiten haben. Vereinbart eine Wartefrist und einen öffentlichen, erlaubten Treffpunkt.",
      "Prüfe Flughafenregeln und Bedingungen des zugelassenen Anbieters. Kläre Sitzplätze, Gepäckraum, Barrierefreiheit und Gesamtpreis vor der Buchung. Halte eine unabhängige Alternative bereit. Veröffentliche keine Ausweise, Bordkarten oder Bankdaten in der Gruppe.",
      "Eine bestätigte E-Mail-Adresse ist kein Identitätsnachweis und garantiert kein Verhalten. Gelöschte Chats entfernen keine fremden Screenshots oder Kopien. Prüfe die Regeln des Dienstes und teile nur nötige Daten.",
      "[Trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch einen bestimmten Flughafen oder Starttermin.",
      "## Weitere praktische Tipps",
      "[Checkliste für einen gemeinsamen Flughafentransfer](/de/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2025-11-14T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-004",
    "slug": "real-time-location-sharing",
    "locale": "en",
    "title": "Sharing your location for a meeting",
    "summary": "A fixed pin may be enough. If another tool supports live location, limit its duration and switch it off afterwards. This capability is not confirmed for the beta.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Sharing your location for a meeting",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "A fixed pin may be enough. If another tool supports live location, limit its duration and switch it off afterwards. This capability is not confirmed for the beta.",
      "Cojauny is preparing a beta to connect people with compatible flight plans. This guide offers practical advice; it does not establish available features, transport partnerships or measured savings.",
      "Check date, terminal, timing and destination. People on the same flight may need different routes, carry different luggage or leave at different times. Agree on a waiting deadline and a public, permitted meeting point.",
      "Check the airport rules and licensed operator’s conditions. Confirm seats, luggage space, accessibility and total price before booking. Keep an independent backup when details remain uncertain. Do not publish identity documents, boarding passes or bank details in the group.",
      "A confirmed email does not establish someone’s identity or guarantee their behaviour. Deleting a chat does not erase other people’s screenshots or copies. Check the service’s policies and share only what coordination requires.",
      "[Join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[A checklist for sharing an airport ride](/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2025-11-15T11:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-004",
    "slug": "real-time-location-sharing",
    "locale": "es",
    "title": "Compartir ubicación durante un encuentro",
    "summary": "Un punto fijo puede bastar. Si otra herramienta permite ubicación en directo, limita la duración y desactívala después. Esta capacidad no está confirmada para la beta.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Compartir ubicación durante un encuentro",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Un punto fijo puede bastar. Si otra herramienta permite ubicación en directo, limita la duración y desactívala después. Esta capacidad no está confirmada para la beta.",
      "Cojauny prepara una beta para conectar a personas con planes de vuelo compatibles. Esta guía ofrece consejos de organización; no acredita funciones disponibles, operadores asociados ni resultados de ahorro.",
      "Comprueba fecha, terminal, hora y destino. Dos personas con el mismo vuelo pueden necesitar rutas diferentes, llevar distinto equipaje o salir a horas distintas. Acuerda una hora límite de espera y un punto de encuentro público y permitido.",
      "Consulta las condiciones del aeropuerto y del operador autorizado. Confirma plazas, espacio de equipaje, accesibilidad y precio total antes de reservar. Si faltan datos, conserva una alternativa independiente. No publiques documentos, tarjetas de embarque ni datos bancarios en el grupo.",
      "Un correo confirmado no demuestra la identidad de alguien ni garantiza su comportamiento. La eliminación de un chat tampoco borra capturas o copias ajenas. Consulta las políticas del servicio que utilices y comparte solo lo necesario.",
      "[Apúntate a la lista de espera](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Lista de comprobación para compartir un traslado](/es/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2025-11-15T11:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-004",
    "slug": "real-time-location-sharing",
    "locale": "fr",
    "title": "Partager sa position pour un rendez-vous",
    "summary": "Un point fixe peut suffire. Limitez la durée du partage en direct et désactivez-le ensuite. Cette fonction n’est pas confirmée pour la bêta.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Partager sa position pour un rendez-vous",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Un point fixe peut suffire. Limitez la durée du partage en direct et désactivez-le ensuite. Cette fonction n’est pas confirmée pour la bêta.",
      "Cojauny prépare une bêta pour relier des personnes ayant des projets de vol compatibles. Ce guide donne des conseils pratiques ; il ne prouve pas la disponibilité de fonctions, partenariats ou économies mesurées.",
      "Vérifiez date, terminal, horaire et destination. Des personnes sur le même vol peuvent avoir des trajets, bagages et heures de départ différents. Fixez une limite d’attente et un rendez-vous public et autorisé.",
      "Consultez les règles de l’aéroport et du transporteur autorisé. Confirmez places, bagages, accessibilité et prix total avant de réserver. Gardez une alternative indépendante. Ne publiez ni documents d’identité, ni cartes d’embarquement, ni données bancaires dans le groupe.",
      "Un e-mail confirmé ne prouve pas l’identité et ne garantit pas le comportement. Supprimer un chat n’efface pas les captures ou copies des autres. Consultez les règles du service et partagez seulement le nécessaire.",
      "[Inscrivez-vous sur la liste d’attente](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Liste de contrôle pour partager un transfert](/fr/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2025-11-15T11:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-004",
    "slug": "real-time-location-sharing",
    "locale": "de",
    "title": "Standort für ein Treffen teilen",
    "summary": "Ein fester Treffpunkt kann genügen. Begrenzt bei Live-Standortfreigabe die Dauer und beendet sie danach. Diese Funktion ist für die Beta nicht bestätigt.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Standort für ein Treffen teilen",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Ein fester Treffpunkt kann genügen. Begrenzt bei Live-Standortfreigabe die Dauer und beendet sie danach. Diese Funktion ist für die Beta nicht bestätigt.",
      "Cojauny bereitet eine Beta vor, die Menschen mit passenden Flugplänen verbinden soll. Dieser Leitfaden bietet praktische Hinweise; er belegt keine verfügbaren Funktionen, Kooperationen oder gemessenen Einsparungen.",
      "Prüfe Datum, Terminal, Uhrzeit und Ziel. Menschen auf demselben Flug können verschiedene Ziele, Gepäckmengen oder Abfahrtszeiten haben. Vereinbart eine Wartefrist und einen öffentlichen, erlaubten Treffpunkt.",
      "Prüfe Flughafenregeln und Bedingungen des zugelassenen Anbieters. Kläre Sitzplätze, Gepäckraum, Barrierefreiheit und Gesamtpreis vor der Buchung. Halte eine unabhängige Alternative bereit. Veröffentliche keine Ausweise, Bordkarten oder Bankdaten in der Gruppe.",
      "Eine bestätigte E-Mail-Adresse ist kein Identitätsnachweis und garantiert kein Verhalten. Gelöschte Chats entfernen keine fremden Screenshots oder Kopien. Prüfe die Regeln des Dienstes und teile nur nötige Daten.",
      "[Trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch einen bestimmten Flughafen oder Starttermin.",
      "## Weitere praktische Tipps",
      "[Checkliste für einen gemeinsamen Flughafentransfer](/de/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2025-11-15T11:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-005",
    "slug": "ephemeral-group-chat",
    "locale": "en",
    "title": "What to share in a travel chat",
    "summary": "Keep the chat focused on timing, meeting points and changes. Do not assume offline access or automatic deletion; check the service’s features.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "What to share in a travel chat",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Keep the chat focused on timing, meeting points and changes. Do not assume offline access or automatic deletion; check the service’s features.",
      "Cojauny is preparing a beta to connect people with compatible flight plans. This guide offers practical advice; it does not establish available features, transport partnerships or measured savings.",
      "Check date, terminal, timing and destination. People on the same flight may need different routes, carry different luggage or leave at different times. Agree on a waiting deadline and a public, permitted meeting point.",
      "Check the airport rules and licensed operator’s conditions. Confirm seats, luggage space, accessibility and total price before booking. Keep an independent backup when details remain uncertain. Do not publish identity documents, boarding passes or bank details in the group.",
      "A confirmed email does not establish someone’s identity or guarantee their behaviour. Deleting a chat does not erase other people’s screenshots or copies. Check the service’s policies and share only what coordination requires.",
      "[Join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[A checklist for sharing an airport ride](/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2025-11-16T12:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-005",
    "slug": "ephemeral-group-chat",
    "locale": "es",
    "title": "Qué compartir en un chat de viaje",
    "summary": "Mantén el chat centrado en hora, encuentro y cambios. No presupongas acceso sin conexión ni borrado automático; verifica las funciones del servicio.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Qué compartir en un chat de viaje",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Mantén el chat centrado en hora, encuentro y cambios. No presupongas acceso sin conexión ni borrado automático; verifica las funciones del servicio.",
      "Cojauny prepara una beta para conectar a personas con planes de vuelo compatibles. Esta guía ofrece consejos de organización; no acredita funciones disponibles, operadores asociados ni resultados de ahorro.",
      "Comprueba fecha, terminal, hora y destino. Dos personas con el mismo vuelo pueden necesitar rutas diferentes, llevar distinto equipaje o salir a horas distintas. Acuerda una hora límite de espera y un punto de encuentro público y permitido.",
      "Consulta las condiciones del aeropuerto y del operador autorizado. Confirma plazas, espacio de equipaje, accesibilidad y precio total antes de reservar. Si faltan datos, conserva una alternativa independiente. No publiques documentos, tarjetas de embarque ni datos bancarios en el grupo.",
      "Un correo confirmado no demuestra la identidad de alguien ni garantiza su comportamiento. La eliminación de un chat tampoco borra capturas o copias ajenas. Consulta las políticas del servicio que utilices y comparte solo lo necesario.",
      "[Apúntate a la lista de espera](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Lista de comprobación para compartir un traslado](/es/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2025-11-16T12:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-005",
    "slug": "ephemeral-group-chat",
    "locale": "fr",
    "title": "Que partager dans un groupe de voyage",
    "summary": "Limitez le chat aux horaires, au rendez-vous et aux changements. Vérifiez les fonctions avant de supposer un accès hors ligne ou une suppression automatique.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Que partager dans un groupe de voyage",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Limitez le chat aux horaires, au rendez-vous et aux changements. Vérifiez les fonctions avant de supposer un accès hors ligne ou une suppression automatique.",
      "Cojauny prépare une bêta pour relier des personnes ayant des projets de vol compatibles. Ce guide donne des conseils pratiques ; il ne prouve pas la disponibilité de fonctions, partenariats ou économies mesurées.",
      "Vérifiez date, terminal, horaire et destination. Des personnes sur le même vol peuvent avoir des trajets, bagages et heures de départ différents. Fixez une limite d’attente et un rendez-vous public et autorisé.",
      "Consultez les règles de l’aéroport et du transporteur autorisé. Confirmez places, bagages, accessibilité et prix total avant de réserver. Gardez une alternative indépendante. Ne publiez ni documents d’identité, ni cartes d’embarquement, ni données bancaires dans le groupe.",
      "Un e-mail confirmé ne prouve pas l’identité et ne garantit pas le comportement. Supprimer un chat n’efface pas les captures ou copies des autres. Consultez les règles du service et partagez seulement le nécessaire.",
      "[Inscrivez-vous sur la liste d’attente](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Liste de contrôle pour partager un transfert](/fr/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2025-11-16T12:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-005",
    "slug": "ephemeral-group-chat",
    "locale": "de",
    "title": "Was in einen Reisechat gehört",
    "summary": "Konzentriere den Chat auf Zeiten, Treffpunkt und Änderungen. Offline-Zugang oder automatische Löschung sind beim Dienst zu prüfen.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Was in einen Reisechat gehört",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Konzentriere den Chat auf Zeiten, Treffpunkt und Änderungen. Offline-Zugang oder automatische Löschung sind beim Dienst zu prüfen.",
      "Cojauny bereitet eine Beta vor, die Menschen mit passenden Flugplänen verbinden soll. Dieser Leitfaden bietet praktische Hinweise; er belegt keine verfügbaren Funktionen, Kooperationen oder gemessenen Einsparungen.",
      "Prüfe Datum, Terminal, Uhrzeit und Ziel. Menschen auf demselben Flug können verschiedene Ziele, Gepäckmengen oder Abfahrtszeiten haben. Vereinbart eine Wartefrist und einen öffentlichen, erlaubten Treffpunkt.",
      "Prüfe Flughafenregeln und Bedingungen des zugelassenen Anbieters. Kläre Sitzplätze, Gepäckraum, Barrierefreiheit und Gesamtpreis vor der Buchung. Halte eine unabhängige Alternative bereit. Veröffentliche keine Ausweise, Bordkarten oder Bankdaten in der Gruppe.",
      "Eine bestätigte E-Mail-Adresse ist kein Identitätsnachweis und garantiert kein Verhalten. Gelöschte Chats entfernen keine fremden Screenshots oder Kopien. Prüfe die Regeln des Dienstes und teile nur nötige Daten.",
      "[Trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch einen bestimmten Flughafen oder Starttermin.",
      "## Weitere praktische Tipps",
      "[Checkliste für einen gemeinsamen Flughafentransfer](/de/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2025-11-16T12:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-006",
    "slug": "automatic-cost-splitting",
    "locale": "en",
    "title": "Splitting transport costs clearly",
    "summary": "For an illustrative €40 total, two pay €20 each and four €10 each. With three, two pay €13.33 and one €13.34. This is not a real fare or guaranteed saving.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Splitting transport costs clearly",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "For an illustrative €40 total, two pay €20 each and four €10 each. With three, two pay €13.33 and one €13.34. This is not a real fare or guaranteed saving.",
      "Cojauny is preparing a beta to connect people with compatible flight plans. This guide offers practical advice; it does not establish available features, transport partnerships or measured savings.",
      "Check date, terminal, timing and destination. People on the same flight may need different routes, carry different luggage or leave at different times. Agree on a waiting deadline and a public, permitted meeting point.",
      "Check the airport rules and licensed operator’s conditions. Confirm seats, luggage space, accessibility and total price before booking. Keep an independent backup when details remain uncertain. Do not publish identity documents, boarding passes or bank details in the group.",
      "A confirmed email does not establish someone’s identity or guarantee their behaviour. Deleting a chat does not erase other people’s screenshots or copies. Check the service’s policies and share only what coordination requires.",
      "[Join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[How to split an airport taxi fare](/blog/split-airport-taxi-cost)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2025-11-17T13:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-006",
    "slug": "automatic-cost-splitting",
    "locale": "es",
    "title": "Repartir gastos de transporte con claridad",
    "summary": "Para un total ilustrativo de 40 €, dos pagan 20 € cada uno y cuatro, 10 €. Con tres, dos pagan 13,33 € y uno 13,34 €. No es una tarifa real ni un ahorro garantizado.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Repartir gastos de transporte con claridad",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Para un total ilustrativo de 40 €, dos pagan 20 € cada uno y cuatro, 10 €. Con tres, dos pagan 13,33 € y uno 13,34 €. No es una tarifa real ni un ahorro garantizado.",
      "Cojauny prepara una beta para conectar a personas con planes de vuelo compatibles. Esta guía ofrece consejos de organización; no acredita funciones disponibles, operadores asociados ni resultados de ahorro.",
      "Comprueba fecha, terminal, hora y destino. Dos personas con el mismo vuelo pueden necesitar rutas diferentes, llevar distinto equipaje o salir a horas distintas. Acuerda una hora límite de espera y un punto de encuentro público y permitido.",
      "Consulta las condiciones del aeropuerto y del operador autorizado. Confirma plazas, espacio de equipaje, accesibilidad y precio total antes de reservar. Si faltan datos, conserva una alternativa independiente. No publiques documentos, tarjetas de embarque ni datos bancarios en el grupo.",
      "Un correo confirmado no demuestra la identidad de alguien ni garantiza su comportamiento. La eliminación de un chat tampoco borra capturas o copias ajenas. Consulta las políticas del servicio que utilices y comparte solo lo necesario.",
      "[Apúntate a la lista de espera](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Cómo repartir el coste de un taxi al aeropuerto](/es/blog/split-airport-taxi-cost)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2025-11-17T13:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-006",
    "slug": "automatic-cost-splitting",
    "locale": "fr",
    "title": "Répartir clairement les frais de transport",
    "summary": "Pour un total illustratif de 40 €, deux paient 20 € chacun et quatre 10 €. À trois, deux paient 13,33 € et un 13,34 €. Ce n’est pas un tarif réel ni une économie garantie.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Répartir clairement les frais de transport",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Pour un total illustratif de 40 €, deux paient 20 € chacun et quatre 10 €. À trois, deux paient 13,33 € et un 13,34 €. Ce n’est pas un tarif réel ni une économie garantie.",
      "Cojauny prépare une bêta pour relier des personnes ayant des projets de vol compatibles. Ce guide donne des conseils pratiques ; il ne prouve pas la disponibilité de fonctions, partenariats ou économies mesurées.",
      "Vérifiez date, terminal, horaire et destination. Des personnes sur le même vol peuvent avoir des trajets, bagages et heures de départ différents. Fixez une limite d’attente et un rendez-vous public et autorisé.",
      "Consultez les règles de l’aéroport et du transporteur autorisé. Confirmez places, bagages, accessibilité et prix total avant de réserver. Gardez une alternative indépendante. Ne publiez ni documents d’identité, ni cartes d’embarquement, ni données bancaires dans le groupe.",
      "Un e-mail confirmé ne prouve pas l’identité et ne garantit pas le comportement. Supprimer un chat n’efface pas les captures ou copies des autres. Consultez les règles du service et partagez seulement le nécessaire.",
      "[Inscrivez-vous sur la liste d’attente](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Comment partager le prix d’un taxi à l’aéroport](/fr/blog/split-airport-taxi-cost)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2025-11-17T13:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-006",
    "slug": "automatic-cost-splitting",
    "locale": "de",
    "title": "Fahrtkosten nachvollziehbar teilen",
    "summary": "Bei einem Beispielgesamtpreis von 40 € zahlen zwei je 20 € und vier je 10 €. Bei drei zahlen zwei je 13,33 € und eine Person 13,34 €. Kein echter Tarif oder garantierter Vorteil.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Fahrtkosten nachvollziehbar teilen",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Bei einem Beispielgesamtpreis von 40 € zahlen zwei je 20 € und vier je 10 €. Bei drei zahlen zwei je 13,33 € und eine Person 13,34 €. Kein echter Tarif oder garantierter Vorteil.",
      "Cojauny bereitet eine Beta vor, die Menschen mit passenden Flugplänen verbinden soll. Dieser Leitfaden bietet praktische Hinweise; er belegt keine verfügbaren Funktionen, Kooperationen oder gemessenen Einsparungen.",
      "Prüfe Datum, Terminal, Uhrzeit und Ziel. Menschen auf demselben Flug können verschiedene Ziele, Gepäckmengen oder Abfahrtszeiten haben. Vereinbart eine Wartefrist und einen öffentlichen, erlaubten Treffpunkt.",
      "Prüfe Flughafenregeln und Bedingungen des zugelassenen Anbieters. Kläre Sitzplätze, Gepäckraum, Barrierefreiheit und Gesamtpreis vor der Buchung. Halte eine unabhängige Alternative bereit. Veröffentliche keine Ausweise, Bordkarten oder Bankdaten in der Gruppe.",
      "Eine bestätigte E-Mail-Adresse ist kein Identitätsnachweis und garantiert kein Verhalten. Gelöschte Chats entfernen keine fremden Screenshots oder Kopien. Prüfe die Regeln des Dienstes und teile nur nötige Daten.",
      "[Trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch einen bestimmten Flughafen oder Starttermin.",
      "## Weitere praktische Tipps",
      "[Kosten für ein Flughafentaxi aufteilen](/de/blog/split-airport-taxi-cost)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2025-11-17T13:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-007",
    "slug": "share-taxi-madrid-barajas",
    "locale": "en",
    "title": "Planning a transfer at Madrid-Barajas",
    "summary": "Check your arrival terminal at Madrid-Barajas and agree where to meet before heading to the taxi pickup area.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Planning a transfer at Madrid-Barajas",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "If you agree to meet “at arrivals” in Madrid-Barajas, could everyone find the same spot? Check the terminal and permitted pickup areas on the official airport website. Choose a public landmark inside the terminal and agree how to reach the taxi together. If the terminal changes, confirm the new meeting point with everyone.",
      "Cojauny is preparing a beta to connect people with compatible flight plans. This guide offers practical advice; it does not establish available features, transport partnerships or measured savings.",
      "Check date, terminal, timing and destination. People on the same flight may need different routes, carry different luggage or leave at different times. Agree on a waiting deadline and a public, permitted meeting point.",
      "Check the airport rules and licensed operator’s conditions. Confirm seats, luggage space, accessibility and total price before booking. Keep an independent backup when details remain uncertain. Do not publish identity documents, boarding passes or bank details in the group.",
      "A confirmed email does not establish someone’s identity or guarantee their behaviour. Deleting a chat does not erase other people’s screenshots or copies. Check the service’s policies and share only what coordination requires.",
      "[Join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[Taxi, train or shared transfer: how to choose](/blog/airport-transfer-options)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-007",
    "slug": "share-taxi-madrid-barajas",
    "locale": "es",
    "title": "Preparar un traslado en Madrid-Barajas",
    "summary": "Comprueba en qué terminal aterrizas en Madrid-Barajas y acuerda dónde reuniros antes de ir a la zona de recogida del taxi.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Preparar un traslado en Madrid-Barajas",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Si quedáis «en llegadas» en Madrid-Barajas, ¿sabría cada persona adónde ir? Consulta la terminal y las zonas de recogida permitidas en la web oficial del aeropuerto. Elegid un punto de referencia público dentro de la terminal para ir juntos al taxi. Si cambia la terminal, confirmad el nuevo punto con todo el grupo.",
      "Cojauny prepara una beta para conectar a personas con planes de vuelo compatibles. Esta guía ofrece consejos de organización; no acredita funciones disponibles, operadores asociados ni resultados de ahorro.",
      "Comprueba fecha, terminal, hora y destino. Dos personas con el mismo vuelo pueden necesitar rutas diferentes, llevar distinto equipaje o salir a horas distintas. Acuerda una hora límite de espera y un punto de encuentro público y permitido.",
      "Consulta las condiciones del aeropuerto y del operador autorizado. Confirma plazas, espacio de equipaje, accesibilidad y precio total antes de reservar. Si faltan datos, conserva una alternativa independiente. No publiques documentos, tarjetas de embarque ni datos bancarios en el grupo.",
      "Un correo confirmado no demuestra la identidad de alguien ni garantiza su comportamiento. La eliminación de un chat tampoco borra capturas o copias ajenas. Consulta las políticas del servicio que utilices y comparte solo lo necesario.",
      "[Apúntate a la lista de espera](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Taxi, tren o traslado compartido: cómo elegir](/es/blog/airport-transfer-options)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-007",
    "slug": "share-taxi-madrid-barajas",
    "locale": "fr",
    "title": "Préparer un transfert à Madrid-Barajas",
    "summary": "À Madrid-Barajas, vérifiez votre terminal d’arrivée et convenez d’un lieu de rendez-vous avant de rejoindre le taxi.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Préparer un transfert à Madrid-Barajas",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Si vous vous donnez rendez-vous « aux arrivées » à Madrid-Barajas, tout le monde saura-t-il où aller ? Vérifiez le terminal et les zones de prise en charge autorisées sur le site officiel de l’aéroport. Choisissez un repère visible dans la partie publique du terminal pour rejoindre le taxi ensemble. Si le terminal change, confirmez le nouveau point de rendez-vous avec le groupe.",
      "Cojauny prépare une bêta pour relier des personnes ayant des projets de vol compatibles. Ce guide donne des conseils pratiques ; il ne prouve pas la disponibilité de fonctions, partenariats ou économies mesurées.",
      "Vérifiez date, terminal, horaire et destination. Des personnes sur le même vol peuvent avoir des trajets, bagages et heures de départ différents. Fixez une limite d’attente et un rendez-vous public et autorisé.",
      "Consultez les règles de l’aéroport et du transporteur autorisé. Confirmez places, bagages, accessibilité et prix total avant de réserver. Gardez une alternative indépendante. Ne publiez ni documents d’identité, ni cartes d’embarquement, ni données bancaires dans le groupe.",
      "Un e-mail confirmé ne prouve pas l’identité et ne garantit pas le comportement. Supprimer un chat n’efface pas les captures ou copies des autres. Consultez les règles du service et partagez seulement le nécessaire.",
      "[Inscrivez-vous sur la liste d’attente](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Taxi, train ou transfert partagé : comment choisir](/fr/blog/airport-transfer-options)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-007",
    "slug": "share-taxi-madrid-barajas",
    "locale": "de",
    "title": "Transfer in Madrid-Barajas planen",
    "summary": "Prüft in Madrid-Barajas euer Ankunftsterminal und vereinbart einen Treffpunkt, von dem aus ihr gemeinsam zum Taxi geht.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Transfer in Madrid-Barajas planen",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Würdet ihr euch in Madrid-Barajas finden, wenn ihr nur „bei der Ankunft“ vereinbart? Prüft das Terminal und die erlaubten Abholbereiche auf der offiziellen Flughafenwebsite. Wählt einen gut erkennbaren Treffpunkt im öffentlichen Bereich des Terminals und geht gemeinsam zum Taxi. Wechselt das Terminal, bestätigt den neuen Treffpunkt in der Gruppe.",
      "Cojauny bereitet eine Beta vor, die Menschen mit passenden Flugplänen verbinden soll. Dieser Leitfaden bietet praktische Hinweise; er belegt keine verfügbaren Funktionen, Kooperationen oder gemessenen Einsparungen.",
      "Prüfe Datum, Terminal, Uhrzeit und Ziel. Menschen auf demselben Flug können verschiedene Ziele, Gepäckmengen oder Abfahrtszeiten haben. Vereinbart eine Wartefrist und einen öffentlichen, erlaubten Treffpunkt.",
      "Prüfe Flughafenregeln und Bedingungen des zugelassenen Anbieters. Kläre Sitzplätze, Gepäckraum, Barrierefreiheit und Gesamtpreis vor der Buchung. Halte eine unabhängige Alternative bereit. Veröffentliche keine Ausweise, Bordkarten oder Bankdaten in der Gruppe.",
      "Eine bestätigte E-Mail-Adresse ist kein Identitätsnachweis und garantiert kein Verhalten. Gelöschte Chats entfernen keine fremden Screenshots oder Kopien. Prüfe die Regeln des Dienstes und teile nur nötige Daten.",
      "[Trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch einen bestimmten Flughafen oder Starttermin.",
      "## Weitere praktische Tipps",
      "[Taxi, Bahn oder geteilter Transfer: So entscheidest du](/de/blog/airport-transfer-options)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-008",
    "slug": "share-taxi-london-heathrow",
    "locale": "en",
    "title": "Planning a transfer at Heathrow",
    "summary": "Sharing a taxi from Heathrow? Agree how long to wait for luggage and what to do if someone misses the pickup.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Planning a transfer at Heathrow",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "At Heathrow, someone travelling with hand luggage may be ready while another passenger is still waiting for a suitcase. Check the terminal and pickup area on the official airport website. Agree on a departure time and a deadline for updates. Check fares and timetables for a separate journey in case a bag is delayed.",
      "Cojauny is preparing a beta to connect people with compatible flight plans. This guide offers practical advice; it does not establish available features, transport partnerships or measured savings.",
      "Check date, terminal, timing and destination. People on the same flight may need different routes, carry different luggage or leave at different times. Agree on a waiting deadline and a public, permitted meeting point.",
      "Check the airport rules and licensed operator’s conditions. Confirm seats, luggage space, accessibility and total price before booking. Keep an independent backup when details remain uncertain. Do not publish identity documents, boarding passes or bank details in the group.",
      "A confirmed email does not establish someone’s identity or guarantee their behaviour. Deleting a chat does not erase other people’s screenshots or copies. Check the service’s policies and share only what coordination requires.",
      "[Join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[Taxi, train or shared transfer: how to choose](/blog/airport-transfer-options)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-008",
    "slug": "share-taxi-london-heathrow",
    "locale": "es",
    "title": "Preparar un traslado en Heathrow",
    "summary": "Si compartes taxi desde Heathrow, acuerda cuánto esperar por las maletas y qué hacer si alguien no llega a la hora de recogida.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Preparar un traslado en Heathrow",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "En Heathrow, quien viaja con equipaje de mano puede estar listo mientras otra persona sigue esperando su maleta. Consulta la terminal y la zona de recogida en la web oficial del aeropuerto. Acordad a qué hora salir y hasta cuándo podéis avisar de un retraso. Comprueba horarios y tarifas para viajar por tu cuenta si la maleta tarda en llegar.",
      "Cojauny prepara una beta para conectar a personas con planes de vuelo compatibles. Esta guía ofrece consejos de organización; no acredita funciones disponibles, operadores asociados ni resultados de ahorro.",
      "Comprueba fecha, terminal, hora y destino. Dos personas con el mismo vuelo pueden necesitar rutas diferentes, llevar distinto equipaje o salir a horas distintas. Acuerda una hora límite de espera y un punto de encuentro público y permitido.",
      "Consulta las condiciones del aeropuerto y del operador autorizado. Confirma plazas, espacio de equipaje, accesibilidad y precio total antes de reservar. Si faltan datos, conserva una alternativa independiente. No publiques documentos, tarjetas de embarque ni datos bancarios en el grupo.",
      "Un correo confirmado no demuestra la identidad de alguien ni garantiza su comportamiento. La eliminación de un chat tampoco borra capturas o copias ajenas. Consulta las políticas del servicio que utilices y comparte solo lo necesario.",
      "[Apúntate a la lista de espera](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Taxi, tren o traslado compartido: cómo elegir](/es/blog/airport-transfer-options)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-008",
    "slug": "share-taxi-london-heathrow",
    "locale": "fr",
    "title": "Préparer un transfert à Heathrow",
    "summary": "Pour partager un taxi au départ de Heathrow, fixez une limite d’attente pour les bagages et prévoyez une solution en cas de retard.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Préparer un transfert à Heathrow",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "À Heathrow, une personne qui voyage avec un bagage à main peut être prête alors qu’une autre attend encore sa valise. Vérifiez le terminal et la zone de prise en charge sur le site officiel de l’aéroport. Fixez une heure de départ et une heure limite pour prévenir le groupe d’un retard. Consultez les tarifs et les horaires pour repartir de votre côté si votre valise tarde à arriver.",
      "Cojauny prépare une bêta pour relier des personnes ayant des projets de vol compatibles. Ce guide donne des conseils pratiques ; il ne prouve pas la disponibilité de fonctions, partenariats ou économies mesurées.",
      "Vérifiez date, terminal, horaire et destination. Des personnes sur le même vol peuvent avoir des trajets, bagages et heures de départ différents. Fixez une limite d’attente et un rendez-vous public et autorisé.",
      "Consultez les règles de l’aéroport et du transporteur autorisé. Confirmez places, bagages, accessibilité et prix total avant de réserver. Gardez une alternative indépendante. Ne publiez ni documents d’identité, ni cartes d’embarquement, ni données bancaires dans le groupe.",
      "Un e-mail confirmé ne prouve pas l’identité et ne garantit pas le comportement. Supprimer un chat n’efface pas les captures ou copies des autres. Consultez les règles du service et partagez seulement le nécessaire.",
      "[Inscrivez-vous sur la liste d’attente](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Taxi, train ou transfert partagé : comment choisir](/fr/blog/airport-transfer-options)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-008",
    "slug": "share-taxi-london-heathrow",
    "locale": "de",
    "title": "Transfer in Heathrow planen",
    "summary": "Wie lange wartet ihr in Heathrow auf das Gepäck? Vereinbart vor der gemeinsamen Taxifahrt, was bei einer Verspätung passiert.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Transfer in Heathrow planen",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Wer in Heathrow nur Handgepäck dabeihat, ist vielleicht schon startklar, während andere noch auf ihren Koffer warten. Prüft Terminal und Abholbereich auf der offiziellen Flughafenwebsite. Legt fest, wann ihr losfahrt und bis wann ihr der Gruppe Bescheid gebt, falls es später wird. Prüft für diesen Fall auch Preise und Fahrpläne für die Weiterfahrt auf eigene Faust.",
      "Cojauny bereitet eine Beta vor, die Menschen mit passenden Flugplänen verbinden soll. Dieser Leitfaden bietet praktische Hinweise; er belegt keine verfügbaren Funktionen, Kooperationen oder gemessenen Einsparungen.",
      "Prüfe Datum, Terminal, Uhrzeit und Ziel. Menschen auf demselben Flug können verschiedene Ziele, Gepäckmengen oder Abfahrtszeiten haben. Vereinbart eine Wartefrist und einen öffentlichen, erlaubten Treffpunkt.",
      "Prüfe Flughafenregeln und Bedingungen des zugelassenen Anbieters. Kläre Sitzplätze, Gepäckraum, Barrierefreiheit und Gesamtpreis vor der Buchung. Halte eine unabhängige Alternative bereit. Veröffentliche keine Ausweise, Bordkarten oder Bankdaten in der Gruppe.",
      "Eine bestätigte E-Mail-Adresse ist kein Identitätsnachweis und garantiert kein Verhalten. Gelöschte Chats entfernen keine fremden Screenshots oder Kopien. Prüfe die Regeln des Dienstes und teile nur nötige Daten.",
      "[Trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch einen bestimmten Flughafen oder Starttermin.",
      "## Weitere praktische Tipps",
      "[Taxi, Bahn oder geteilter Transfer: So entscheidest du](/de/blog/airport-transfer-options)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-009",
    "slug": "share-taxi-amsterdam-schiphol",
    "locale": "en",
    "title": "Planning a transfer at Schiphol",
    "summary": "Before sharing a taxi from Schiphol, compare your destinations and ask the operator for the total fare including any extra stops.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Planning a transfer at Schiphol",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Two travellers leaving Schiphol for different addresses may need a detour. Agree on the order of the stops and ask a licensed operator whether the quoted price covers them all. Compare your share with the cost of travelling separately. Check the official airport website for the pickup area and confirm the time with the operator.",
      "Cojauny is preparing a beta to connect people with compatible flight plans. This guide offers practical advice; it does not establish available features, transport partnerships or measured savings.",
      "Check date, terminal, timing and destination. People on the same flight may need different routes, carry different luggage or leave at different times. Agree on a waiting deadline and a public, permitted meeting point.",
      "Check the airport rules and licensed operator’s conditions. Confirm seats, luggage space, accessibility and total price before booking. Keep an independent backup when details remain uncertain. Do not publish identity documents, boarding passes or bank details in the group.",
      "A confirmed email does not establish someone’s identity or guarantee their behaviour. Deleting a chat does not erase other people’s screenshots or copies. Check the service’s policies and share only what coordination requires.",
      "[Join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[Taxi, train or shared transfer: how to choose](/blog/airport-transfer-options)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-009",
    "slug": "share-taxi-amsterdam-schiphol",
    "locale": "es",
    "title": "Preparar un traslado en Schiphol",
    "summary": "Antes de compartir taxi desde Schiphol, comparad destinos y preguntad al operador cuánto cuesta el trayecto con todas las paradas.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Preparar un traslado en Schiphol",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Si salís de Schiphol hacia dos direcciones distintas, puede que haga falta un desvío. Acordad el orden de las paradas y preguntad a un operador autorizado si el precio incluye todas. Compara tu parte con el coste de viajar por separado. Consulta la zona de recogida en la web oficial del aeropuerto y confirma la hora con el operador.",
      "Cojauny prepara una beta para conectar a personas con planes de vuelo compatibles. Esta guía ofrece consejos de organización; no acredita funciones disponibles, operadores asociados ni resultados de ahorro.",
      "Comprueba fecha, terminal, hora y destino. Dos personas con el mismo vuelo pueden necesitar rutas diferentes, llevar distinto equipaje o salir a horas distintas. Acuerda una hora límite de espera y un punto de encuentro público y permitido.",
      "Consulta las condiciones del aeropuerto y del operador autorizado. Confirma plazas, espacio de equipaje, accesibilidad y precio total antes de reservar. Si faltan datos, conserva una alternativa independiente. No publiques documentos, tarjetas de embarque ni datos bancarios en el grupo.",
      "Un correo confirmado no demuestra la identidad de alguien ni garantiza su comportamiento. La eliminación de un chat tampoco borra capturas o copias ajenas. Consulta las políticas del servicio que utilices y comparte solo lo necesario.",
      "[Apúntate a la lista de espera](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Taxi, tren o traslado compartido: cómo elegir](/es/blog/airport-transfer-options)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-009",
    "slug": "share-taxi-amsterdam-schiphol",
    "locale": "fr",
    "title": "Préparer un transfert à Schiphol",
    "summary": "Avant de partager un taxi au départ de Schiphol, comparez vos destinations et demandez le prix du trajet avec tous les arrêts prévus.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Préparer un transfert à Schiphol",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Au départ de Schiphol, rejoindre deux adresses différentes peut imposer un détour. Convenez de l’ordre des arrêts et demandez à un transporteur agréé si le prix annoncé les comprend tous. Comparez votre part au coût d’un trajet individuel. Vérifiez la zone de prise en charge sur le site officiel de l’aéroport et confirmez l’heure avec le transporteur.",
      "Cojauny prépare une bêta pour relier des personnes ayant des projets de vol compatibles. Ce guide donne des conseils pratiques ; il ne prouve pas la disponibilité de fonctions, partenariats ou économies mesurées.",
      "Vérifiez date, terminal, horaire et destination. Des personnes sur le même vol peuvent avoir des trajets, bagages et heures de départ différents. Fixez une limite d’attente et un rendez-vous public et autorisé.",
      "Consultez les règles de l’aéroport et du transporteur autorisé. Confirmez places, bagages, accessibilité et prix total avant de réserver. Gardez une alternative indépendante. Ne publiez ni documents d’identité, ni cartes d’embarquement, ni données bancaires dans le groupe.",
      "Un e-mail confirmé ne prouve pas l’identité et ne garantit pas le comportement. Supprimer un chat n’efface pas les captures ou copies des autres. Consultez les règles du service et partagez seulement le nécessaire.",
      "[Inscrivez-vous sur la liste d’attente](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Taxi, train ou transfert partagé : comment choisir](/fr/blog/airport-transfer-options)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-009",
    "slug": "share-taxi-amsterdam-schiphol",
    "locale": "de",
    "title": "Transfer in Schiphol planen",
    "summary": "Vergleicht vor der gemeinsamen Taxifahrt ab Schiphol eure Ziele und fragt nach dem Gesamtpreis für die Fahrt mit allen Zwischenstopps.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Transfer in Schiphol planen",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Wenn ihr ab Schiphol zwei verschiedene Adressen ansteuert, kann ein Umweg nötig sein. Legt die Reihenfolge der Stopps fest und fragt einen zugelassenen Anbieter, ob alle im Preis enthalten sind. Vergleicht euren jeweiligen Anteil mit dem Preis für eine Einzelfahrt. Prüft den Abholbereich auf der offiziellen Flughafenwebsite und bestätigt die Uhrzeit mit dem Anbieter.",
      "Cojauny bereitet eine Beta vor, die Menschen mit passenden Flugplänen verbinden soll. Dieser Leitfaden bietet praktische Hinweise; er belegt keine verfügbaren Funktionen, Kooperationen oder gemessenen Einsparungen.",
      "Prüfe Datum, Terminal, Uhrzeit und Ziel. Menschen auf demselben Flug können verschiedene Ziele, Gepäckmengen oder Abfahrtszeiten haben. Vereinbart eine Wartefrist und einen öffentlichen, erlaubten Treffpunkt.",
      "Prüfe Flughafenregeln und Bedingungen des zugelassenen Anbieters. Kläre Sitzplätze, Gepäckraum, Barrierefreiheit und Gesamtpreis vor der Buchung. Halte eine unabhängige Alternative bereit. Veröffentliche keine Ausweise, Bordkarten oder Bankdaten in der Gruppe.",
      "Eine bestätigte E-Mail-Adresse ist kein Identitätsnachweis und garantiert kein Verhalten. Gelöschte Chats entfernen keine fremden Screenshots oder Kopien. Prüfe die Regeln des Dienstes und teile nur nötige Daten.",
      "[Trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch einen bestimmten Flughafen oder Starttermin.",
      "## Weitere praktische Tipps",
      "[Taxi, Bahn oder geteilter Transfer: So entscheidest du](/de/blog/airport-transfer-options)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-010",
    "slug": "case-study-corporate-pilot",
    "locale": "en",
    "title": "How to evaluate a company transfer pilot",
    "summary": "This is a proposed method, not a completed pilot. With permission, measure requests, completed journeys, documented costs and cancellations without publishing personal data.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "How to evaluate a company transfer pilot",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "This is a proposed method, not a completed pilot. With permission, measure requests, completed journeys, documented costs and cancellations without publishing personal data.",
      "Cojauny is preparing a beta to connect people with compatible flight plans. This guide offers practical advice; it does not establish available features, transport partnerships or measured savings.",
      "Check date, terminal, timing and destination. People on the same flight may need different routes, carry different luggage or leave at different times. Agree on a waiting deadline and a public, permitted meeting point.",
      "Check the airport rules and licensed operator’s conditions. Confirm seats, luggage space, accessibility and total price before booking. Keep an independent backup when details remain uncertain. Do not publish identity documents, boarding passes or bank details in the group.",
      "A confirmed email does not establish someone’s identity or guarantee their behaviour. Deleting a chat does not erase other people’s screenshots or copies. Check the service’s policies and share only what coordination requires.",
      "[Join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[Taxi, train or shared transfer: how to choose](/blog/airport-transfer-options)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-010",
    "slug": "case-study-corporate-pilot",
    "locale": "es",
    "title": "Cómo evaluar un piloto de traslados de empresa",
    "summary": "Este es un método propuesto, no un piloto realizado. Medid solicitudes, trayectos completados, costes documentados y cancelaciones con permiso, sin publicar datos personales.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Cómo evaluar un piloto de traslados de empresa",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Este es un método propuesto, no un piloto realizado. Medid solicitudes, trayectos completados, costes documentados y cancelaciones con permiso, sin publicar datos personales.",
      "Cojauny prepara una beta para conectar a personas con planes de vuelo compatibles. Esta guía ofrece consejos de organización; no acredita funciones disponibles, operadores asociados ni resultados de ahorro.",
      "Comprueba fecha, terminal, hora y destino. Dos personas con el mismo vuelo pueden necesitar rutas diferentes, llevar distinto equipaje o salir a horas distintas. Acuerda una hora límite de espera y un punto de encuentro público y permitido.",
      "Consulta las condiciones del aeropuerto y del operador autorizado. Confirma plazas, espacio de equipaje, accesibilidad y precio total antes de reservar. Si faltan datos, conserva una alternativa independiente. No publiques documentos, tarjetas de embarque ni datos bancarios en el grupo.",
      "Un correo confirmado no demuestra la identidad de alguien ni garantiza su comportamiento. La eliminación de un chat tampoco borra capturas o copias ajenas. Consulta las políticas del servicio que utilices y comparte solo lo necesario.",
      "[Apúntate a la lista de espera](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Taxi, tren o traslado compartido: cómo elegir](/es/blog/airport-transfer-options)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-010",
    "slug": "case-study-corporate-pilot",
    "locale": "fr",
    "title": "Évaluer un pilote de transferts professionnels",
    "summary": "Il s’agit d’une méthode proposée, pas d’un pilote réalisé. Mesurez avec autorisation demandes, trajets, coûts documentés et annulations sans publier de données personnelles.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Évaluer un pilote de transferts professionnels",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Il s’agit d’une méthode proposée, pas d’un pilote réalisé. Mesurez avec autorisation demandes, trajets, coûts documentés et annulations sans publier de données personnelles.",
      "Cojauny prépare une bêta pour relier des personnes ayant des projets de vol compatibles. Ce guide donne des conseils pratiques ; il ne prouve pas la disponibilité de fonctions, partenariats ou économies mesurées.",
      "Vérifiez date, terminal, horaire et destination. Des personnes sur le même vol peuvent avoir des trajets, bagages et heures de départ différents. Fixez une limite d’attente et un rendez-vous public et autorisé.",
      "Consultez les règles de l’aéroport et du transporteur autorisé. Confirmez places, bagages, accessibilité et prix total avant de réserver. Gardez une alternative indépendante. Ne publiez ni documents d’identité, ni cartes d’embarquement, ni données bancaires dans le groupe.",
      "Un e-mail confirmé ne prouve pas l’identité et ne garantit pas le comportement. Supprimer un chat n’efface pas les captures ou copies des autres. Consultez les règles du service et partagez seulement le nécessaire.",
      "[Inscrivez-vous sur la liste d’attente](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Taxi, train ou transfert partagé : comment choisir](/fr/blog/airport-transfer-options)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-010",
    "slug": "case-study-corporate-pilot",
    "locale": "de",
    "title": "Einen Firmenpilot für Transfers bewerten",
    "summary": "Dies ist ein vorgeschlagenes Verfahren, kein durchgeführter Pilot. Erfasst mit Erlaubnis Anfragen, Fahrten, belegte Kosten und Absagen ohne personenbezogene Veröffentlichung.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Einen Firmenpilot für Transfers bewerten",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Dies ist ein vorgeschlagenes Verfahren, kein durchgeführter Pilot. Erfasst mit Erlaubnis Anfragen, Fahrten, belegte Kosten und Absagen ohne personenbezogene Veröffentlichung.",
      "Cojauny bereitet eine Beta vor, die Menschen mit passenden Flugplänen verbinden soll. Dieser Leitfaden bietet praktische Hinweise; er belegt keine verfügbaren Funktionen, Kooperationen oder gemessenen Einsparungen.",
      "Prüfe Datum, Terminal, Uhrzeit und Ziel. Menschen auf demselben Flug können verschiedene Ziele, Gepäckmengen oder Abfahrtszeiten haben. Vereinbart eine Wartefrist und einen öffentlichen, erlaubten Treffpunkt.",
      "Prüfe Flughafenregeln und Bedingungen des zugelassenen Anbieters. Kläre Sitzplätze, Gepäckraum, Barrierefreiheit und Gesamtpreis vor der Buchung. Halte eine unabhängige Alternative bereit. Veröffentliche keine Ausweise, Bordkarten oder Bankdaten in der Gruppe.",
      "Eine bestätigte E-Mail-Adresse ist kein Identitätsnachweis und garantiert kein Verhalten. Gelöschte Chats entfernen keine fremden Screenshots oder Kopien. Prüfe die Regeln des Dienstes und teile nur nötige Daten.",
      "[Trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch einen bestimmten Flughafen oder Starttermin.",
      "## Weitere praktische Tipps",
      "[Taxi, Bahn oder geteilter Transfer: So entscheidest du](/de/blog/airport-transfer-options)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-011",
    "slug": "integrating-flight-data-and-cojauny",
    "locale": "en",
    "title": "Using flight information to plan a transfer",
    "summary": "Distinguish scheduled arrival, estimated landing and actual airport departure. The landing does not confirm a public Cojauny API or integrations; ask the team before planning a connection.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Using flight information to plan a transfer",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Distinguish scheduled arrival, estimated landing and actual airport departure. The landing does not confirm a public Cojauny API or integrations; ask the team before planning a connection.",
      "Cojauny is preparing a beta to connect people with compatible flight plans. This guide offers practical advice; it does not establish available features, transport partnerships or measured savings.",
      "Check date, terminal, timing and destination. People on the same flight may need different routes, carry different luggage or leave at different times. Agree on a waiting deadline and a public, permitted meeting point.",
      "Check the airport rules and licensed operator’s conditions. Confirm seats, luggage space, accessibility and total price before booking. Keep an independent backup when details remain uncertain. Do not publish identity documents, boarding passes or bank details in the group.",
      "A confirmed email does not establish someone’s identity or guarantee their behaviour. Deleting a chat does not erase other people’s screenshots or copies. Check the service’s policies and share only what coordination requires.",
      "[Join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[Late arrival: prepare a transfer backup plan](/blog/late-arrival-airport-transfer-plan)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-011",
    "slug": "integrating-flight-data-and-cojauny",
    "locale": "es",
    "title": "Usar datos de vuelo para planificar un traslado",
    "summary": "Distingue llegada programada, estimada y salida real del aeropuerto. La landing no confirma una API pública de Cojauny ni integraciones; consulta al equipo antes de diseñar una conexión.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Usar datos de vuelo para planificar un traslado",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Distingue llegada programada, estimada y salida real del aeropuerto. La landing no confirma una API pública de Cojauny ni integraciones; consulta al equipo antes de diseñar una conexión.",
      "Cojauny prepara una beta para conectar a personas con planes de vuelo compatibles. Esta guía ofrece consejos de organización; no acredita funciones disponibles, operadores asociados ni resultados de ahorro.",
      "Comprueba fecha, terminal, hora y destino. Dos personas con el mismo vuelo pueden necesitar rutas diferentes, llevar distinto equipaje o salir a horas distintas. Acuerda una hora límite de espera y un punto de encuentro público y permitido.",
      "Consulta las condiciones del aeropuerto y del operador autorizado. Confirma plazas, espacio de equipaje, accesibilidad y precio total antes de reservar. Si faltan datos, conserva una alternativa independiente. No publiques documentos, tarjetas de embarque ni datos bancarios en el grupo.",
      "Un correo confirmado no demuestra la identidad de alguien ni garantiza su comportamiento. La eliminación de un chat tampoco borra capturas o copias ajenas. Consulta las políticas del servicio que utilices y comparte solo lo necesario.",
      "[Apúntate a la lista de espera](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Llegar tarde: prepara un plan B para el traslado](/es/blog/late-arrival-airport-transfer-plan)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-011",
    "slug": "integrating-flight-data-and-cojauny",
    "locale": "fr",
    "title": "Utiliser les informations de vol pour un transfert",
    "summary": "Distinguez arrivée prévue, estimée et départ réel de l’aéroport. La page ne confirme aucune API publique ou intégration Cojauny ; consultez l’équipe.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Utiliser les informations de vol pour un transfert",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Distinguez arrivée prévue, estimée et départ réel de l’aéroport. La page ne confirme aucune API publique ou intégration Cojauny ; consultez l’équipe.",
      "Cojauny prépare une bêta pour relier des personnes ayant des projets de vol compatibles. Ce guide donne des conseils pratiques ; il ne prouve pas la disponibilité de fonctions, partenariats ou économies mesurées.",
      "Vérifiez date, terminal, horaire et destination. Des personnes sur le même vol peuvent avoir des trajets, bagages et heures de départ différents. Fixez une limite d’attente et un rendez-vous public et autorisé.",
      "Consultez les règles de l’aéroport et du transporteur autorisé. Confirmez places, bagages, accessibilité et prix total avant de réserver. Gardez une alternative indépendante. Ne publiez ni documents d’identité, ni cartes d’embarquement, ni données bancaires dans le groupe.",
      "Un e-mail confirmé ne prouve pas l’identité et ne garantit pas le comportement. Supprimer un chat n’efface pas les captures ou copies des autres. Consultez les règles du service et partagez seulement le nécessaire.",
      "[Inscrivez-vous sur la liste d’attente](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Arrivée tardive : prévoir un plan B](/fr/blog/late-arrival-airport-transfer-plan)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-011",
    "slug": "integrating-flight-data-and-cojauny",
    "locale": "de",
    "title": "Mit Fluginformationen einen Transfer planen",
    "summary": "Unterscheide geplante Ankunft, geschätzte Landung und tatsächliche Abfahrt. Eine öffentliche Cojauny-API oder Integration ist hier nicht bestätigt; frage das Team.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Mit Fluginformationen einen Transfer planen",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Unterscheide geplante Ankunft, geschätzte Landung und tatsächliche Abfahrt. Eine öffentliche Cojauny-API oder Integration ist hier nicht bestätigt; frage das Team.",
      "Cojauny bereitet eine Beta vor, die Menschen mit passenden Flugplänen verbinden soll. Dieser Leitfaden bietet praktische Hinweise; er belegt keine verfügbaren Funktionen, Kooperationen oder gemessenen Einsparungen.",
      "Prüfe Datum, Terminal, Uhrzeit und Ziel. Menschen auf demselben Flug können verschiedene Ziele, Gepäckmengen oder Abfahrtszeiten haben. Vereinbart eine Wartefrist und einen öffentlichen, erlaubten Treffpunkt.",
      "Prüfe Flughafenregeln und Bedingungen des zugelassenen Anbieters. Kläre Sitzplätze, Gepäckraum, Barrierefreiheit und Gesamtpreis vor der Buchung. Halte eine unabhängige Alternative bereit. Veröffentliche keine Ausweise, Bordkarten oder Bankdaten in der Gruppe.",
      "Eine bestätigte E-Mail-Adresse ist kein Identitätsnachweis und garantiert kein Verhalten. Gelöschte Chats entfernen keine fremden Screenshots oder Kopien. Prüfe die Regeln des Dienstes und teile nur nötige Daten.",
      "[Trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch einen bestimmten Flughafen oder Starttermin.",
      "## Weitere praktische Tipps",
      "[Späte Ankunft: Plan B für den Transfer](/de/blog/late-arrival-airport-transfer-plan)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-012",
    "slug": "privacy-gdpr-event-chats",
    "locale": "en",
    "title": "Privacy when organising a group trip",
    "summary": "Read the policy and ask the controller about access, retention or deletion. No ISO certification, SOC 2 report or independent audit is claimed.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Privacy when organising a group trip",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Read the policy and ask the controller about access, retention or deletion. No ISO certification, SOC 2 report or independent audit is claimed.",
      "Cojauny is preparing a beta to connect people with compatible flight plans. This guide offers practical advice; it does not establish available features, transport partnerships or measured savings.",
      "Check date, terminal, timing and destination. People on the same flight may need different routes, carry different luggage or leave at different times. Agree on a waiting deadline and a public, permitted meeting point.",
      "Check the airport rules and licensed operator’s conditions. Confirm seats, luggage space, accessibility and total price before booking. Keep an independent backup when details remain uncertain. Do not publish identity documents, boarding passes or bank details in the group.",
      "A confirmed email does not establish someone’s identity or guarantee their behaviour. Deleting a chat does not erase other people’s screenshots or copies. Check the service’s policies and share only what coordination requires.",
      "[Join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[A checklist for sharing an airport ride](/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-012",
    "slug": "privacy-gdpr-event-chats",
    "locale": "es",
    "title": "Privacidad al organizar un viaje en grupo",
    "summary": "Lee la política y consulta al responsable sobre acceso, conservación o eliminación. No se afirman certificaciones ISO, SOC 2 ni auditorías externas.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Privacidad al organizar un viaje en grupo",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Lee la política y consulta al responsable sobre acceso, conservación o eliminación. No se afirman certificaciones ISO, SOC 2 ni auditorías externas.",
      "Cojauny prepara una beta para conectar a personas con planes de vuelo compatibles. Esta guía ofrece consejos de organización; no acredita funciones disponibles, operadores asociados ni resultados de ahorro.",
      "Comprueba fecha, terminal, hora y destino. Dos personas con el mismo vuelo pueden necesitar rutas diferentes, llevar distinto equipaje o salir a horas distintas. Acuerda una hora límite de espera y un punto de encuentro público y permitido.",
      "Consulta las condiciones del aeropuerto y del operador autorizado. Confirma plazas, espacio de equipaje, accesibilidad y precio total antes de reservar. Si faltan datos, conserva una alternativa independiente. No publiques documentos, tarjetas de embarque ni datos bancarios en el grupo.",
      "Un correo confirmado no demuestra la identidad de alguien ni garantiza su comportamiento. La eliminación de un chat tampoco borra capturas o copias ajenas. Consulta las políticas del servicio que utilices y comparte solo lo necesario.",
      "[Apúntate a la lista de espera](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Lista de comprobación para compartir un traslado](/es/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-012",
    "slug": "privacy-gdpr-event-chats",
    "locale": "fr",
    "title": "Confidentialité lors d’un voyage en groupe",
    "summary": "Lisez la politique et contactez le responsable pour l’accès, la conservation ou la suppression. Aucune certification ISO, rapport SOC 2 ou audit externe n’est revendiqué.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Confidentialité lors d’un voyage en groupe",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Lisez la politique et contactez le responsable pour l’accès, la conservation ou la suppression. Aucune certification ISO, rapport SOC 2 ou audit externe n’est revendiqué.",
      "Cojauny prépare une bêta pour relier des personnes ayant des projets de vol compatibles. Ce guide donne des conseils pratiques ; il ne prouve pas la disponibilité de fonctions, partenariats ou économies mesurées.",
      "Vérifiez date, terminal, horaire et destination. Des personnes sur le même vol peuvent avoir des trajets, bagages et heures de départ différents. Fixez une limite d’attente et un rendez-vous public et autorisé.",
      "Consultez les règles de l’aéroport et du transporteur autorisé. Confirmez places, bagages, accessibilité et prix total avant de réserver. Gardez une alternative indépendante. Ne publiez ni documents d’identité, ni cartes d’embarquement, ni données bancaires dans le groupe.",
      "Un e-mail confirmé ne prouve pas l’identité et ne garantit pas le comportement. Supprimer un chat n’efface pas les captures ou copies des autres. Consultez les règles du service et partagez seulement le nécessaire.",
      "[Inscrivez-vous sur la liste d’attente](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Liste de contrôle pour partager un transfert](/fr/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-012",
    "slug": "privacy-gdpr-event-chats",
    "locale": "de",
    "title": "Datenschutz bei gemeinsamen Reisen",
    "summary": "Lies die Erklärung und frage die verantwortliche Stelle zu Auskunft, Speicherung und Löschung. ISO-Zertifikate, SOC-2-Berichte oder externe Audits werden nicht behauptet.",
    "heroImage": "/images/og-default.svg",
    "heroAlt": "Datenschutz bei gemeinsamen Reisen",
    "heroWidth": 1280,
    "heroHeight": 720,
    "body": [
      "Lies die Erklärung und frage die verantwortliche Stelle zu Auskunft, Speicherung und Löschung. ISO-Zertifikate, SOC-2-Berichte oder externe Audits werden nicht behauptet.",
      "Cojauny bereitet eine Beta vor, die Menschen mit passenden Flugplänen verbinden soll. Dieser Leitfaden bietet praktische Hinweise; er belegt keine verfügbaren Funktionen, Kooperationen oder gemessenen Einsparungen.",
      "Prüfe Datum, Terminal, Uhrzeit und Ziel. Menschen auf demselben Flug können verschiedene Ziele, Gepäckmengen oder Abfahrtszeiten haben. Vereinbart eine Wartefrist und einen öffentlichen, erlaubten Treffpunkt.",
      "Prüfe Flughafenregeln und Bedingungen des zugelassenen Anbieters. Kläre Sitzplätze, Gepäckraum, Barrierefreiheit und Gesamtpreis vor der Buchung. Halte eine unabhängige Alternative bereit. Veröffentliche keine Ausweise, Bordkarten oder Bankdaten in der Gruppe.",
      "Eine bestätigte E-Mail-Adresse ist kein Identitätsnachweis und garantiert kein Verhalten. Gelöschte Chats entfernen keine fremden Screenshots oder Kopien. Prüfe die Regeln des Dienstes und teile nur nötige Daten.",
      "[Trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch einen bestimmten Flughafen oder Starttermin.",
      "## Weitere praktische Tipps",
      "[Checkliste für einen gemeinsamen Flughafentransfer](/de/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2025-11-27T10:00:00.000Z",
    "updatedAt": "2026-09-30T10:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-013",
    "slug": "airport-transfer-options",
    "locale": "es",
    "title": "Taxi, tren o traslado compartido: cómo elegir",
    "summary": "Compara taxi, tren, metro, autobús y traslados compartidos según tu hora de llegada, tu equipaje y el coste total hasta el destino.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Logotipo de Cojauny con silueta de montañas",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Aterrizas tarde, tienes que recoger una maleta y aún te queda un tramo hasta el alojamiento. Calcula a qué hora podrás salir de la terminal contando el desembarque, los controles y la recogida de equipaje. Comprueba si aún podrás coger el último servicio.",
      "## Decide con tus datos de viaje",
      "El tren, el metro o el autobús pueden convenir si la parada queda cerca del destino y el servicio sigue funcionando. Suma los billetes de todo el grupo, los suplementos y el coste del último tramo. Calcula el tiempo puerta a puerta, con esperas y transbordos.",
      "Un taxi autorizado puede ser práctico si llegas tarde, llevas mucho equipaje o necesitas un trayecto directo. Confirma si se aplica taxímetro o tarifa fija, qué suplementos hay y dónde se recoge a los pasajeros. Si compartís el traslado, comprobad que los destinos sean compatibles y contad el tiempo de espera y los desvíos.",
      "## Un ejemplo con precios ficticios",
      "Tres personas van al mismo alojamiento. Si cada billete de tren costara 7 € y el último tramo costara 11 € en total, el grupo pagaría 32 €. Si un taxi directo costara 33 €, pagaría 1 € más. Con poco margen para el último tren, podría convenir el taxi si tiene plazas y espacio para el equipaje. Estas cifras no corresponden a ningún aeropuerto.",
      "## Qué comprobar antes de salir",
      "- Confirma fecha, terminal, último servicio y destino. Consulta la página oficial de tu aeropuerto. Por ejemplo, [Aena publica las opciones de transporte de Madrid-Barajas](https://www.aena.es/es/adolfo-suarez-madrid-barajas.html). Para preparar tu llegada, consulta la [guía de Madrid-Barajas](/es/airports/madrid-barajas).",
      "- Si necesitas un itinerario sin escalones, comprueba los ascensores y el acceso al vehículo en cada tramo. Pregunta al operador si debes reservar asistencia o solicitar un vehículo adaptado.",
      "- Comprueba plazas, espacio para las maletas y precio total. Si compartís el trayecto, acordad un punto de encuentro público y permitido y una hora límite de espera. Ten a mano una alternativa si el plan cambia.",
      "## Privacidad y condiciones",
      "Un correo confirmado no demuestra la identidad de alguien ni garantiza su comportamiento. La eliminación de un chat tampoco borra capturas o copias ajenas. Consulta las políticas del servicio que utilices y comparte solo lo necesario. Evita publicar documentos, tarjetas de embarque o datos bancarios en el grupo.",
      "## Conoce la beta",
      "[Apúntate a la lista de espera](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Cómo repartir el coste de un taxi al aeropuerto](/es/blog/split-airport-taxi-cost)",
      "[Lista de comprobación para compartir un traslado](/es/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-013",
    "slug": "airport-transfer-options",
    "locale": "en",
    "title": "Taxi, train or shared transfer: how to choose",
    "summary": "Compare taxis, trains, metro, buses and shared rides based on your arrival time, luggage and the total cost to reach your destination.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Cojauny logo with a mountain silhouette",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "You land late, have a bag to collect and still need to reach your accommodation. Work out when you can leave the terminal, allowing time to get off the plane, clear any checks and collect your bag. Check whether you can still catch the last service.",
      "## Decide using your travel details",
      "The train, metro or bus may suit you if the stop is near your destination and the service is still running. Add up the group's tickets, any surcharges and the cost of the final leg. Estimate door-to-door time, including waits and changes.",
      "A licensed taxi can be practical if you arrive late, have lots of luggage or need a direct ride. Check how the fare is set, any surcharges and where to meet the driver. If you share a ride, check that your destinations are compatible and allow time for waiting and detours.",
      "## An example with hypothetical prices",
      "Three people are heading to the same accommodation. If train tickets were €7 each and the final leg cost €11 for the group, the total would be €32. A direct taxi at €33 would cost €1 more. If there's little time to catch the last train, the taxi could make sense if it has enough seats and luggage space. These figures are made up for this example.",
      "## What to check before leaving",
      "- Confirm your date, terminal, last departure and destination. Use your airport's official website. For example, [Aena lists the transport options at Madrid-Barajas](https://www.aena.es/en/adolfo-suarez-madrid-barajas.html). Plan your arrival with the [Madrid-Barajas airport guide](/airports/madrid-barajas).",
      "- If you need a step-free route, check lift availability and how to board at each stage. Ask the operator whether to book assistance or request an accessible vehicle.",
      "- Check seats, luggage space and total price. If you're sharing a ride, agree on a public, permitted meeting point and how long you'll wait. Keep a backup in case plans change.",
      "## Privacy and conditions",
      "A confirmed email does not establish someone’s identity or guarantee their behaviour. Deleting a chat does not erase other people’s screenshots or copies. Check the service’s policies and share only what coordination requires. Avoid posting ID documents, boarding passes or bank details in the group.",
      "## Explore the beta",
      "[Join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[How to split an airport taxi fare](/blog/split-airport-taxi-cost)",
      "[A checklist for sharing an airport ride](/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-013",
    "slug": "airport-transfer-options",
    "locale": "de",
    "title": "Taxi, Bahn oder geteilter Transfer: So entscheidest du",
    "summary": "Vergleiche Taxi, Bahn, U-Bahn, Bus und gemeinsame Fahrten nach Ankunftszeit, Gepäck und Gesamtkosten bis ans Ziel.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Cojauny-Logo mit Bergsilhouette",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Du landest spät, musst noch einen Koffer abholen und willst zu deiner Unterkunft. Plane Zeit für das Aussteigen, mögliche Kontrollen und die Gepäckausgabe ein. Prüfe, ob du die letzte Verbindung noch erreichst.",
      "## Mit deinen Reisedaten entscheiden",
      "Bahn, U-Bahn oder Bus können praktisch sein, wenn die Haltestelle nahe am Ziel liegt und die Verbindung noch fährt. Rechne die Fahrkarten für alle, mögliche Zuschläge und die Kosten für das letzte Stück zusammen. Plane die Fahrtzeit von Tür zu Tür mit Wartezeiten und Umstiegen.",
      "Ein zugelassenes Taxi kann sich bei später Ankunft, viel Gepäck oder für eine direkte Fahrt anbieten. Kläre, ob ein Taxameter oder ein Festpreis gilt, welche Zuschläge anfallen und wo du einsteigst. Wenn ihr eine Fahrt teilt, prüft, ob eure Ziele zusammenpassen, und rechnet Wartezeiten und Umwege ein.",
      "## Ein Beispiel mit fiktiven Preisen",
      "Drei Personen fahren zur selben Unterkunft. Bei 7 € pro Bahnticket und 11 € für die gemeinsame Weiterfahrt läge der Gesamtpreis bei 32 €. Ein direktes Taxi für 33 € wäre 1 € teurer. Wenn kaum Zeit bleibt, um die letzte Bahn zu erreichen, kann das Taxi sinnvoll sein, sofern es genug Platz für alle und ihr Gepäck hat. Die Beträge sind frei erfunden.",
      "## Vor der Abfahrt prüfen",
      "- Prüfe Datum, Terminal, letzte Abfahrt und Ziel. Nutze die offizielle Website deines Flughafens. Ein Beispiel ist die [Verkehrsübersicht für Madrid-Barajas von Aena (auf Englisch)](https://www.aena.es/en/adolfo-suarez-madrid-barajas.html). Für deine Ankunft hilft dir der [Flughafenführer für Madrid-Barajas](/de/airports/madrid-barajas).",
      "- Wenn du einen stufenfreien Weg brauchst, prüfe für jede Etappe die Aufzüge und den Einstieg. Frag beim Anbieter nach, ob du Unterstützung vorab anmelden oder ein geeignetes Fahrzeug bestellen musst.",
      "- Kläre Sitzplätze, Gepäckraum und Gesamtpreis. Wenn ihr euch eine Fahrt teilt, vereinbart einen öffentlichen, zugelassenen Treffpunkt und legt fest, wie lange ihr wartet. Halte eine Alternative bereit, falls sich der Plan ändert.",
      "## Datenschutz und Bedingungen",
      "Eine bestätigte E-Mail-Adresse ist kein Identitätsnachweis und garantiert kein Verhalten. Gelöschte Chats entfernen keine fremden Screenshots oder Kopien. Prüfe die Regeln des Dienstes und teile nur nötige Daten. Teile keine Ausweise, Bordkarten oder Bankdaten in der Gruppe.",
      "## Die Beta kennenlernen",
      "[Trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch einen bestimmten Flughafen oder Starttermin.",
      "## Weitere praktische Tipps",
      "[Kosten für ein Flughafentaxi aufteilen](/de/blog/split-airport-taxi-cost)",
      "[Checkliste für einen gemeinsamen Flughafentransfer](/de/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-013",
    "slug": "airport-transfer-options",
    "locale": "fr",
    "title": "Taxi, train ou transfert partagé : comment choisir",
    "summary": "Comparez le taxi, le train, le métro, le bus et les trajets partagés selon votre heure d’arrivée, vos bagages et le coût total jusqu’à votre destination.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Logo Cojauny avec une silhouette de montagnes",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Vous atterrissez tard, vous avez une valise à récupérer et il vous reste à rejoindre votre hébergement. Prévoyez le temps de descendre de l’avion, de passer les éventuels contrôles et de récupérer votre valise. Vérifiez si vous pourrez prendre le dernier départ.",
      "## Décider selon votre voyage",
      "Le train, le métro ou le bus peuvent convenir si l’arrêt est proche de votre destination et que le service circule encore. Additionnez les billets du groupe, les éventuels suppléments et le coût du dernier trajet. Estimez le temps de porte à porte, attentes et correspondances comprises.",
      "Un taxi autorisé peut être pratique si vous arrivez tard, avez beaucoup de bagages ou cherchez un trajet direct. Vérifiez si le tarif est au compteur ou au forfait, quels suppléments s’appliquent et où se fait la prise en charge. Si vous partagez un trajet, vérifiez que les destinations sont compatibles et comptez les attentes et les détours.",
      "## Un exemple avec des prix fictifs",
      "Trois personnes vont au même hébergement. Avec des billets de train à 7 € par personne et un dernier trajet à 11 € pour le groupe, le total serait de 32 €. Un taxi direct à 33 € coûterait 1 € de plus. S’il reste peu de temps pour attraper le dernier train, le taxi peut convenir s’il y a assez de place pour le groupe et ses bagages. Ces montants sont fictifs.",
      "## Vérifier avant le départ",
      "- Vérifiez la date, le terminal, le dernier départ et la destination. Consultez le site officiel de votre aéroport. Par exemple, [Aena présente les options de transport à Madrid-Barajas (en anglais)](https://www.aena.es/en/adolfo-suarez-madrid-barajas.html). Préparez votre arrivée avec le [guide de l’aéroport de Madrid-Barajas](/fr/airports/madrid-barajas).",
      "- Si vous avez besoin d’un itinéraire sans marches, vérifiez les ascenseurs et les conditions d’accès au véhicule à chaque étape. Demandez à l’opérateur s’il faut réserver une assistance ou demander un véhicule adapté.",
      "- Vérifiez les places, l’espace pour les bagages et le prix total. Si vous partagez le trajet, convenez d’un point de rendez-vous public et autorisé et d’une durée d’attente maximale. Prévoyez une solution de repli si le programme change.",
      "## Confidentialité et conditions",
      "Un e-mail confirmé ne prouve pas l’identité et ne garantit pas le comportement. Supprimer un chat n’efface pas les captures ou copies des autres. Consultez les règles du service et partagez seulement le nécessaire. Évitez de publier vos pièces d’identité, cartes d’embarquement ou coordonnées bancaires dans le groupe.",
      "## Découvrir la bêta",
      "[Inscrivez-vous sur la liste d’attente](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Comment partager le prix d’un taxi à l’aéroport](/fr/blog/split-airport-taxi-cost)",
      "[Liste de contrôle pour partager un transfert](/fr/blog/shared-airport-ride-checklist)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 2
  },
  {
    "postId": "post-014",
    "slug": "split-airport-taxi-cost",
    "locale": "es",
    "title": "Cómo repartir el coste de un taxi al aeropuerto",
    "summary": "Calcula cuánto pagaría cada persona en un taxi compartido al aeropuerto. Ten en cuenta los céntimos, los suplementos y lo que pagarías por tu cuenta.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Logotipo de Cojauny con silueta de montañas",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Cuatro personas del mismo vuelo van hacia la misma zona. Una viaja con un niño, otra tiene una maleta grande y una tercera necesita que el taxi pare antes. Antes de dividir el precio entre cuatro, confirmad que un solo vehículo admite a todo el grupo y que el importe incluye la ruta, el equipaje y las paradas que habéis acordado.",
      "## Calculad cuánto paga cada persona",
      "Si todos pagan lo mismo, dividid el **importe total acordado** entre el **número de personas que aportan**. Contad también a quien paga al conductor. Si el precio depende del taxímetro, podéis estimar el reparto antes de salir y hacer la cuenta definitiva con el importe del recibo.",
      "Este ejemplo usa un total ficticio de **40 €** para el mismo vehículo y el mismo trayecto. Las cantidades no son tarifas de aeropuerto.",
      "- Una persona paga 40 €.",
      "- Dos personas pagan 20 € cada una.",
      "- Tres personas pagan aproximadamente 13,33 € cada una. Dos aportan 13,33 € y una, 13,34 €.",
      "- Cuatro personas pagan 10 € cada una.",
      "Si los tres redondean a 13,33 €, la suma da 39,99 €. El céntimo restante completa los 40 €. Podéis asignárselo a quien adelanta el pago o elegir a otra persona antes de salir. Si el grupo acuerda un reparto desigual, anotad las aportaciones y comprobad que suman el importe final.",
      "## Confirmad qué puede cambiar el total",
      "Preguntad al taxista o al operador autorizado cómo se determina el precio y qué incluye para la ruta exacta. Comprobad si se aplica una tarifa fija o el taxímetro y si cuentan la recogida, el horario nocturno, la espera, los peajes, las paradas o el equipaje especial. Pedid que os expliquen los posibles cargos para ese trayecto antes de repartir el coste.",
      "Con el taxímetro, preguntad si os pueden dar un rango para planificar. Si solo os dan una estimación, calculad cuánto pagaría cada persona con el importe más alto del rango. Si eso supera el presupuesto de alguien, elegid juntos otra opción antes de subir.",
      "Decid cuántas personas viajan, cuánto equipaje lleváis y si necesitáis una silla infantil o un vehículo adaptado. Confirmad qué puede proporcionar el operador y cuánto costaría. Si necesitáis un vehículo más grande o dos taxis, calculad el total de ese plan antes de decidir si compensa compartir.",
      "Cuando alguien baja antes, el grupo puede acordar que pague menos. También puede atribuir a una persona el coste de un desvío que solo ella necesita. Acordad cómo calcularlo con el recorrido y los importes disponibles. Si cambiáis la ruta durante el viaje, preguntad al conductor cómo afecta al precio antes de decidir el nuevo reparto.",
      "## Comparad el ahorro con vuestra alternativa",
      "El coste del taxi es el importe del vehículo para la ruta acordada. Tu aportación es la parte que pagas. El ahorro de ese trayecto es lo que habrías pagado por una alternativa comparable menos tu aportación, incluidos los gastos adicionales que te correspondan.",
      "En otro ejemplo ficticio, el taxi compartido cuesta 48 € entre cuatro. Tu parte es 12 €. Si ibas a pagar 40 € por un taxi individual hasta el mismo destino, ahorras 28 €. Si tu alternativa era transporte público por 8 €, el taxi compartido cuesta 4 € más. Compara también el tiempo, las esperas y el último tramo hasta la dirección.",
      "Para estimar lo que ahorrarías en un año, parte de cuántos traslados harías y de qué alternativa elegirías en cada uno. Una llegada de madrugada y otra a media tarde pueden dar resultados distintos. Suma el ahorro de los trayectos que puedas comparar y deja por separado aquellos para los que aún no tengas precios.",
      "## Acordad cómo pagar y qué ocurre si alguien cancela",
      "Preguntad si el conductor admite pagos por separado y qué medios acepta. Si una persona adelanta el importe, guardad el recibo y pactad cuándo y cómo le devolveréis vuestra parte. Cojauny sirve para coordinar el viaje. Acordad y realizad los pagos fuera de Cojauny. Al compartir el recibo, evitad incluir datos de pago que el grupo no necesite.",
      "Con el ejemplo de 40 €, si una de cuatro personas cancela y el importe del taxi sigue siendo el mismo, el reparto pasa de 10 € a unos 13,33 € por persona. Acordad hasta qué hora esperaréis, si seguiréis con el viaje cuando falte alguien y cómo repartiréis un posible cargo de cancelación del operador.",
      "## Preguntas para cerrar el plan",
      "- Al operador, ¿cuál es el importe total para las paradas acordadas y qué puede cambiarlo?",
      "- Al operador, ¿hay espacio para personas y maletas? ¿Hace falta pedir una silla infantil o un vehículo adaptado con antelación?",
      "- Al grupo, ¿quién aporta, cómo se reparten los céntimos y qué importe máximo acepta cada persona?",
      "- Al grupo, ¿dónde os reunís, quién paga al conductor y qué haréis si alguien cancela?",
      "Consulta las indicaciones de tu terminal. Si llegas a Madrid-Barajas, puedes revisar la [guía de llegada a Madrid-Barajas](/es/airports/madrid-barajas) y las [paradas oficiales de taxi que publica Aena](https://www.aena.es/es/adolfo-suarez-madrid-barajas/como-llegar/taxi.html).",
      "## Coordina tu traslado con gente de tu vuelo",
      "Si te interesa organizar un traslado con pasajeros de tu vuelo, [apúntate a la lista de espera de la beta](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Cómo elegir entre taxi, tren y traslado compartido](/es/blog/airport-transfer-options)",
      "[Lista de comprobación para compartir un traslado](/es/blog/shared-airport-ride-checklist)",
      "[Llegar tarde: prepara un plan B para el traslado](/es/blog/late-arrival-airport-transfer-plan)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 4
  },
  {
    "postId": "post-014",
    "slug": "split-airport-taxi-cost",
    "locale": "en",
    "title": "How to split an airport taxi fare",
    "summary": "Work out what each person would pay for a shared airport taxi, including rounding, extra charges and what you would otherwise spend.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Cojauny logo with a mountain silhouette",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Four people from the same flight are heading in the same direction. One is travelling with a child, another has a large suitcase and a third needs an earlier stop. Before dividing the fare by four, make sure one vehicle can take everyone and the price covers the route, bags and stops you agree on.",
      "## Work out what each person pays",
      "For an equal split, divide the **agreed total fare** by the **number of people contributing**. Include whoever pays the driver. If the driver charges by the meter, you can estimate the split before leaving and use the fare on the receipt for the final calculation.",
      "This example uses a hypothetical **€40 total** for the same vehicle and route. The amounts are made up for this example.",
      "- One person pays €40.",
      "- Two people pay €20 each.",
      "- Three people pay about €13.33 each. Two pay €13.33 and one pays €13.34.",
      "- Four people pay €10 each.",
      "If all three round down to €13.33, their shares add up to €39.99. The remaining cent brings it to €40. You can assign it to the person paying upfront or agree on someone else before leaving. If the group chooses an unequal split, write down the amounts and check that they add up to the final fare.",
      "## Check what can change the total",
      "Ask the driver or licensed operator how they price your route and what the price includes. Check whether the fare is fixed or metered and whether pickup, late-night travel, waiting time, tolls, stops or special luggage affect it. Ask which charges may apply to your exact journey before dividing the cost.",
      "For a metered ride, ask whether the operator can give you a range for planning. If you have only an estimate, calculate each person's share using the top of the range. If that is over someone's budget, choose another option together before getting in.",
      "Give the operator the number of people, the amount of luggage and any need for a child seat or an accessible vehicle. Check what they can provide and what it would cost. If the group needs a larger vehicle or two taxis, get the total for that plan before deciding whether to share.",
      "If someone gets out earlier, the group can agree that they pay less. You can also assign the cost of a detour to the person who needs it. Agree on how to calculate it with the route and prices you know. If the route changes during the ride, ask the driver how that affects the fare before adjusting the split.",
      "## Compare the saving with what you would otherwise do",
      "The taxi fare is the total for the vehicle and the agreed route. Your contribution is the part you pay. To calculate your saving for that ride, subtract your contribution and any other costs of sharing from the price of a comparable alternative.",
      "In another hypothetical example, four people share a €48 taxi. Your share is €12. If you would have paid €40 for a taxi alone to the same destination, you save €28. If your alternative was public transport at €8, the shared taxi costs you €4 more. Compare journey time, waits and the final leg to the address as well.",
      "To estimate annual savings, start with how many airport transfers you would make and what you would choose each time. An early-morning arrival can give a different result from one in the afternoon. Add up the savings for journeys you can compare and set aside the ones you cannot price yet.",
      "## Agree how to pay and what to do if someone cancels",
      "Ask whether the driver takes separate payments and which payment methods they accept. If one person pays upfront, keep the receipt and agree when and how everyone will reimburse them. Cojauny helps coordinate the ride. Arrange and make payments outside Cojauny. If you share the receipt, leave out any payment details the group does not need.",
      "For the €40 example, if one of four travellers cancels and the fare stays the same, the split changes from €10 to about €13.33 per person. Set a time limit for waiting, decide if the trip still goes ahead and agree how to handle any cancellation charge from the operator.",
      "## Questions to settle before leaving",
      "- Ask the operator what the total is for your stops and what can change it.",
      "- Ask the operator if there is room for everyone and the bags, and whether to request a child seat or accessible vehicle in advance.",
      "- Ask the group who is contributing, how to handle rounding and the maximum each person is happy to pay.",
      "- Agree where to meet, who will pay the driver and what you will do if someone cancels.",
      "Check the transport instructions for your terminal. At Madrid-Barajas, use the [Madrid-Barajas arrival guide](/airports/madrid-barajas) and [Aena's official taxi rank information](https://www.aena.es/en/adolfo-suarez-madrid-barajas/getting-there/taxi.html).",
      "## Coordinate a ride with passengers on your flight",
      "If you want to coordinate your airport ride with people on your flight, [join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[How to choose between a taxi, train and shared ride](/blog/airport-transfer-options)",
      "[A checklist for sharing an airport ride](/blog/shared-airport-ride-checklist)",
      "[Late arrival: prepare a transfer backup plan](/blog/late-arrival-airport-transfer-plan)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 4
  },
  {
    "postId": "post-014",
    "slug": "split-airport-taxi-cost",
    "locale": "de",
    "title": "Kosten für ein Flughafentaxi aufteilen",
    "summary": "Berechne den Anteil pro Person im gemeinsamen Flughafentaxi. Berücksichtige Rundung, mögliche Zuschläge und die Kosten deiner Alternative.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Cojauny-Logo mit Bergsilhouette",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Vier Personen aus demselben Flug wollen in dieselbe Richtung. Eine reist mit Kind, eine hat einen großen Koffer und eine möchte früher aussteigen. Bevor ihr den Preis durch vier teilt, klärt, ob ein Fahrzeug für alle reicht und ob der Preis die vereinbarte Strecke, das Gepäck und die Zwischenstopps abdeckt.",
      "## Den Anteil pro Person berechnen",
      "Wenn alle gleich viel zahlen, teilt ihr den **vereinbarten Gesamtpreis** durch die **Zahl der Personen, die sich beteiligen**. Zählt die Person mit, die das Taxi bezahlt. Bei einer Fahrt mit Taxameter könnt ihr die Anteile vorher schätzen und sie nach der Fahrt anhand des Belegs genau berechnen.",
      "In diesem Beispiel kostet dieselbe Fahrt mit demselben Fahrzeug **fiktive 40 €**. Die Beträge sind frei erfunden.",
      "- Eine Person zahlt 40 €.",
      "- Zwei Personen zahlen je 20 €.",
      "- Drei Personen zahlen rund 13,33 € pro Person. Zwei zahlen je 13,33 € und eine Person zahlt 13,34 €.",
      "- Vier Personen zahlen je 10 €.",
      "Wenn alle drei auf 13,33 € abrunden, kommen nur 39,99 € zusammen. Der fehlende Cent macht die 40 € voll. Die Person, die das Geld auslegt, kann ihn übernehmen. Ihr könnt vorab auch jemand anderen bestimmen. Wenn ihr den Preis ungleich aufteilt, schreibt die Beträge auf und prüft, ob sie den Endpreis ergeben.",
      "## Klärt, was den Gesamtpreis ändern kann",
      "Fragt beim Taxiunternehmen oder beim Fahrpersonal nach, wie der Preis für eure Route berechnet wird und was darin enthalten ist. Klärt, ob ein Festpreis gilt oder das Taxameter läuft und ob Abholung, Nachtfahrt, Wartezeit, Maut, Stopps oder besonderes Gepäck den Preis ändern. Lasst euch mögliche Zuschläge für eure konkrete Fahrt erklären, bevor ihr den Betrag aufteilt.",
      "Fragt bei einer Fahrt mit Taxameter, ob euch der Anbieter eine Preisspanne zur Orientierung nennen kann. Wenn ihr nur eine Schätzung bekommt, berechnet den Anteil für jede Person mit dem oberen Wert. Sprengt dieser Betrag das Budget einer Person, wählt vor dem Einsteigen gemeinsam eine andere Option.",
      "Gebt an, wie viele Personen und Gepäckstücke mitfahren und ob ihr einen Kindersitz oder ein barrierefreies Fahrzeug braucht. Fragt, was der Anbieter bereitstellen kann und was es kostet. Wenn die Gruppe ein größeres Fahrzeug oder zwei Taxis braucht, fragt erst nach dem Gesamtpreis für diese Lösung. Entscheidet dann, ob sich die gemeinsame Fahrt lohnt.",
      "Wenn jemand früher aussteigt, könnt ihr vereinbaren, dass diese Person weniger zahlt. Den Mehrpreis für einen Umweg könnt ihr der Person zuordnen, die ihn braucht. Vereinbart anhand der Strecke und der bekannten Beträge, wie ihr das berechnet. Ändert sich die Route unterwegs, fragt vor einer neuen Aufteilung nach, wie sich das auf den Fahrpreis auswirkt.",
      "## Vergleiche die Ersparnis mit deiner Alternative",
      "Der Taxipreis ist der Gesamtbetrag für das Fahrzeug und die vereinbarte Strecke. Dein Anteil ist der Betrag, den du bezahlst. Deine Ersparnis für diese Fahrt ergibt sich aus dem Preis einer vergleichbaren Alternative abzüglich deines Anteils und deiner weiteren Kosten für die gemeinsame Fahrt.",
      "In einem weiteren fiktiven Beispiel kostet das gemeinsame Taxi 48 € für vier Personen. Dein Anteil beträgt 12 €. Hättest du für ein Taxi allein zum selben Ziel 40 € bezahlt, sparst du 28 €. Wäre deine Alternative ein öffentliches Verkehrsmittel für 8 €, kostet dich das gemeinsame Taxi 4 € mehr. Vergleiche auch Fahrzeit, Wartezeiten und den letzten Weg bis zur Zieladresse.",
      "Wenn du die Ersparnis für ein Jahr schätzen willst, zähle zunächst deine Fahrten zum oder vom Flughafen und überlege, welche Alternative du jeweils wählen würdest. Eine Ankunft früh am Morgen kann anders ausfallen als eine am Nachmittag. Addiere die Ersparnis vergleichbarer Fahrten und erfasse separat, für welche Fahrten dir noch Preise fehlen.",
      "## Zahlung und Absagen vorher besprechen",
      "Fragt, ob ihr getrennt zahlen könnt und welche Zahlungsmittel angenommen werden. Wenn eine Person alles auslegt, bewahrt den Beleg auf und vereinbart, wann und wie alle ihr Geld zurückzahlen. Cojauny hilft bei der Abstimmung der Fahrt. Vereinbart die Zahlungen außerhalb von Cojauny und führt sie dort durch. Wenn ihr den Beleg teilt, lasst unnötige Zahlungsdaten weg.",
      "Wenn im 40-€-Beispiel eine von vier Personen absagt und der Taxipreis gleich bleibt, steigt der Anteil von 10 € auf rund 13,33 € pro Person. Legt fest, wie lange ihr wartet, ob ihr bei einer Absage trotzdem fahrt und wie ihr mit einer möglichen Stornogebühr des Anbieters umgeht.",
      "## Fragen vor der Abfahrt",
      "- Frag den Anbieter, was die Fahrt mit den vereinbarten Stopps insgesamt kostet und was den Preis ändern kann.",
      "- Kläre mit dem Anbieter, ob genug Platz für alle und das Gepäck ist und ob du einen Kindersitz oder ein barrierefreies Fahrzeug vorbestellen musst.",
      "- Vereinbart in der Gruppe, wer sich beteiligt, wer den zusätzlichen Cent übernimmt und wie viel jede Person höchstens zahlen möchte.",
      "- Klärt, wo ihr euch trefft, wer das Taxi bezahlt und was bei einer Absage passiert.",
      "Prüfe die Verkehrshinweise für dein Terminal. Wenn du in Madrid-Barajas ankommst, nutze den [Ankunftsratgeber für Madrid-Barajas](/de/airports/madrid-barajas) und die [offiziellen Hinweise zu Taxiständen von Aena (auf Englisch)](https://www.aena.es/en/adolfo-suarez-madrid-barajas/getting-there/taxi.html).",
      "## Eine Fahrt mit Menschen aus deinem Flug abstimmen",
      "Wenn du deine Fahrt mit Menschen aus deinem Flug organisieren möchtest, [trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch die Verfügbarkeit an einem bestimmten Flughafen oder einen Starttermin.",
      "## Weitere praktische Tipps",
      "[Taxi, Bahn oder gemeinsame Fahrt auswählen](/de/blog/airport-transfer-options)",
      "[Checkliste für einen gemeinsamen Flughafentransfer](/de/blog/shared-airport-ride-checklist)",
      "[Späte Ankunft: Plan B für den Transfer](/de/blog/late-arrival-airport-transfer-plan)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 4
  },
  {
    "postId": "post-014",
    "slug": "split-airport-taxi-cost",
    "locale": "fr",
    "title": "Comment partager le prix d’un taxi à l’aéroport",
    "summary": "Calculez la part de chacun dans un taxi partagé à l’aéroport, en tenant compte des arrondis, des suppléments et du prix de votre autre option.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Logo Cojauny avec une silhouette de montagnes",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Quatre personnes du même vol vont dans la même direction. L’une voyage avec un enfant, une autre a une grosse valise et une troisième doit descendre plus tôt. Avant de diviser le prix par quatre, vérifiez qu’un seul véhicule peut accueillir tout le monde et que le prix couvre l’itinéraire, les bagages et les arrêts prévus.",
      "## Calculez la part de chacun",
      "Pour un partage à parts égales, divisez le **montant total convenu** par le **nombre de personnes qui participent au paiement**. Comptez la personne qui règle le chauffeur. Si la course est au compteur, estimez les parts avant de partir, puis faites le calcul définitif à partir du montant sur le reçu.",
      "Cet exemple part d’un total fictif de **40 €** pour le même véhicule et le même trajet. Ces montants ne sont pas des tarifs d’aéroport.",
      "- Une personne paie 40 €.",
      "- Deux personnes paient 20 € chacune.",
      "- Trois personnes paient environ 13,33 € chacune. Deux paient 13,33 € et la troisième paie 13,34 €.",
      "- Quatre personnes paient 10 € chacune.",
      "Si les trois personnes arrondissent à 13,33 €, elles arrivent à 39,99 €. Le centime restant permet d’atteindre 40 €. La personne qui avance l’argent peut l’ajouter à sa part, ou vous pouvez décider ensemble qui le paiera. Si vous choisissez un partage inégal, notez les parts et vérifiez que leur somme correspond au prix final.",
      "## Repérez ce qui peut modifier le prix total",
      "Demandez au chauffeur ou au transporteur agréé comment est calculé le prix pour votre itinéraire et ce qu’il inclut. Vérifiez si la course est au forfait ou au compteur et si la prise en charge, un trajet de nuit, l’attente, les péages, les arrêts ou les bagages particuliers peuvent modifier le prix. Demandez quels frais pourraient s’appliquer à votre trajet avant de partager le coût.",
      "Pour une course au compteur, demandez si le transporteur peut vous donner une fourchette de prix. Si vous avez seulement une estimation, calculez la part de chacun avec le montant le plus élevé de la fourchette. S’il dépasse le budget d’une personne, choisissez ensemble une autre option avant de monter.",
      "Précisez le nombre de personnes et de bagages, ainsi que tout besoin de siège enfant ou de véhicule accessible. Vérifiez ce que le transporteur peut fournir et à quel prix. Si le groupe a besoin d’un véhicule plus grand ou de deux taxis, demandez le prix total de cette solution avant de décider de partager.",
      "Si une personne descend plus tôt, vous pouvez décider qu’elle paie moins. Vous pouvez aussi attribuer le coût d’un détour à la personne qui en a besoin. Convenez du calcul à partir de l’itinéraire et des montants connus. Si le trajet change en cours de route, demandez au chauffeur comment le prix évolue avant de revoir le partage.",
      "## Comparez avec ce que vous auriez payé autrement",
      "Le prix de la course correspond au montant total pour le véhicule et l’itinéraire convenu. Votre part est ce que vous payez. Pour calculer l’économie sur ce trajet, soustrayez votre part et vos frais supplémentaires du prix d’une option comparable.",
      "Dans un autre exemple fictif, quatre personnes partagent un taxi à 48 €. Votre part est de 12 €. En prenant comme référence un taxi individuel à 40 € pour la même destination, vous économisez 28 €. Si votre autre option était un trajet en transports en commun à 8 €, le taxi partagé vous coûte 4 € de plus. Comparez aussi le temps de trajet, l’attente et le dernier tronçon jusqu’à l’adresse.",
      "Pour estimer une économie annuelle, partez du nombre de transferts que vous feriez et de l’option que vous choisiriez à chaque fois. Une arrivée tôt le matin peut donner un résultat différent d’une arrivée en milieu d’après-midi. Additionnez les économies des trajets comparables et mettez à part ceux dont les prix restent inconnus.",
      "## Convenez du paiement et des conditions en cas d’annulation",
      "Demandez au chauffeur s’il accepte les paiements séparés et quels moyens de paiement il accepte. Si une personne avance le montant, gardez le reçu et convenez du moment et du mode de remboursement. Cojauny sert à coordonner le trajet. Convenez des paiements et effectuez-les en dehors de Cojauny. Si vous partagez le reçu, masquez les informations de paiement dont le groupe n’a pas besoin.",
      "Dans l’exemple à 40 €, si l’une des quatre personnes annule et que la course coûte toujours le même prix, la part passe de 10 € à environ 13,33 € par personne. Fixez une limite d’attente, décidez si le trajet est maintenu et convenez d’un partage en cas de frais d’annulation du transporteur.",
      "## Questions à régler avant le départ",
      "- Demandez au transporteur le prix total pour vos arrêts et ce qui peut le modifier.",
      "- Vérifiez avec le transporteur qu’il y a assez de place et s’il faut demander un siège enfant ou un véhicule accessible à l’avance.",
      "- Convenez en groupe de qui participe, de la façon d’arrondir et de la somme maximale que chacun accepte.",
      "- Décidez du point de rendez-vous, de la personne qui paiera le chauffeur et de ce que vous ferez en cas d’annulation.",
      "Vérifiez les indications de votre terminal. Si vous arrivez à Madrid-Barajas, consultez le [guide d’arrivée à Madrid-Barajas](/fr/airports/madrid-barajas) et les [informations officielles d’Aena sur les stations de taxis (en anglais)](https://www.aena.es/en/adolfo-suarez-madrid-barajas/getting-there/taxi.html).",
      "## Coordonnez un trajet avec des passagers de votre vol",
      "Pour vous organiser avec des passagers de votre vol, [inscrivez-vous sur la liste d’attente de la bêta](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Choisir entre taxi, train et trajet partagé](/fr/blog/airport-transfer-options)",
      "[Liste de contrôle pour partager un transfert](/fr/blog/shared-airport-ride-checklist)",
      "[Arrivée tardive : prévoir un plan B](/fr/blog/late-arrival-airport-transfer-plan)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 4
  },
  {
    "postId": "post-015",
    "slug": "shared-airport-ride-checklist",
    "locale": "es",
    "title": "Lista de comprobación para compartir un traslado",
    "summary": "Antes de compartir un traslado desde el aeropuerto, acuerda dónde quedar, qué datos compartir, cuánto pagar y qué harás si cambia el plan.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Logotipo de Cojauny con silueta de montañas",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Aterrizas con una maleta facturada. Otra persona del vuelo sale antes y propone compartir un traslado al centro. Antes de decidir, comprobad si vais hacia la misma zona, cuánto tiempo podéis esperar y si podéis quedar en un punto de la terminal que ambos podáis encontrar. Podéis coordinar todo esto sin intercambiar documentos ni teléfonos personales.",
      "## Revisa el perfil y comparte los datos mínimos",
      "Si tienes acceso a la beta de Cojauny, puedes consultar la información de perfil que se muestre y usar el chat de la app para aclarar el plan. El perfil te da contexto para conversar y comprobar si los trayectos son compatibles. Una dirección de correo confirmada indica que se ha comprobado el acceso a ese buzón. Por sí sola no acredita la identidad de la persona ni permite predecir su comportamiento.",
      "Para un primer acuerdo suelen bastar el vuelo y la fecha, la terminal, la franja de salida y una zona o parada pública cerca de tu destino. Da una dirección exacta solo cuando haga falta para el trayecto y a quien la necesite. Si para una reserva el operador autorizado necesita algún dato, usa su canal oficial.",
      "Mantén las conversaciones sobre el traslado en el chat de la app, si tienes acceso. Evita enviar documentos de identidad, tarjetas de embarque, localizadores de reserva, códigos de verificación, contraseñas y datos bancarios. Una captura o copia puede seguir en manos de otra persona aunque borres el chat. La [política de privacidad](/es/legal/privacy) explica cómo Cojauny trata los datos.",
      "## Cerrad el plan antes de quedar",
      "Confirmad quién viaja, cuántas maletas hay y dónde se bajará cada persona. Si alguien necesita una silla infantil, un vehículo adaptado o un recorrido sin escalones hasta la recogida, preguntad al operador qué puede ofrecer y comprobad el camino desde llegadas. Decid a qué hora estará listo cada pasajero contando los controles y la recogida de equipaje.",
      "Quedad en un punto público y permitido que podáis describir con el nombre que figura en la señalización. Si el punto de encuentro y la zona de recogida son distintos, apuntad ambos. Consultad las indicaciones oficiales de vuestra terminal o preguntad al personal dónde puede recoger pasajeros el operador. Usad transporte autorizado y acordad una hora límite de espera.",
      "Antes de salir, confirmad con el operador la ruta, las paradas y cómo se calculará el importe total. Acordad el reparto, quién pagará al operador y qué ocurre si alguien se retira o pide un desvío. Si el presupuesto no está claro, podéis comparar la alternativa por separado. La [guía para repartir el coste de un taxi](/es/blog/split-airport-taxi-cost) explica cómo hacer esa cuenta.",
      "## Si algo cambia, vuelve a decidir",
      "Un retraso en el equipaje, otra terminal o una parada nueva pueden cambiar el acuerdo. Si alguien propone otro punto de encuentro, comprueba que siga siendo público y permitido. Si cambia quién viaja, revisad el acuerdo en el grupo. Si cambian el vehículo o el precio, confírmalo con el operador por un canal oficial antes de subir.",
      "Si sabes que no llegarás antes de la hora límite, avisa al grupo cuanto antes. Basta con decir que sigues esperando el equipaje y que no puedes confirmar una hora nueva. Así las otras personas pueden decidir si esperan, cambian de transporte o siguen por su cuenta.",
      "Ten prevista una alternativa que puedas usar sin depender del grupo, como volver al punto de información para consultar las opciones de transporte. Puedes desistir si alguien insiste en iros a un lugar aislado, te pide datos innecesarios o la interacción te incomoda. Ante un peligro inmediato, busca ayuda del personal del aeropuerto o contacta con los servicios de emergencia locales.",
      "## Opciones de bloqueo y denuncia",
      "Si tienes acceso a la beta y en un chat directo aparece el menú **Seguridad**, puedes elegir **Bloquear usuario** y confirmar la acción, o seleccionar **Denunciar usuario**, elegir un motivo y añadir contexto si hace falta. Son acciones separadas. Al describir el incidente, incluye solo datos pertinentes. Si necesitas ayuda urgente en el aeropuerto, recurre al personal de allí o a los servicios de emergencia.",
      "## Lista breve para copiar al chat",
      "Copia estas líneas y completa solo lo que necesitéis para coordinaros. Compartidlas antes de salir de llegadas para que todos podáis comprobar qué habéis acordado.",
      "- **Vuelo, fecha y terminal**. Confirma los datos del trayecto y la franja de salida.",
      "- **Participantes y equipaje**. Indicad plazas, maletas y necesidades de accesibilidad o silla infantil.",
      "- **Encuentro y recogida**. Anotad un punto público permitido, la zona oficial de recogida y la hora límite de espera.",
      "- **Ruta y operador**. Confirmad el operador autorizado, la zona de destino y las paradas.",
      "- **Coste y pago**. Acordad el total o cómo se calcula, las aportaciones y quién paga.",
      "- **Plan alternativo**. Decid cómo avisaréis si cambia el plan y cuándo seguirá cada persona por su cuenta.",
      "## Cómo participar en la beta",
      "Cojauny está pensado para coordinar traslados con pasajeros de tu vuelo. Consulta las [preguntas frecuentes](/es/legal/faq) y, si te interesa, [apúntate a la lista de espera de la beta](/es#beta). El registro no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento.",
      "## También te puede ayudar",
      "[Llegar tarde: prepara un plan B para el traslado](/es/blog/late-arrival-airport-transfer-plan)",
      "[Qué ocurre al apuntarte a la beta de Cojauny](/es/blog/cojauny-beta-access-guide)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 4
  },
  {
    "postId": "post-015",
    "slug": "shared-airport-ride-checklist",
    "locale": "en",
    "title": "A checklist for sharing an airport ride",
    "summary": "Before sharing an airport ride, agree where to meet, what information to share, how to split the cost and what to do if the plan changes.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Cojauny logo with a mountain silhouette",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "You land with a bag to collect. Someone on your flight gets out sooner and suggests sharing a ride into town. Before deciding, check whether you are heading to the same area, how long each of you can wait and whether you can find a meeting point in the terminal. You can settle those details without exchanging documents or personal phone numbers.",
      "## Check the profile and share only what you need",
      "If you have access to the Cojauny beta, review the profile information you can see and use the in-app chat to clarify the plan. Profile information can give you context for a conversation about whether your journeys line up. A confirmed email address shows that access to that inbox has been checked. It does not establish someone's identity or tell you how they will behave.",
      "To make a first plan, you usually only need the flight and date, the terminal, the time you expect to leave and an area or public stop near your destination. Give an exact address only when the trip requires it and only to whoever needs it. If a licensed operator needs information for a booking, use their official channel.",
      "Keep ride arrangements in the in-app chat if you have access. Avoid sending identity documents, boarding passes, booking references, verification codes, passwords or bank details. Someone else may still have a screenshot or copy after you delete a chat. The [privacy policy](/legal/privacy) explains how Cojauny handles data.",
      "## Agree on a plan before meeting",
      "Confirm who is travelling, how many bags there are and where each person needs to get out. If someone needs a child seat, an accessible vehicle or a step-free route to the pickup, ask the operator what they can provide and check the route from arrivals. Work out when each traveller will be ready after any checks and baggage collection.",
      "Choose a public, permitted place you can describe using the signs in the terminal. If the meeting point and the pickup area are different, write both down. Check your terminal's official instructions or ask airport staff where the operator can pick you up. Use licensed transport and agree on how long you will wait.",
      "Before leaving, confirm the route and stops and ask the operator how the total will be calculated. Agree how you will split the fare, who will pay the operator and what happens if someone drops out or requests a detour. If the budget is unclear, compare what you would pay on your own. The [airport taxi fare guide](/blog/split-airport-taxi-cost) shows how to do that calculation.",
      "## Reassess the plan if something changes",
      "A baggage delay, a different terminal or a new stop can change the arrangement. If someone suggests a different meeting place, check that it is still public and permitted. If the passengers change, check the plan with the group. If the vehicle or fare changes, confirm it with the operator through an official channel before getting in.",
      "If you know you will miss the meeting deadline, let the group know as soon as you can. It is enough to say you are still waiting for a bag and cannot confirm a new time. The others can then decide to wait, take different transport or go on their own.",
      "Keep a backup you can use independently, such as going back to the information desk for transport options. You can walk away if someone presses you to go somewhere isolated, asks for information they do not need or makes you uncomfortable. If there is immediate danger, seek help from airport staff or contact local emergency services.",
      "## Blocking and reporting",
      "If you have beta access and a direct chat shows the **Safety** menu, you can choose **Block user** and confirm the action, or select **Report User**, choose a reason and add context if needed. These are separate actions. Include only relevant information when describing an incident. For urgent help at the airport, contact staff or local emergency services.",
      "## A short checklist to copy into the chat",
      "Copy the lines below and fill in the details you need to coordinate. Share them before leaving arrivals so everyone can check what you have agreed.",
      "- **Flight, date and terminal**. Confirm the journey details and when you'll be ready to leave.",
      "- **People and bags**. List how many seats and bags, and any accessibility or child seat needs.",
      "- **Meeting and pickup**. Note a public, permitted meeting place, the official pickup area and the latest time you will wait.",
      "- **Route and operator**. Confirm the licensed operator, destination area and stops.",
      "- **Fare and payment**. Agree on the total or how it will be calculated, everyone's share and who will pay.",
      "- **Backup plan**. Decide how to tell the group about changes and when you will make your own way.",
      "## How to join the beta",
      "Cojauny is designed to help people on the same flight coordinate airport rides. Read the [frequently asked questions](/legal/faq) and, if you are interested, [join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date.",
      "## More practical guides",
      "[Late arrival: prepare a transfer backup plan](/blog/late-arrival-airport-transfer-plan)",
      "[What happens when you join the Cojauny beta waitlist](/blog/cojauny-beta-access-guide)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 4
  },
  {
    "postId": "post-015",
    "slug": "shared-airport-ride-checklist",
    "locale": "de",
    "title": "Checkliste für einen gemeinsamen Flughafentransfer",
    "summary": "Klärt vor der gemeinsamen Fahrt vom Flughafen, wo ihr euch trefft, welche Daten nötig sind, wie ihr die Kosten teilt und was bei Änderungen passiert.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Cojauny-Logo mit Bergsilhouette",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Du landest und musst noch einen Koffer abholen. Eine Person vom selben Flug kommt schneller raus und schlägt eine gemeinsame Fahrt in die Stadt vor. Klärt zuerst, ob eure Ziele in derselben Gegend liegen, wie lange ihr warten könnt und ob ihr einen Treffpunkt im Terminal findet. Dafür müsst ihr keine Unterlagen oder privaten Telefonnummern austauschen.",
      "## Profil ansehen und nur nötige Daten teilen",
      "Wenn du Zugang zur Cojauny-Beta hast, kannst du die sichtbaren Profilangaben lesen und die Fahrt im Chat der App besprechen. So könnt ihr klären, ob eure Pläne zusammenpassen. Eine bestätigte E-Mail-Adresse zeigt, dass der Zugriff auf das Postfach überprüft wurde. Daraus kannst du weder die Identität einer Person ableiten noch ihr Verhalten einschätzen.",
      "Für den ersten Plan genügen meist Flug und Datum, Terminal, die geplante Abfahrtszeit und die Zielgegend oder eine öffentliche Haltestelle in der Nähe. Eine genaue Adresse gibst du nur weiter, wenn sie für die Fahrt nötig ist, und nur an Personen, die sie brauchen. Braucht ein zugelassener Anbieter Angaben für eine Buchung, nutze seinen offiziellen Kanal.",
      "Wenn du Zugang hast, besprich die Fahrt im Chat der App. Verschicke keine Ausweise, Bordkarten, Buchungsnummern, Bestätigungscodes, Passwörter oder Bankdaten. Andere können auch nach dem Löschen eines Chats noch Screenshots oder Kopien haben. In der [Datenschutzerklärung](/de/legal/privacy) erfährst du, wie Cojauny mit Daten umgeht.",
      "## Vor dem Treffen die Fahrt absprechen",
      "Kläre, wer mitfährt, wie viele Gepäckstücke ihr habt und wo jede Person aussteigt. Falls jemand einen Kindersitz, ein barrierefreies Fahrzeug oder einen stufenfreien Weg zur Abholung braucht, fragt beim Anbieter nach und prüft den Weg ab dem Ankunftsbereich. Plant mögliche Kontrollen und die Gepäckausgabe ein, wenn ihr euch auf die Abfahrtszeit einigt.",
      "Wählt einen öffentlichen, erlaubten Treffpunkt, den ihr mit den Bezeichnungen auf den Schildern im Terminal beschreiben könnt. Falls ihr euch an einer anderen Stelle trefft als dort, wo ihr einsteigt, notiert beide Orte. Prüft die offiziellen Hinweise für euer Terminal oder fragt das Flughafenpersonal nach dem erlaubten Abholbereich. Nutzt zugelassene Fahrzeuge und vereinbart, wie lange ihr wartet.",
      "Bestätigt vor der Abfahrt beim Anbieter die Route und die Stopps und klärt, wie sich der Gesamtpreis berechnet. Vereinbart, wer welchen Anteil zahlt, wer den Anbieter bezahlt und was bei einer Absage oder einem Umweg passiert. Wenn der Preis noch unklar ist, schaut nach, was ihr allein zahlen würdet. Der [Ratgeber zum Aufteilen von Taxikosten](/de/blog/split-airport-taxi-cost) erklärt die Rechnung.",
      "## Bei Änderungen neu entscheiden",
      "Verspätetes Gepäck, ein anderes Terminal oder ein zusätzlicher Stopp können den Plan ändern. Schlägt jemand einen anderen Treffpunkt vor, prüfe, ob er öffentlich und erlaubt ist. Wenn sich die Gruppe ändert, besprecht den Plan noch einmal gemeinsam. Ändert sich das Fahrzeug oder der Preis, kläre das über einen offiziellen Kanal des Anbieters, bevor du einsteigst.",
      "Wenn du nicht bis zur vereinbarten Zeit da sein kannst, gib der Gruppe früh Bescheid. Es reicht zu schreiben, dass du noch auf deinen Koffer wartest und keine neue Uhrzeit nennen kannst. Die anderen können dann entscheiden, ob sie warten, ein anderes Verkehrsmittel wählen oder allein weiterfahren.",
      "Halte eine Alternative bereit, die du ohne die Gruppe nutzen kannst. Am Informationsschalter kannst du dich zum Beispiel nach anderen Verbindungen erkundigen. Du kannst absagen, wenn dich jemand an einen abgelegenen Ort drängt, unnötige Angaben verlangt oder dir die Situation unangenehm ist. Bei unmittelbarer Gefahr wende dich an das Flughafenpersonal oder den örtlichen Notruf.",
      "## Personen blockieren und melden",
      "Wenn du Zugang zur Beta hast und im Direktchat das Menü **Sicherheit** angezeigt wird, kannst du **Benutzer blockieren** und die Aktion bestätigen. Zum Melden wählst du **Benutzer melden**, gibst einen Grund an und ergänzt bei Bedarf den Sachverhalt. Das sind getrennte Aktionen. Gib zu einem Vorfall nur relevante Informationen an. Wenn du am Flughafen dringend Hilfe brauchst, wende dich an das Personal oder den örtlichen Notruf.",
      "## Kurze Checkliste zum Kopieren in den Chat",
      "Kopiert die Punkte und ergänzt nur die Angaben, die ihr für eure Fahrt braucht. Teilt sie vor dem Verlassen des Ankunftsbereichs, damit alle den vereinbarten Plan noch einmal prüfen können.",
      "- **Flug, Datum und Terminal**. Bestätigt die Reisedaten und wann ihr abfahrbereit seid.",
      "- **Mitfahrende und Gepäck**. Nennt die Anzahl der Plätze und Gepäckstücke und ob ihr einen barrierefreien Zugang oder Kindersitz braucht.",
      "- **Treffpunkt und Abholung**. Notiert einen öffentlichen, erlaubten Treffpunkt, den offiziellen Abholbereich und das Ende der Wartezeit.",
      "- **Route und Anbieter**. Bestätigt den zugelassenen Anbieter, die Zielgegend und die Stopps.",
      "- **Preis und Zahlung**. Klärt den Gesamtpreis oder die Berechnung, eure Anteile und wer das Taxi bezahlt.",
      "- **Alternative**. Vereinbart, wie ihr Änderungen mitteilt und ab wann jede Person allein weiterfährt.",
      "## So kannst du dich für die Beta anmelden",
      "Cojauny soll Mitreisenden desselben Flugs helfen, gemeinsame Flughafenfahrten abzustimmen. Lies die [häufig gestellten Fragen](/de/legal/faq) und [trag dich bei Interesse in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch Verfügbarkeit an einem bestimmten Flughafen oder einen Starttermin.",
      "## Weitere praktische Tipps",
      "[Späte Ankunft: Plan B für den Transfer](/de/blog/late-arrival-airport-transfer-plan)",
      "[Was die Anmeldung zur Cojauny-Beta bedeutet](/de/blog/cojauny-beta-access-guide)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 4
  },
  {
    "postId": "post-015",
    "slug": "shared-airport-ride-checklist",
    "locale": "fr",
    "title": "Liste de contrôle pour partager un transfert",
    "summary": "Avant de partager un trajet depuis l’aéroport, convenez du rendez-vous, des données à partager, du paiement et de la marche à suivre si le plan change.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Logo Cojauny avec une silhouette de montagnes",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Vous atterrissez avec une valise à récupérer. Une autre personne du vol sort plus tôt et propose de partager un trajet vers le centre. Avant d’accepter, vérifiez si vous allez dans le même secteur, combien de temps vous êtes prêts à attendre et où vous retrouver dans le terminal. Vous pouvez régler ces détails sans échanger de documents ni de numéros personnels.",
      "## Consultez le profil et partagez le minimum",
      "Si vous avez accès à la bêta de Cojauny, consultez les informations visibles du profil et utilisez la messagerie intégrée pour préciser le trajet. Le profil vous donne du contexte pour discuter de vos destinations. Une adresse électronique confirmée indique que l’accès à cette boîte a été vérifié. Cela n’établit pas l’identité de la personne et ne prédit pas son comportement.",
      "Pour un premier accord, le vol et la date, le terminal, le créneau de départ et un quartier ou un arrêt public proche de votre destination suffisent généralement. Donnez une adresse précise seulement si elle est nécessaire au trajet et uniquement à la personne qui en a besoin. Si un transporteur agréé demande des informations pour une réservation, utilisez son canal officiel.",
      "Si vous y avez accès, discutez du trajet dans la messagerie de l’application. Évitez d’envoyer des pièces d’identité, des cartes d’embarquement, des références de réservation, des codes de vérification, des mots de passe ou des coordonnées bancaires. Une autre personne peut garder une capture ou une copie après la suppression d’une conversation. La [politique de confidentialité](/fr/legal/privacy) explique comment Cojauny traite les données.",
      "## Mettez-vous d’accord avant de vous retrouver",
      "Confirmez qui voyage, combien de bagages vous avez et où chacun doit descendre. Si une personne a besoin d’un siège enfant, d’un véhicule adapté ou d’un itinéraire sans marches jusqu’à la prise en charge, demandez ce que le transporteur peut fournir et vérifiez le chemin depuis les arrivées. Prévoyez l’heure de départ en tenant compte des contrôles et de la récupération des bagages.",
      "Choisissez un point de rendez-vous public et autorisé que vous pouvez décrire à l’aide des panneaux du terminal. Si le rendez-vous et la zone de prise en charge se trouvent à deux endroits différents, notez les deux. Consultez les indications officielles du terminal ou demandez au personnel où le transporteur peut vous prendre en charge. Choisissez un transporteur agréé et fixez un délai d’attente.",
      "Avant de partir, confirmez l’itinéraire et les arrêts avec le transporteur et demandez comment sera calculé le prix total. Convenez du partage, de la personne qui paiera le transporteur et de ce qui se passera si quelqu’un se désiste ou demande un détour. Si le budget n’est pas clair, comparez avec ce que chacun paierait autrement. Le [guide pour partager le prix d’un taxi](/fr/blog/split-airport-taxi-cost) explique le calcul.",
      "## Réévaluez le trajet si le plan change",
      "Un retard de bagages, un changement de terminal ou un arrêt supplémentaire peuvent modifier l’accord. Si quelqu’un propose un autre rendez-vous, vérifiez que le lieu est toujours public et autorisé. Si les participants changent, revoyez le plan ensemble. Si le véhicule ou le prix change, confirmez-le avec le transporteur par un canal officiel avant de monter.",
      "Si vous savez que vous ne serez pas au rendez-vous avant l’heure limite, prévenez le groupe dès que possible. Il suffit de dire que vous attendez toujours votre valise et que vous ne pouvez pas donner de nouvelle heure. Les autres peuvent alors décider d’attendre, de changer de moyen de transport ou de partir de leur côté.",
      "Prévoyez une solution que vous pouvez utiliser sans le groupe, comme retourner au point d’information pour demander les autres options de transport. Vous pouvez renoncer si quelqu’un insiste pour aller dans un lieu isolé, réclame des informations inutiles ou vous met mal à l’aise. En cas de danger immédiat, demandez de l’aide au personnel de l’aéroport ou contactez les services d’urgence locaux.",
      "## Bloquer ou signaler une personne",
      "Si vous avez accès à la bêta et que le menu **Sécurité** apparaît dans une discussion directe, vous pouvez choisir **Bloquer l'utilisateur** puis confirmer. Pour envoyer un signalement, choisissez **Signaler l'utilisateur**, sélectionnez un motif et ajoutez du contexte si besoin. Ce sont deux actions distinctes. Si vous décrivez un incident, indiquez seulement les informations pertinentes. Pour une aide urgente à l’aéroport, contactez le personnel ou les services d’urgence locaux.",
      "## Liste rapide à copier dans la messagerie",
      "Copiez ces lignes et ajoutez uniquement les détails nécessaires à votre trajet. Partagez-les avant de quitter les arrivées pour que chacun puisse vérifier ce qui a été convenu.",
      "- **Vol, date et terminal**. Confirmez les détails du trajet et le créneau de départ.",
      "- **Participants et bagages**. Indiquez le nombre de places et de bagages, les besoins d’accessibilité et les sièges enfant.",
      "- **Rendez-vous et prise en charge**. Notez le point public autorisé, la zone officielle de prise en charge et l’heure limite d’attente.",
      "- **Itinéraire et transporteur**. Confirmez le transporteur agréé, le secteur de destination et les arrêts.",
      "- **Prix et paiement**. Convenez du total ou de son calcul, de la part de chacun et de la personne qui paie.",
      "- **Plan de repli**. Décidez comment prévenir le groupe d’un changement et quand chacun poursuivra de son côté.",
      "## Comment participer à la bêta",
      "Cojauny est conçu pour aider les passagers d’un même vol à coordonner un trajet. Consultez les [questions fréquentes](/fr/legal/faq) et, si cela vous intéresse, [inscrivez-vous sur la liste d’attente de la bêta](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement.",
      "## Autres guides pratiques",
      "[Arrivée tardive : prévoir un plan B](/fr/blog/late-arrival-airport-transfer-plan)",
      "[Que se passe-t-il après l’inscription à la bêta Cojauny ?](/fr/blog/cojauny-beta-access-guide)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 4
  },
  {
    "postId": "post-016",
    "slug": "late-arrival-airport-transfer-plan",
    "locale": "es",
    "title": "Llegar tarde: prepara un plan B para el traslado",
    "summary": "Planifica cómo salir del aeropuerto si aterrizas tarde. Comprueba el último enlace y prepara una alternativa para los retrasos, el equipaje y la falta de conexión.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Logotipo de Cojauny con silueta de montañas",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Aterrizas tarde y el último tren parece al alcance. Todavía tienes que pasar por llegadas, recoger la maleta y llegar al andén. Antes de viajar, decide cuánto margen necesitas y qué harás si lo pierdes. Tu alternativa debe servirte aunque llegues solo, no haya compañeros de vuelo disponibles o el móvil se quede sin batería.",
      "## Comprueba cuál es la última conexión que te sirve",
      "Busca en la web oficial del operador una ruta desde tu terminal hasta el alojamiento. Comprueba la última salida de cada tramo, el andén o la parada y el tiempo para cambiar de terminal o hacer transbordo. Si el primer tren sale pero pierdes el último enlace, valora si aún puedes completar el recorrido desde esa parada.",
      "Usa la fecha local en la que saldrás de la terminal. Si aterrizas antes de medianoche pero sales después, consulta el día siguiente. Revisa si hay obras, cambios de servicio o un horario distinto para festivos y fines de semana. Comprueba el recorrido de nuevo antes de embarcar y, si puedes, cuando aterrices.",
      "Calcula cuándo estarás en la primera parada contando el desembarque, los controles, el equipaje y el camino desde llegadas. Si necesitas un trayecto sin escalones, comprueba los ascensores y la forma de llegar al vehículo. Fija una hora límite que te permita tomar la alternativa sin tener que improvisar desde una estación intermedia.",
      "## Elige una alternativa que puedas usar por tu cuenta",
      "Comprueba si un autobús anunciado por su operador, un taxi de una parada oficial u otro transporte autorizado permite llegar al destino a la hora prevista. Si tu alternativa requiere reserva, confirma con el operador que admite recogidas tardías y anota dónde está la zona autorizada. El punto público donde quedas con el grupo puede ser distinto del lugar donde subes.",
      "Pregunta por el importe total para tu ruta. Confirma si se aplica una tarifa fija, taxímetro, suplemento nocturno, espera o coste por cambiar de vehículo. Comprueba que admite tus maletas, que hay plazas y que la opción cubre tus necesidades de accesibilidad. Ten en cuenta lo que pagarías si viajas solo y decide antes cuánto estás dispuesto a gastar.",
      "Si un retraso te obliga a cambiar de plan, confirma el precio y la disponibilidad en el canal oficial del operador antes de salir hacia el punto de recogida. Si el transporte que has anotado tampoco funciona, consulta al personal del aeropuerto qué otras opciones autorizadas puedes tomar. Avisa al alojamiento por su canal oficial y confirma cómo entrar si llegas fuera de horario.",
      "Para Madrid-Barajas, consulta la [guía de llegada a Madrid-Barajas](/es/airports/madrid-barajas), las [opciones de transporte de Aena](https://www.aena.es/es/adolfo-suarez-madrid-barajas.html) y sus [indicaciones para las paradas oficiales de taxi](https://www.aena.es/es/adolfo-suarez-madrid-barajas/como-llegar/taxi.html). Fuentes oficiales consultadas el 10 de diciembre de 2026. Comprueba el horario aplicable a tu viaje con el operador.",
      "## Acordad cuándo deja de esperarse al grupo",
      "Antes de embarcar, acordad un punto de encuentro público, la terminal, una hora límite local y cómo avisaréis si cambia el plan. Si sabes que llegarás después de esa hora, avisa en cuanto tengas conexión. Basta con comunicar que sigues esperando el equipaje o que pasarás al plan B. Dejad decidido qué hará cada persona si no llega un mensaje.",
      "Si ya hay una reserva, consulta con el operador hasta cuándo os espera, cómo se cambia la hora y si cobra por cancelar o por no presentaros. Avisar al grupo o actualizar el plan en Cojauny no cambia la reserva del transportista. Para modificarla o cancelarla, usad el canal del operador y confirmad qué condiciones se aplican.",
      "## Prepara el plan para cuando el móvil no te ayude",
      "Guarda para ti, en una nota disponible sin conexión o en papel, el nombre de la terminal, la zona oficial de recogida, las instrucciones del alojamiento y el contacto del operador. Lleva el móvil cargado y apunta lo imprescindible en papel si crees que no podrás cargarlo. Acordad la alternativa antes de viajar para que funcione aunque no podáis intercambiar mensajes. Comprueba el estado del vuelo con la aerolínea o en los paneles del aeropuerto.",
      "Si la maleta no llega, sigue las indicaciones del servicio de equipaje de la aerolínea. Guarda en privado el contacto o la referencia que te den para el seguimiento. Recalcula la hora a la que podrás salir y usa la alternativa si ya no llegas al enlace o al punto de encuentro a tiempo. En el chat basta con avisar del retraso. Guarda los documentos del equipaje para la aerolínea.",
      "## Plantilla para rellenar antes del vuelo",
      "Copia la plantilla en una nota que puedas abrir sin conexión. Completa los campos según tu ruta y comparte solo los datos que el grupo necesite para coordinarse.",
      "- **Llegada**. Fecha y hora locales […] · terminal […] · margen para controles y equipaje […].",
      "- **Plan A**. Operador y servicio […] · salida y último transbordo […] · tramo hasta el alojamiento […].",
      "- **Cambio de plan**. Pasaré al plan B a las […] o si ocurre […].",
      "- **Plan B por mi cuenta**. Transporte autorizado […] · parada o recogida oficial […] · contacto […] · precio máximo para ir solo […].",
      "- **Si viajamos en grupo**. Punto público […] · hora límite de espera […] · qué hará cada persona si no hay aviso […].",
      "- **Alojamiento y equipaje**. Instrucciones de entrada tardía […] · contacto del alojamiento […] · cómo localizar el servicio de equipaje al llegar […].",
      "## Coordina los detalles antes de volar",
      "Si te interesa organizar el traslado con otros pasajeros de tu vuelo, [apúntate a la lista de espera de la beta](/es#beta). La inscripción no garantiza una invitación, cobertura en un aeropuerto concreto ni una fecha de lanzamiento. Consulta las [preguntas frecuentes sobre cambios de planes](/es#faq).",
      "## También te puede ayudar",
      "[Qué ocurre al apuntarte a la beta de Cojauny](/es/blog/cojauny-beta-access-guide)",
      "[Taxi, tren o traslado compartido: cómo elegir](/es/blog/airport-transfer-options)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 5
  },
  {
    "postId": "post-016",
    "slug": "late-arrival-airport-transfer-plan",
    "locale": "en",
    "title": "Late arrival: prepare a transfer backup plan",
    "summary": "Plan how to leave the airport when you land late. Check the last connection and prepare a backup for delays, missing bags or no mobile signal.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Cojauny logo with a mountain silhouette",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "You land late and it looks like you might make the last train. You still need to get through arrivals, collect your bag and reach the platform. Before you travel, work out how much time you need and what you will do if you miss it. Your backup should work if you are travelling alone, nobody else on your flight can join you or your phone runs out of battery.",
      "## Find the last service that gets you to your destination",
      "Use the operator's official website to plan a route from your arrival terminal to your accommodation. Check the last departure for each leg, the platform or stop and the time you need to change terminals or make a connection. If you can catch the first train but miss the last connection, check whether you can still reach your destination from that stop.",
      "Use the local date when you expect to leave the terminal. If you land before midnight but get out after midnight, check the following day. Look for works, service changes and different timetables for weekends and holidays. Check the route again before boarding and again when you land if you can.",
      "Estimate when you will reach the first stop. Allow time to leave the plane, go through any checks, collect your bags and walk from arrivals. If you need a step-free route, check lift availability and how to reach and board the vehicle. Set a cutoff that gives you time to switch to your backup before starting a journey you may not be able to finish.",
      "## Pick a backup you can use on your own",
      "Check whether a bus listed by its operator, a taxi from an official rank or another licensed service can get you to your destination when you arrive. If the backup needs a booking, ask the operator about late pickups and note the permitted pickup area. The public place where you meet your group can differ from where you board.",
      "Ask for the total cost for your route. Check whether there is a fixed fare, a meter, a late-night supplement, a waiting charge or a different price for another vehicle. Check capacity for people and bags and confirm any accessibility needs. Use the price you would pay on your own to decide what you are willing to spend.",
      "If a delay forces you to change plans, confirm price and availability through the operator's official channel before heading to the pickup point. If that option also falls through, ask airport staff what licensed options are available. Let your accommodation know through its official channel and check how to get in if you miss the normal check-in time.",
      "For Madrid-Barajas, see the [Madrid-Barajas arrival guide](/airports/madrid-barajas), [Aena's transport options](https://www.aena.es/en/adolfo-suarez-madrid-barajas.html) and its [official taxi rank information](https://www.aena.es/en/adolfo-suarez-madrid-barajas/getting-there/taxi.html). Official sources checked on 10 December 2026. Check the timetable for your journey with the operator.",
      "## Agree how long the group will wait",
      "Before boarding, agree on a public meeting place, the terminal, a cutoff in local time and how you will let each other know if plans change. If you know you will miss the cutoff, send an update when you have a connection. It is enough to say you are still waiting for a bag or are switching to plan B. Decide what everyone will do if no message arrives.",
      "If you already booked transport, ask the operator how long they will wait, how to change the pickup time and whether there is a cancellation or no-show charge. Telling the group or updating the plan in Cojauny does not change the operator's booking. Use the operator's channel to change or cancel it and confirm which terms apply.",
      "## Prepare to get by without your phone",
      "Keep a private note that opens without a connection, or write down the terminal, official pickup area, accommodation instructions and the operator's contact details. Charge your phone and keep the essentials on paper if charging may be difficult. Agree on the backup before travelling so it still works if you cannot exchange messages. Check flight status with the airline or on airport displays.",
      "If your bag does not arrive, follow the airline's baggage service instructions. Keep any contact details or reference they give you for tracking the case private. Work out when you can leave again and switch to your backup if you will miss the connection or the group. In the chat, it is enough to say you are delayed. Keep the baggage documents for the airline.",
      "## A template to fill in before boarding",
      "Copy the template into a note you can open without a connection. Fill in the fields for your route and share only what the group needs to coordinate.",
      "- **Arrival**. Local date and time […] · terminal […] · time for checks and baggage […].",
      "- **Plan A**. Operator and service […] · departure and last connection […] · route to accommodation […].",
      "- **When to switch**. I'll use plan B at […] or if […].",
      "- **Plan B on my own**. Licensed service […] · official stop or pickup […] · contact […] · maximum solo fare […].",
      "- **If travelling as a group**. Public meeting place […] · waiting cutoff […] · what each person does if no message arrives […].",
      "- **Accommodation and bags**. Late check-in instructions […] · accommodation contact […] · how to find baggage services on arrival […].",
      "## Coordinate the details before you fly",
      "If you want to coordinate your airport ride with people on your flight, [join the beta waitlist](/#beta). Registration does not guarantee an invitation, coverage at a particular airport or a launch date. See the [FAQ on changing plans](/#faq).",
      "## More practical guides",
      "[What happens when you join the Cojauny beta waitlist](/blog/cojauny-beta-access-guide)",
      "[Taxi, train or shared transfer: how to choose](/blog/airport-transfer-options)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 5
  },
  {
    "postId": "post-016",
    "slug": "late-arrival-airport-transfer-plan",
    "locale": "de",
    "title": "Späte Ankunft: Plan B für den Transfer",
    "summary": "Plane deine Abfahrt vom Flughafen bei später Landung. Prüfe den letzten Anschluss und bereite eine Alternative für Verspätungen, fehlendes Gepäck oder fehlenden Empfang vor.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Cojauny-Logo mit Bergsilhouette",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Du landest spät und könntest die letzte Bahn gerade noch erreichen. Bis zum Bahnsteig musst du aber noch durch den Ankunftsbereich und deinen Koffer abholen. Überlege vor dem Flug, wie viel Zeit du dafür brauchst und was du machst, wenn du die Bahn verpasst. Dein Plan B soll auch funktionieren, wenn du allein weiterfährst, niemand aus deinem Flug mitfahren kann oder der Handy-Akku leer ist.",
      "## Finde die letzte Verbindung, die dich ans Ziel bringt",
      "Plane die Strecke von deinem Ankunftsterminal bis zur Unterkunft über die offizielle Website des Verkehrsunternehmens. Prüfe für jede Etappe die letzte Abfahrt, das Gleis oder die Haltestelle und die Zeit, die du zum Umsteigen oder für einen Terminalwechsel brauchst. Wenn du zwar die erste Bahn, aber den letzten Anschluss verpasst, prüfe, ob du von dort noch bis zur Unterkunft kommst.",
      "Suche nach dem Datum, an dem du das Terminal nach Ortszeit verlassen wirst. Landest du vor Mitternacht und kommst erst danach aus der Ankunftshalle, prüfe den nächsten Kalendertag. Achte auf Baustellen, Fahrplanänderungen und abweichende Zeiten an Wochenenden oder Feiertagen. Prüfe die Verbindung vor dem Einsteigen und, wenn möglich, nach der Landung erneut.",
      "Schätze, wann du die erste Haltestelle erreichst. Plane Zeit für das Aussteigen, mögliche Kontrollen, die Gepäckausgabe und den Fußweg ein. Wenn du einen stufenfreien Weg brauchst, prüfe die Aufzüge, den Zugang zur Haltestelle und den Einstieg. Lege fest, ab wann du Plan B nimmst, damit du nicht erst an einem Umsteigebahnhof nach einer Alternative suchen musst.",
      "## Wähle eine Alternative, die du allein nutzen kannst",
      "Prüfe, ob du mit einem Bus aus dem offiziellen Fahrplan, einem Taxi vom offiziellen Stand oder einem anderen zugelassenen Fahrdienst um deine Ankunftszeit ans Ziel kommst. Falls du die Alternative buchen musst, frage den Anbieter, ob er dich auch spät abholt, und notiere den erlaubten Abholbereich. Der öffentliche Treffpunkt eurer Gruppe kann an einer anderen Stelle liegen als der Abholbereich.",
      "Frag nach dem Gesamtpreis für deine Route. Kläre, ob ein Festpreis oder das Taxameter gilt und ob Zuschläge für Nachtfahrt, Wartezeit oder ein anderes Fahrzeug anfallen. Prüfe die Zahl der Sitzplätze, den Gepäckraum und ob das Fahrzeug für dich zugänglich ist. Ermittle vorab, welchen Betrag du bei einer Fahrt allein zahlen müsstest und was du höchstens ausgeben möchtest.",
      "Wenn du wegen eines verspäteten Flugs oder langen Wartens umplanen musst, lass dir Preis und Verfügbarkeit über den offiziellen Kanal des Anbieters bestätigen, bevor du zum Abholpunkt gehst. Fällt auch diese Möglichkeit aus, frag das Flughafenpersonal nach anderen zugelassenen Angeboten. Melde dich über den offiziellen Kontakt deiner Unterkunft und kläre, wie du nach Ende der üblichen Check-in-Zeit hineinkommst.",
      "Für Madrid-Barajas findest du den [Ankunftsratgeber für Madrid-Barajas](/de/airports/madrid-barajas), die [Verkehrsoptionen bei Aena (auf Englisch)](https://www.aena.es/en/adolfo-suarez-madrid-barajas.html) und die [offiziellen Hinweise zu Taxiständen (auf Englisch)](https://www.aena.es/en/adolfo-suarez-madrid-barajas/getting-there/taxi.html). Offizielle Quellen geprüft am 10. Dezember 2026. Prüfe den Fahrplan für deine Reise beim Verkehrsunternehmen.",
      "## Vereinbart, wie lange ihr aufeinander wartet",
      "Einigt euch vor dem Einsteigen auf einen öffentlichen Treffpunkt, das Terminal, eine Wartefrist in Ortszeit und einen Weg, euch bei Änderungen Bescheid zu sagen. Wenn du weißt, dass du es nicht rechtzeitig schaffst, sag Bescheid, sobald du Empfang hast. Es reicht zu schreiben, dass du auf deinen Koffer wartest oder zu Plan B wechselst. Entscheidet vorher, was jede Person macht, wenn keine Nachricht kommt.",
      "Wenn ihr schon gebucht habt, fragt beim Anbieter, wie lange er wartet, wie ihr die Abholzeit ändert und ob bei Absage oder Nichterscheinen Kosten anfallen. Wenn ihr der Gruppe Bescheid sagt oder euren Plan in Cojauny ändert, bleibt die Buchung beim Anbieter bestehen. Ändert oder storniert sie beim Anbieter und lasst euch bestätigen, welche Bedingungen gelten.",
      "## Plane so, dass du auch ohne Handy weiterkommst",
      "Speichere Terminal, offiziellen Abholbereich, Hinweise zum Zugang zur Unterkunft und den Kontakt des Anbieters in einer privaten Notiz, die sich ohne Internet öffnen lässt. Lade dein Handy vor dem Flug und schreibe die wichtigsten Angaben auf Papier, falls du es unterwegs nicht laden kannst. Vereinbart die Alternative vor dem Flug, damit sie auch dann funktioniert, wenn ihr euch keine Nachrichten schicken könnt. Prüfe den Flugstatus bei der Fluggesellschaft oder auf den Anzeigen am Flughafen.",
      "Wenn dein Koffer nicht ankommt, folge den Hinweisen der Gepäckstelle deiner Fluggesellschaft. Bewahre Kontaktdaten oder Vorgangsnummern für die Nachverfolgung privat auf. Schätze neu, wann du abfahren kannst, und nutze deine Alternative, wenn du den Anschluss oder das Treffen verpasst. Im Chat genügt ein Hinweis auf die Verspätung. Hebe die Gepäckunterlagen für die Fluggesellschaft auf.",
      "## Vorlage zum Ausfüllen vor dem Flug",
      "Kopiere die Vorlage in eine Notiz, die du ohne Internet öffnen kannst. Ergänze die Angaben für deine Reise und teile nur die Informationen, die ihr für eure Absprache braucht.",
      "- **Ankunft**. Datum und Ortszeit […] · Terminal […] · Zeit für Kontrollen und Gepäck […].",
      "- **Plan A**. Anbieter und Verbindung […] · Abfahrt und letzter Anschluss […] · Weg bis zur Unterkunft […].",
      "- **Wechsel zu Plan B**. Ich nehme Plan B um […] oder wenn […].",
      "- **Plan B für die Fahrt allein**. Zugelassener Anbieter […] · offizielle Haltestelle oder Abholung […] · Kontakt […] · Höchstpreis für die Fahrt allein […].",
      "- **Für die Fahrt in der Gruppe**. Öffentlicher Treffpunkt […] · Ende der Wartezeit […] · was jede Person ohne Nachricht macht […].",
      "- **Unterkunft und Gepäck**. Hinweise für späten Check-in […] · Kontakt der Unterkunft […] · Weg zur Gepäckstelle nach der Ankunft […].",
      "## Stimme die Details vor dem Abflug ab",
      "Wenn du die Fahrt mit Mitreisenden desselben Flugs organisieren möchtest, [trag dich in die Beta-Warteliste ein](/de#beta). Die Anmeldung garantiert weder eine Einladung noch Verfügbarkeit an einem bestimmten Flughafen oder einen Starttermin. Lies die [häufig gestellten Fragen zu Planänderungen](/de#faq).",
      "## Weitere praktische Tipps",
      "[Was die Anmeldung zur Cojauny-Beta bedeutet](/de/blog/cojauny-beta-access-guide)",
      "[Taxi, Bahn oder geteilter Transfer: So entscheidest du](/de/blog/airport-transfer-options)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 5
  },
  {
    "postId": "post-016",
    "slug": "late-arrival-airport-transfer-plan",
    "locale": "fr",
    "title": "Arrivée tardive : prévoir un plan B",
    "summary": "Préparez votre départ de l’aéroport si vous arrivez tard. Vérifiez la dernière correspondance et prévoyez les retards, les bagages manquants et l’absence de réseau.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Logo Cojauny avec une silhouette de montagnes",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Vous atterrissez tard et pensez pouvoir encore prendre le dernier train. Il faut pourtant passer par les arrivées, récupérer votre valise et rejoindre le quai. Avant de partir, estimez le temps dont vous aurez besoin et décidez quoi faire si vous ratez le train. Votre plan B doit fonctionner même si vous voyagez seul, si aucun passager de votre vol ne se joint à vous ou si votre téléphone n’a plus de batterie.",
      "## Vérifiez la dernière liaison qui vous mène à destination",
      "Consultez le site officiel du transporteur pour préparer le trajet du terminal jusqu’à votre hébergement. Vérifiez le dernier départ de chaque étape, le quai ou l’arrêt et le temps nécessaire pour changer de terminal ou prendre une correspondance. Si vous pouvez prendre le premier train mais pas la dernière correspondance, vérifiez si vous pouvez encore rejoindre votre hébergement depuis cet arrêt.",
      "Utilisez la date locale à laquelle vous sortirez du terminal. Si vous atterrissez avant minuit et sortez après, vérifiez les horaires du lendemain. Repérez les travaux, les changements de service et les horaires différents le week-end ou les jours fériés. Vérifiez de nouveau avant l’embarquement puis, si possible, à l’arrivée.",
      "Estimez l’heure à laquelle vous atteindrez le premier arrêt. Prévoyez le temps de sortir de l’avion, de passer d’éventuels contrôles, de récupérer vos bagages et de marcher depuis les arrivées. Si vous avez besoin d’un itinéraire sans marches, vérifiez les ascenseurs et les conditions d’accès au véhicule. Fixez une heure limite qui vous laisse le temps de prendre une autre option avant de vous retrouver bloqué à un arrêt intermédiaire.",
      "## Choisissez une solution que vous pouvez utiliser seul",
      "Vérifiez si un bus indiqué par le transporteur, un taxi d’une station officielle ou un autre service agréé peut vous conduire à destination à l’heure prévue. Si ce trajet exige une réservation, demandez au transporteur s’il assure les prises en charge tardives et notez la zone autorisée. Le point de rendez-vous public du groupe peut se trouver ailleurs que le lieu de prise en charge.",
      "Demandez le montant total pour votre itinéraire. Vérifiez s’il s’agit d’un forfait, d’une course au compteur, et si des frais de nuit ou d’attente ou un changement de véhicule peuvent modifier le prix. Confirmez le nombre de places, la place pour les bagages et vos besoins d’accessibilité. Calculez le coût si vous voyagez seul et fixez un budget avant de partir.",
      "Si un retard vous oblige à changer de plan, confirmez le prix et la disponibilité par le canal officiel du transporteur avant d’aller au point de prise en charge. Si ce trajet devient lui aussi impossible, demandez au personnel de l’aéroport quelles autres options agréées sont disponibles. Prévenez votre hébergement par son canal officiel et vérifiez comment y entrer si vous arrivez après l’heure habituelle d’accueil.",
      "Pour Madrid-Barajas, consultez le [guide d’arrivée à Madrid-Barajas](/fr/airports/madrid-barajas), les [options de transport d’Aena (en anglais)](https://www.aena.es/en/adolfo-suarez-madrid-barajas.html) et ses [indications sur les stations de taxis officielles (en anglais)](https://www.aena.es/en/adolfo-suarez-madrid-barajas/getting-there/taxi.html). Sources officielles consultées le 10 décembre 2026. Vérifiez l’horaire de votre trajet auprès du transporteur.",
      "## Convenez d’une heure limite pour le groupe",
      "Avant d’embarquer, convenez d’un rendez-vous public, du terminal, d’une heure limite locale et de la façon de prévenir les autres si le plan change. Si vous savez que vous arriverez après cette heure, envoyez un message dès que vous avez du réseau. Dites simplement que vous attendez toujours votre valise ou que vous passez au plan B. Décidez ce que chacun fera si aucun message n’arrive.",
      "Si vous avez déjà réservé un transport, demandez au transporteur combien de temps il attend, comment modifier l’heure et quels frais s’appliquent en cas d’annulation ou d’absence. Prévenir le groupe ou mettre à jour le trajet dans Cojauny ne modifie pas la réservation du transporteur. Pour la changer ou l’annuler, passez par le transporteur et vérifiez les conditions applicables.",
      "## Préparez-vous à continuer sans téléphone",
      "Gardez dans une note privée accessible sans connexion ou sur papier le terminal, la zone officielle de prise en charge, les instructions d’accès à l’hébergement et le contact du transporteur. Chargez votre téléphone avant le vol et notez l’essentiel sur papier si vous risquez de ne pas pouvoir le charger. Mettez-vous d’accord à l’avance sur un plan de repli qui fonctionne même sans échange de messages. Vérifiez l’état du vol auprès de la compagnie ou sur les écrans de l’aéroport.",
      "Si votre valise n’arrive pas, suivez les consignes du service bagages de la compagnie aérienne. Gardez pour vous les coordonnées ou la référence de dossier qu’il vous transmet pour la suite. Estimez de nouveau votre heure de sortie et passez au plan B si vous risquez de manquer la correspondance ou le rendez-vous. Dans la messagerie, il suffit d’annoncer le retard. Conservez les documents de bagages pour la compagnie.",
      "## Modèle à remplir avant le vol",
      "Copiez le modèle dans une note consultable sans connexion. Remplissez les champs pour votre trajet et partagez seulement les informations nécessaires au groupe.",
      "- **Arrivée**. Date et heure locales […] · terminal […] · temps prévu pour les contrôles et les bagages […].",
      "- **Plan A**. Transporteur et service […] · départ et dernière correspondance […] · trajet jusqu’à l’hébergement […].",
      "- **Passage au plan B**. Je passe au plan B à […] ou si […].",
      "- **Plan B en solo**. Transport agréé […] · arrêt ou prise en charge officielle […] · contact […] · budget maximal en solo […].",
      "- **Trajet en groupe**. Rendez-vous public […] · heure limite d’attente […] · ce que chacun fait sans message […].",
      "- **Hébergement et bagages**. Instructions d’arrivée tardive […] · contact de l’hébergement […] · emplacement du service bagages à l’arrivée […].",
      "## Coordonnez les détails avant le vol",
      "Si vous souhaitez organiser le trajet avec des passagers de votre vol, [inscrivez-vous sur la liste d’attente de la bêta](/fr#beta). L’inscription ne garantit ni invitation, ni disponibilité dans un aéroport précis, ni date de lancement. Consultez les [questions fréquentes sur les changements de programme](/fr#faq).",
      "## Autres guides pratiques",
      "[Que se passe-t-il après l’inscription à la bêta Cojauny ?](/fr/blog/cojauny-beta-access-guide)",
      "[Taxi, train ou transfert partagé : comment choisir](/fr/blog/airport-transfer-options)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 5
  },
  {
    "postId": "post-017",
    // Product confirms availability, invitations, referrals and privacy under PROD-01 before publication.
    // Landing keeps these four drafts and the RSS in sync when the signup, demo or support routes change.
    "slug": "cojauny-beta-access-guide",
    "locale": "es",
    "title": "Qué ocurre al apuntarte a la beta de Cojauny",
    "summary": "Infórmate sobre el registro en la lista de espera de Cojauny, el acuse de recepción y cómo preparar tu primer vuelo si obtienes acceso a la beta.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Logotipo de Cojauny con silueta de montañas",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Cojauny está pensado para coordinar el traslado desde el aeropuerto de llegada con otras personas de tu vuelo. Si viajas por tu cuenta y te interesa compartir parte del trayecto, puedes plantearte un punto de encuentro, la hora y el reparto del coste antes de decidir. La lista de espera te permite mostrar interés en la beta mientras preparas tu traslado por tu cuenta.",
      "## Registro, acuse, orientación y acceso",
      "1. **Registro**. Apúntate con tu correo en el formulario breve de la portada o usa el [formulario completo](/es#beta) para añadir datos de viaje. Antes de enviarlo, revisa las condiciones y la política de privacidad. Recibir novedades es una opción separada del alta.",
      "2. **Acuse de recepción**. Cuando el formulario confirma un alta nueva, indica que tu solicitud está guardada en la lista de espera. El sistema prepara un correo de acuse por separado. Su entrega puede tardar. Si la página confirmó el alta y todavía no ves el mensaje, revisa la carpeta de correo no deseado. Si la página indicó un error, revisa los campos o consulta a soporte.",
      "3. **Orientación**. Puedes consultar esta guía y la vista previa para entender el proceso mientras esperas. Usa la orientación para preparar tu viaje y decidir qué información te interesa compartir. El acuse y la demo son distintos de las instrucciones de acceso.",
      "4. **Acceso a la beta**. Solo si recibes una invitación de acceso, sigue sus instrucciones y comprueba qué versión y funciones incluye. Ni el alta ni el acuse activan una cuenta en la app. Inscribirte tampoco garantiza una invitación, una fecha de acceso ni cobertura en un aeropuerto concreto.",
      "## Prepara tu primer vuelo si recibes acceso",
      "Ten a mano el número de vuelo y la fecha de salida que figura en tu billete. Con acceso a la app, usa esos datos para buscar el vuelo y comprueba el resultado antes de añadirlo. Revisa fecha, origen y destino, especialmente si hay varios trayectos con números parecidos. Usa la aerolínea o los paneles del aeropuerto para consultar cambios de vuelo.",
      "**Vista previa ilustrativa de la demo de Cojauny.** Muestra los campos del buscador de vuelos con datos de ejemplo. Las rutas, horarios y cifras que aparecen en la imagen son ilustrativos y no indican disponibilidad.",
      "![Ilustración del buscador con campos para el número y la fecha del vuelo](/images/mockups/es/mockup-flight-search.svg)",
      "Un Jaunt es un plan para compartir el traslado desde el aeropuerto de llegada con pasajeros de tu mismo vuelo. Si el vuelo muestra algún Jaunt que encaja contigo, comprueba el destino, el horario, las plazas y el equipaje antes de sumarte. Acordad con el grupo un punto público de encuentro y cómo repartir el importe. Cuando haya que reservar o pagar el transporte, hacedlo por separado con el operador o según el acuerdo del grupo.",
      "## Si todavía no hay un grupo",
      "Puede que no haya ningún Jaunt para el vuelo que has añadido o que los planes disponibles terminen en otra zona. Confirma primero el vuelo y su fecha. Si no encuentras un plan que encaje, organiza tu salida con transporte público o un operador autorizado. Puedes consultar la [guía para elegir traslado](/es/blog/airport-transfer-options) y decidir qué alternativa usar antes de aterrizar.",
      "Mantén ese plan alternativo hasta que hayas acordado el trayecto con el grupo y confirmado sus condiciones. Los detalles de la demo ilustran cómo preparar el traslado. Si recibes acceso, guíate por las funciones que indique esa versión y los pasos que aparezcan en la app.",
      "## Invitaciones y enlaces compartidos",
      "Si recibes un enlace de referido, sirve para abrir la lista de espera. Cualquier persona que se apunte desde ahí sigue el mismo paso de registro. Compartir un enlace, recibir visitas o ver un registro asociado no confirma prioridad, una invitación ni una fecha de acceso. Evita dar plazos a otras personas basándote en ese enlace.",
      "## Envía comentarios y consulta tus opciones de privacidad",
      "Usa el [formulario de comentarios](/es#feedback) para contar qué parte de la lista o de la guía no te queda clara. Indica el paso y qué esperabas encontrar. Evita adjuntar documentos de viaje, códigos o datos de otras personas. Si tienes una duda sobre tu registro, los datos de contacto están en [soporte](/es/support).",
      "Para apuntarte a la lista, no necesitas enviar un documento de identidad ni una tarjeta de embarque. Un acuse de recepción se refiere al registro en la lista y una verificación de correo comprueba el acceso a un buzón. Ninguno de los dos acredita la identidad de una persona.",
      "La [política de privacidad](/es/legal/privacy) explica los datos que se tratan y cómo pedir acceso, corrección o eliminación. Si ya tienes una cuenta de la app, consulta las [instrucciones de eliminación de cuenta](/es/account-deletion). Si solo estás en la lista de espera, usa el contacto indicado en la política para preguntar por esos datos. Puedes ajustar el consentimiento de analítica desde las preferencias de cookies del pie de página.",
      "## Apúntate a la lista de acceso",
      "Si te interesa la beta, [apúntate a la lista de espera](/es#beta). Para entender cómo se coordina un traslado y qué pasa si cambia tu plan, consulta las [preguntas frecuentes](/es#faq).",
      "## También te puede ayudar",
      "[Taxi, tren o traslado compartido: cómo elegir](/es/blog/airport-transfer-options)",
      "[Cómo repartir el coste de un taxi al aeropuerto](/es/blog/split-airport-taxi-cost)"
    ],
    "tags": [
      "traslado aeropuerto",
      "planificación de viajes"
    ],
    "categories": [
      "planificación de viajes"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 4
  },
  {
    "postId": "post-017",
    "slug": "cojauny-beta-access-guide",
    "locale": "en",
    "title": "What happens when you join the Cojauny beta waitlist",
    "summary": "Find out how the Cojauny waitlist and acknowledgement work, and how to prepare your first flight if you get beta access.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Cojauny logo with a mountain silhouette",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Cojauny is designed to help people on the same flight coordinate a ride from their arrival airport. If you're travelling on your own and might share part of the journey, you can think through where to meet, when to leave and how to split the cost before you decide. The waitlist lets you register your interest in the beta while making a plan you can use independently.",
      "## Registration, acknowledgement, guidance and access",
      "1. **Registration**. Use the short email form on the homepage or use the [full form](/#beta) to add travel details. Review the terms and privacy policy before submitting. Signing up for updates is a separate choice.",
      "2. **Acknowledgement**. When the form confirms a new signup, it means the request was saved on the waitlist. The system prepares a separate acknowledgement email. Delivery may take time. If the page confirmed your signup and you have not seen the message, check your junk folder. If the page showed an error, check the fields or contact support.",
      "3. **Guidance**. Read this guide and look at the preview while you wait. Use the guidance to prepare for your journey and decide what information you are comfortable sharing. The acknowledgement and demo are separate from access instructions.",
      "4. **Beta access**. If you receive an access invitation, follow its instructions and check which version and features it covers. Registration and the acknowledgement do not activate an app account. Signing up also does not guarantee an invitation, an access date or coverage at a particular airport.",
      "## Prepare your first flight if you get access",
      "Have the flight number and departure date from your ticket handy. With app access, use those details to find the flight and check the result before adding it. Check the date, departure airport and destination, especially if several flights have similar numbers. Use the airline or airport displays to check for flight changes.",
      "**Illustrative preview from the Cojauny demo.** It shows the flight search fields using sample data. The routes, times and numbers in the image are illustrations and do not show availability.",
      "![Illustration of the flight search fields for flight number and date](/images/mockups/en/mockup-flight-search.svg)",
      "A Jaunt is a plan to share ground transport from the arrival airport with passengers on your flight. If you see a Jaunt for your flight that suits you, check its destination, timing, seats and luggage needs before joining. Agree on a public meeting place and how you will split the fare. Arrange any transport booking or payment separately with the operator or as agreed by the group.",
      "## If there is no group yet",
      "There may be no Jaunt for the flight you added, or the plans may end in a different area. First check the flight and date. If you cannot find a plan that works, arrange public transport or a licensed operator yourself. Use the [airport transfer options guide](/blog/airport-transfer-options) to pick a backup before you land.",
      "Keep that backup until you have agreed the ride and checked the conditions. The demo illustrates how passengers might plan a ride. If you receive access, follow the instructions in the app and check which features are included in that version.",
      "## Invitations and shared links",
      "A referral link can take someone to the waitlist. Anyone who signs up from it still completes the registration step. Sharing a link, receiving visits or seeing a signup associated with it does not confirm priority, an invitation or an access date. Avoid giving someone an estimate of when they will get in based on the link.",
      "## Send feedback and review your privacy options",
      "Use the [feedback form](/#feedback) to tell us which part of the waitlist or guide is unclear. Describe the step and what you expected to find. Leave out travel documents, codes and other people's information. For questions about an existing signup, find contact details on the [support page](/support).",
      "You do not need to send an identity document or boarding pass to join the waitlist. An acknowledgement relates to the waitlist registration and email verification checks access to an inbox. Neither establishes a person's identity.",
      "The [privacy policy](/legal/privacy) explains what data is handled and how to request access, correction or deletion. If you already have an app account, see the [account deletion instructions](/account-deletion). If you are only on the waitlist, use the contact in the privacy policy to ask about those details. Analytics consent can be adjusted in the footer's cookie preferences.",
      "## Join the waitlist",
      "If you are interested in the beta, [join the beta waitlist](/#beta). For more on planning an airport ride and what happens if plans change, read the [frequently asked questions](/#faq).",
      "## More practical guides",
      "[Taxi, train or shared transfer: how to choose](/blog/airport-transfer-options)",
      "[How to split an airport taxi fare](/blog/split-airport-taxi-cost)"
    ],
    "tags": [
      "airport transfer",
      "travel planning"
    ],
    "categories": [
      "travel planning"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 4
  },
  {
    "postId": "post-017",
    "slug": "cojauny-beta-access-guide",
    "locale": "de",
    "title": "Was die Anmeldung zur Cojauny-Beta bedeutet",
    "summary": "Erfahre, wie die Warteliste und die Eingangsbestätigung funktionieren und wie du deinen ersten Flug vorbereitest, wenn du Beta-Zugang erhältst.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Cojauny-Logo mit Bergsilhouette",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Mit Cojauny sollen Reisende desselben Flugs die gemeinsame Fahrt vom Zielflughafen planen können. Wenn du allein fliegst und ein Stück der Strecke teilen möchtest, kannst du vor der Entscheidung über Treffpunkt, Abfahrtszeit und Kostenaufteilung nachdenken. Mit dem Eintrag auf der Warteliste meldest du Interesse an der Beta an, während du deine Fahrt unabhängig davon planst.",
      "## Anmeldung, Eingangsbestätigung, Orientierung und Zugang",
      "1. **Anmeldung**. Trag dich über das kurze E-Mail-Formular auf der Startseite ein oder ergänze deine Reiseangaben im [ausführlichen Formular](/de#beta). Lies vor dem Absenden die Bedingungen und die Datenschutzerklärung. Ob du Neuigkeiten erhalten möchtest, entscheidest du separat.",
      "2. **Eingangsbestätigung**. Wenn das Formular eine neue Anmeldung bestätigt, wurde deine Anfrage auf der Warteliste gespeichert. Das System bereitet eine separate Bestätigungs-E-Mail vor. Sie kann verzögert eintreffen. Wenn die Seite deine Anmeldung bestätigt hat und du die E-Mail nicht findest, prüfe den Spamordner. Wenn die Seite einen Fehler angezeigt hat, prüfe deine Angaben oder wende dich an den Support.",
      "3. **Orientierung**. Während du wartest, kannst du diese Anleitung und die Vorschau ansehen. Nutze sie, um deine Fahrt vorzubereiten und zu entscheiden, welche Angaben du teilen möchtest. Die Eingangsbestätigung und die Demo sind unabhängig von den Zugangshinweisen.",
      "4. **Beta-Zugang**. Wenn du eine Einladung erhältst, folge den Hinweisen darin und prüfe, welche Version und Funktionen sie umfasst. Eine Anmeldung oder Eingangsbestätigung schaltet kein App-Konto frei. Die Anmeldung garantiert weder eine Einladung noch einen Zugangstermin oder die Verfügbarkeit an einem bestimmten Flughafen.",
      "## Bereite deinen ersten Flug vor, wenn du Zugang bekommst",
      "Halte Flugnummer und Abflugdatum aus deinem Ticket bereit. Wenn du Zugang zur App hast, suche damit nach deinem Flug und prüfe das Ergebnis vor dem Hinzufügen. Vergleiche Datum, Abflugort und Ziel, besonders wenn mehrere Flüge ähnliche Nummern haben. Prüfe Flugänderungen bei der Fluggesellschaft oder auf den Anzeigen am Flughafen.",
      "**Illustrative Vorschau aus der Cojauny-Demo.** Sie zeigt die Felder der Flugsuche mit Beispieldaten. Die abgebildeten Strecken, Uhrzeiten und Zahlen sind Beispiele und zeigen keine Verfügbarkeit an.",
      "![Illustration der Flugsuche mit Feldern für Flugnummer und Datum](/images/mockups/de/mockup-flight-search.svg)",
      "Ein Jaunt ist ein Plan für eine gemeinsame Fahrt vom Zielflughafen mit anderen Reisenden auf deinem Flug. Wenn du für deinen Flug einen passenden Jaunt siehst, prüfe Fahrtziel, Uhrzeit, Sitzplätze und Gepäck, bevor du mitmachst. Vereinbart einen öffentlichen Treffpunkt und legt fest, wie ihr die Kosten teilt. Klärt eine Buchung oder Zahlung separat mit dem Anbieter oder in der Gruppe.",
      "## Wenn es noch keine passende Gruppe gibt",
      "Vielleicht gibt es für deinen Flug noch keinen Jaunt oder die geplanten Fahrten führen in eine andere Gegend. Prüfe zuerst Flug und Datum. Wenn keine Fahrt passt, plane selbst mit öffentlichen Verkehrsmitteln oder einem zugelassenen Anbieter. Im [Ratgeber zu Flughafentransfers](/de/blog/airport-transfer-options) kannst du vor der Landung eine Alternative auswählen.",
      "Halte die Alternative bereit, bis ihr die Fahrt abgesprochen und die Bedingungen geprüft habt. Die Demo zeigt beispielhaft, wie man einen Transfer planen kann. Wenn du Zugang erhältst, beachte die Hinweise in der App und prüfe, welche Funktionen deine Version umfasst.",
      "## Einladungen und geteilte Links",
      "Ein Empfehlungslink kann andere zur Warteliste führen. Wer ihn nutzt, meldet sich dort regulär an. Das Teilen des Links, Besuche oder eine zugeordnete Anmeldung bestätigen weder einen Vorrang noch eine Einladung oder einen Zugangstermin. Leite daraus keinen Termin für andere ab.",
      "## Feedback geben und Datenschutzoptionen ansehen",
      "Nutze das [Feedbackformular](/de#feedback), wenn etwas an der Warteliste oder der Anleitung unklar ist. Beschreibe den Schritt und was du erwartet hast. Verzichte auf Reiseunterlagen, Codes und Angaben zu anderen Personen. Kontaktmöglichkeiten für Fragen zu deiner Anmeldung findest du beim [Support](/de/support).",
      "Für den Eintrag auf der Warteliste brauchst du weder einen Ausweis noch eine Bordkarte zu schicken. Die Eingangsbestätigung bezieht sich auf den Wartelisteneintrag. Bei der E-Mail-Bestätigung wird der Zugang zu einem Postfach geprüft. Die Identität einer Person lässt sich damit nicht nachweisen.",
      "Die [Datenschutzerklärung](/de/legal/privacy) erklärt, welche Daten verarbeitet werden und wie du Auskunft, Berichtigung oder Löschung beantragst. Wenn du bereits ein App-Konto hast, findest du eine [Anleitung zur Kontolöschung](/de/account-deletion). Stehst du nur auf der Warteliste, nutze für Fragen zu diesen Daten den Kontakt aus der Datenschutzerklärung. Die Einwilligung in Analyse-Cookies kannst du in den Cookie-Einstellungen am Seitenende ändern.",
      "## Trag dich in die Warteliste ein",
      "Wenn dich die Beta interessiert, [trag dich in die Beta-Warteliste ein](/de#beta). In den [häufig gestellten Fragen](/de#faq) erfährst du mehr zur Planung einer Fahrt und dazu, was bei einer Planänderung passiert.",
      "## Weitere praktische Tipps",
      "[Taxi, Bahn oder geteilter Transfer: So entscheidest du](/de/blog/airport-transfer-options)",
      "[Kosten für ein Flughafentaxi aufteilen](/de/blog/split-airport-taxi-cost)"
    ],
    "tags": [
      "Flughafentransfer",
      "Reiseplanung"
    ],
    "categories": [
      "Reiseplanung"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 4
  },
  {
    "postId": "post-017",
    "slug": "cojauny-beta-access-guide",
    "locale": "fr",
    "title": "Que se passe-t-il après l’inscription à la bêta Cojauny ?",
    "summary": "Découvrez comment fonctionnent la liste d’attente de Cojauny et l’accusé de réception, et comment préparer votre premier vol si vous accédez à la bêta.",
    "heroImage": "/assets/logo/mountain_black.png",
    "heroAlt": "Logo Cojauny avec une silhouette de montagnes",
    "heroWidth": 1024,
    "heroHeight": 1024,
    "body": [
      "Cojauny est conçu pour aider les passagers d’un même vol à organiser leur trajet depuis l’aéroport d’arrivée. Si vous voyagez seul et souhaitez partager une partie du trajet, vous pouvez réfléchir au lieu de rendez-vous, à l’heure de départ et au partage des frais avant de décider. La liste d’attente vous permet de signaler votre intérêt pour la bêta tout en préparant un trajet que vous pouvez faire de votre côté.",
      "## Inscription, accusé de réception, guide et accès",
      "1. **Inscription**. Utilisez le formulaire court de la page d’accueil avec votre adresse électronique ou ajoutez des informations de voyage dans le [formulaire complet](/fr#beta). Lisez les conditions et la politique de confidentialité avant d’envoyer la demande. L’abonnement aux actualités est un choix distinct.",
      "2. **Accusé de réception**. Lorsque le formulaire confirme une nouvelle inscription, votre demande est enregistrée sur la liste d’attente. Un e-mail d’accusé de réception est préparé séparément. Il peut arriver plus tard. Si la page a confirmé l’inscription et que vous n’avez pas reçu le message, vérifiez vos courriers indésirables. Si la page a affiché une erreur, vérifiez les champs ou contactez l’assistance.",
      "3. **Guide**. Vous pouvez lire cette page et consulter l’aperçu en attendant. Ils vous aident à préparer le trajet et à décider quelles informations partager. L’accusé de réception et la démo sont distincts des instructions d’accès.",
      "4. **Accès à la bêta**. Si vous recevez une invitation, suivez ses instructions et vérifiez la version et les fonctions qu’elle concerne. L’inscription et l’accusé de réception n’activent pas de compte dans l’application. L’inscription ne garantit ni invitation, ni date d’accès, ni disponibilité dans un aéroport précis.",
      "## Préparez votre premier vol si vous obtenez un accès",
      "Gardez le numéro de vol et la date de départ qui figurent sur votre billet. Si vous avez accès à l’application, utilisez ces données pour rechercher votre vol et vérifiez le résultat avant de l’ajouter. Vérifiez la date, l’aéroport de départ et la destination, surtout si plusieurs vols ont des numéros proches. Consultez la compagnie aérienne ou les écrans de l’aéroport pour suivre les changements du vol.",
      "**Aperçu illustratif issu de la démo Cojauny.** Il montre les champs de recherche avec des données d’exemple. Les itinéraires, heures et chiffres affichés dans l’image ne renseignent pas sur la disponibilité.",
      "![Illustration des champs de recherche pour le numéro et la date du vol](/images/mockups/fr/mockup-flight-search.svg)",
      "Un Jaunt est un projet de trajet partagé depuis l’aéroport d’arrivée avec des passagers de votre vol. Si un Jaunt proposé pour votre vol vous convient, vérifiez la destination, l’horaire, les places et les besoins liés aux bagages avant de rejoindre le groupe. Convenez d’un point de rendez-vous public et du partage du prix. Convenez séparément de la réservation ou du paiement avec le transporteur ou le groupe.",
      "## S’il n’y a pas encore de groupe",
      "Il se peut qu’aucun Jaunt ne soit proposé pour le vol ajouté ou que les trajets se terminent dans un autre secteur. Vérifiez d’abord le vol et sa date. Si aucun trajet ne vous convient, prévoyez de prendre les transports en commun ou de contacter un transporteur agréé. Consultez le [guide des options de transfert](/fr/blog/airport-transfer-options) pour choisir une solution de repli avant d’atterrir.",
      "Gardez cette solution jusqu’à ce que le groupe ait défini le trajet et vérifié les conditions. La démo illustre la préparation d’un trajet partagé. Si vous obtenez un accès, suivez les indications de l’application et vérifiez les fonctions incluses dans votre version.",
      "## Invitations et liens partagés",
      "Un lien de parrainage peut mener quelqu’un à la liste d’attente. Les personnes qui utilisent ce lien s’inscrivent de la même façon. Le partage d’un lien, des visites ou une inscription associée ne confirment ni priorité, ni invitation, ni date d’accès. Évitez de fixer un délai à quelqu’un à partir de ce lien.",
      "## Donnez votre avis et consultez vos options de confidentialité",
      "Utilisez le [formulaire de commentaires](/fr#feedback) si une étape de l’inscription ou du guide n’est pas claire. Décrivez l’étape et ce que vous vous attendiez à voir. Évitez d’inclure des documents de voyage, des codes ou des informations sur d’autres personnes. Pour une question sur votre inscription, vous trouverez les coordonnées sur la [page d’assistance](/fr/support).",
      "Vous n’avez besoin d’envoyer ni pièce d’identité ni carte d’embarquement pour vous inscrire. Un accusé de réception concerne l’inscription sur la liste et la vérification d’une adresse électronique vérifie l’accès à une boîte de réception. Ces deux éléments n’établissent pas l’identité d’une personne.",
      "La [politique de confidentialité](/fr/legal/privacy) détaille les données traitées et la procédure pour demander leur accès, leur rectification ou leur suppression. Si vous avez déjà un compte dans l’application, consultez les [instructions de suppression de compte](/fr/account-deletion). Si vous êtes seulement sur la liste d’attente, utilisez le contact indiqué dans la politique pour poser vos questions sur ces données. Vous pouvez modifier votre consentement aux cookies d’analyse dans les préférences en bas de page.",
      "## Inscrivez-vous sur la liste d’attente",
      "Si la bêta vous intéresse, [inscrivez-vous sur la liste d’attente](/fr#beta). Pour en savoir plus sur l’organisation d’un transfert et les changements de plan, consultez les [questions fréquentes](/fr#faq).",
      "## Autres guides pratiques",
      "[Taxi, train ou transfert partagé : comment choisir](/fr/blog/airport-transfer-options)",
      "[Comment partager le prix d’un taxi à l’aéroport](/fr/blog/split-airport-taxi-cost)"
    ],
    "tags": [
      "transfert aéroport",
      "préparation du voyage"
    ],
    "categories": [
      "préparation du voyage"
    ],
    "publishedAt": "2026-09-30T10:00:00.000Z",
    "updatedAt": "2026-12-10T00:00:00.000Z",
    "author": "Cojauny",
    "readingTimeMinutes": 4
  }
];
export const allBlogPosts: BlogPost[] = [...blogPosts, ...airportBlogPosts];
export function getPostsByLocale(locale: Locale): BlogPost[] { return allBlogPosts.filter(post => post.locale === locale); }
export function getPost(locale: Locale, slug: string): BlogPost | undefined { return allBlogPosts.find(post => post.locale === locale && post.slug === slug); }
