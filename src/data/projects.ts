// Who the projects are (name, colours, site, tagline) comes from Fondamenta, so every site in the family agrees.
// What buijs.dev tells about them (the story, the status, the links) lives here.
import { family, type FamilyProject, type ProjectId } from '@buijs-dev/fondamenta';
import type { Localized } from '../i18n/ui';

export type { ProjectId };

interface Portfolio {
    logo?: string;
    body: Record<keyof Localized, string[]>;
    status: Localized;
    links: { label: Localized; url: string }[];
    /** Slices on the way to 1.0.0; `current` is the one in progress. */
    slices?: { current: number; state: Localized; names: Localized[] };
}

const specSlices: Localized[] = [
    { en: 'Foundation', nl: 'Fundament' },
    { en: 'Domain and mapping', nl: 'Domein en mapping' },
    { en: 'REST and errors', nl: 'REST en fouten' },
    { en: 'Persistence', nl: 'Persistentie' },
    { en: 'Query', nl: 'Query' },
    { en: 'Lifecycle', nl: 'Lifecycle' },
    { en: 'Auth', nl: 'Auth' },
    { en: 'Events', nl: 'Events' },
    { en: 'Presentation', nl: 'Presentatie' },
    { en: 'Versions and compatibility', nl: 'Versies en compatibiliteit' },
    { en: 'Ecosystem', nl: 'Ecosysteem' },
];

const portfolio: Record<ProjectId, Portfolio> = {
    stratastax: {
        body: {
            en: [
                'Stratastax is a board game night tracker: a living network of players, matches and games, so the stats you care about are always one tap away. Friends can claim the players you created for them and inherit all their history.',
                'It is open source and free, and it is the proof of the stack. The contract defines the system; the services and the Flutter app are generated around it with Fabrio.',
            ],
            nl: [
                'Stratastax houdt je board game-avonden bij: een levend netwerk van spelers, potjes en spellen, zodat de statistieken die je wilt zien altijd één tik verwijderd zijn. Vrienden kunnen de spelers claimen die jij voor ze aanmaakte en nemen hun hele geschiedenis mee.',
                'Het is open source en gratis, en het is het bewijs van de stack. Het contract definieert het systeem; de services en de Flutter-app worden er met Fabrio omheen gegenereerd.',
            ],
        },
        status: { en: 'In development · app coming soon', nl: 'In ontwikkeling · app binnenkort' },
        links: [
            { label: { en: 'Website', nl: 'Website' }, url: 'https://stratastax.dev/' },
            { label: { en: 'Documentation', nl: 'Documentatie' }, url: 'https://stratastax.dev/docs/' },
        ],
    },
    fabrio: {
        logo: '/fabrio.svg',
        body: {
            en: [
                'Fabrio is the opinionated framework on Rialto. Fabrio JVM reads a Rialto contract and generates the persistence, search, commands, REST resources and mappers for Kotlin services on Quarkus and PostgreSQL.',
                'Fabrio Dart is the other side: a client generator, the runtime the generated code uses and widget kits for Flutter. Both are generated from the same contract and work together without shared code.',
            ],
            nl: [
                'Fabrio is het eigenwijze framework op Rialto. Fabrio JVM leest een Rialto-contract en genereert de persistentie, zoekfuncties, commands, REST-resources en mappers voor Kotlin-services op Quarkus en PostgreSQL.',
                'Fabrio Dart is de andere kant: een clientgenerator, de runtime die de gegenereerde code gebruikt en widget-kits voor Flutter. Beide worden uit hetzelfde contract gegenereerd en werken samen zonder gedeelde code.',
            ],
        },
        status: { en: 'Built in slices towards 1.0.0', nl: 'In slices gebouwd richting 1.0.0' },
        links: [
            { label: { en: 'Documentation', nl: 'Documentatie' }, url: 'https://fabrio.buijs.dev/' },
            { label: { en: 'Fabrio JVM on GitHub', nl: 'Fabrio JVM op GitHub' }, url: 'https://github.com/buijs-dev/fabrio-jvm' },
            { label: { en: 'Fabrio Dart on GitHub', nl: 'Fabrio Dart op GitHub' }, url: 'https://github.com/buijs-dev/fabrio-dart' },
        ],
        slices: { current: 0, state: { en: 'Slice 0 · in review', nl: 'Slice 0 · in review' }, names: specSlices },
    },
    rialto: {
        logo: '/rialto.svg',
        body: {
            en: [
                'With Rialto you describe a service once, in a Rialto contract: its domain types, its operations, its events, how it is stored and how it is shown. Generators read that contract and produce the infrastructure code. Your business logic stays handwritten, and regenerating never touches it.',
                'Rialto does not replace the standards you already use, it connects them. The contract points into OpenAPI, AsyncAPI and SQL instead of repeating them, so generators in any language agree on identity, constraints, wire formats and columns.',
            ],
            nl: [
                'Met Rialto beschrijf je een service één keer, in een Rialto-contract: de domeintypes, de operaties, de events, hoe het wordt opgeslagen en hoe het wordt getoond. Generators lezen dat contract en maken de infrastructuurcode. Je businesslogica blijft handgeschreven en opnieuw genereren raakt die nooit.',
                'Rialto vervangt de standaarden die je al gebruikt niet, het verbindt ze. Het contract verwijst naar OpenAPI, AsyncAPI en SQL in plaats van ze te herhalen, zodat generators in elke taal het eens zijn over identiteit, constraints, wire formats en kolommen.',
            ],
        },
        status: { en: 'Specification 1.0.0 in development', nl: 'Specificatie 1.0.0 in ontwikkeling' },
        links: [
            { label: { en: 'Specification', nl: 'Specificatie' }, url: 'https://rialto.buijs.dev/' },
            { label: { en: 'GitHub', nl: 'GitHub' }, url: 'https://github.com/buijs-dev/rialto-spec' },
        ],
        slices: { current: 0, state: { en: 'Slice 0 · foundation', nl: 'Slice 0 · fundament' }, names: specSlices },
    },
};

export interface Project extends FamilyProject, Portfolio {}

/** Top layer first, the order of the stack and the Work section. */
export const projects: Project[] = family.map((p) => ({ ...p, ...portfolio[p.id] })).sort((a, b) => b.layer - a.layer);

export const projectById = (id: string): Project | undefined => projects.find((p) => p.id === id);
