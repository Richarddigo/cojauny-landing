import type { Locale } from './config';
import { defaultLocale } from './config';

interface DocStep {
  title: string;
  description: string;
}

interface DocPageCopy {
  title: string;
  intro: string;
  steps: DocStep[];
}

export interface DocsCopy {
  sdkPlan: DocPageCopy;
}

const docsCopy: Record<Locale, DocsCopy> = {
  es: {
    sdkPlan: {
      title: 'Hoja de ruta del SDK',
      intro:
        'Esta hoja de ruta describe las integraciones previstas. El SDK público y la documentación para integrarlo siguen pendientes.',
      steps: [
        {
          title: 'Coordinación en v1',
          description: 'Cojauny ayuda a pasajeros del mismo vuelo a coordinar un Jaunt para el traslado al aeropuerto. Los participantes acuerdan y liquidan los gastos fuera de Cojauny.'
        },
        {
          title: 'Integraciones aplazadas a v2',
          description: 'Las reservas, los cobros de Jaunts y las propuestas Enterprise, API y marca blanca ligadas a operadores siguen aplazados a v2. Su disponibilidad y fecha están por definir.'
        },
        {
          title: 'Documentación de integración',
          description: 'Las especificaciones y condiciones de acceso se definirán antes de ofrecer una integración.'
        }
      ]
    }
  },
  en: {
    sdkPlan: {
      title: 'SDK roadmap',
      intro:
        'This roadmap describes planned integrations. A public SDK and its integration documentation are still pending.',
      steps: [
        {
          title: 'Coordination in v1',
          description: 'Cojauny helps passengers on the same flight coordinate a Jaunt for their airport transfer. Participants agree and settle costs outside Cojauny.'
        },
        {
          title: 'Integrations deferred to v2',
          description: 'Bookings, Jaunt payments and operator-linked Enterprise, API and white-label offerings are deferred to v2. Availability and timing are still to be decided.'
        },
        {
          title: 'Integration documentation',
          description: 'Specifications and access requirements will be defined before an integration is offered.'
        }
      ]
    }
  },
  de: {
    sdkPlan: {
      title: 'SDK-Roadmap',
      intro:
        'Diese Roadmap beschreibt geplante Integrationen. Ein öffentliches SDK und die zugehörige Integrationsdokumentation stehen noch aus.',
      steps: [
        {
          title: 'Abstimmung in v1',
          description: 'Cojauny hilft Reisenden desselben Flugs, einen Jaunt für ihren Flughafentransfer zu organisieren. Die Beteiligten vereinbaren und begleichen die Kosten außerhalb von Cojauny.'
        },
        {
          title: 'Auf v2 verschobene Integrationen',
          description: 'Buchungen, Zahlungen für Jaunts und an Beförderungsanbieter gebundene Enterprise-, API- und White-Label-Angebote sind auf v2 verschoben. Verfügbarkeit und Zeitpunkt stehen noch nicht fest.'
        },
        {
          title: 'Integrationsdokumentation',
          description: 'Spezifikationen und Zugangsvoraussetzungen werden vor dem Angebot einer Integration festgelegt.'
        }
      ]
    }
  },
  fr: {
    sdkPlan: {
      title: 'Feuille de route du SDK',
      intro:
        'Cette feuille de route décrit les intégrations prévues. Le SDK public et sa documentation d’intégration sont encore en attente.',
      steps: [
        {
          title: 'Coordination en v1',
          description: 'Cojauny aide les passagers d’un même vol à organiser leur transfert aéroport dans un Jaunt. Les participants conviennent des frais et les règlent en dehors de Cojauny.'
        },
        {
          title: 'Intégrations reportées à la v2',
          description: 'Les réservations, les paiements des Jaunts et les offres Enterprise, API et en marque blanche liées aux transporteurs sont reportés à la v2. Leur disponibilité et leur calendrier restent à définir.'
        },
        {
          title: 'Documentation d’intégration',
          description: 'Les spécifications et les conditions d’accès seront définies avant de proposer une intégration.'
        }
      ]
    }
  }
};

export const getDocsCopy = (locale: Locale): DocsCopy => docsCopy[locale] ?? docsCopy[defaultLocale];
