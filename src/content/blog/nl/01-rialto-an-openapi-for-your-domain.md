---
title: "Rialto: een OpenAPI voor je domein"
description: Waarom ik liever een compile error krijg dan een mapper die stilletjes liegt, en wat een contract daarmee te maken heeft.
date: 2026-12-08
project: rialto
audience: [developers]
draft: true
---

Code schrijven is leuk. Repetitieve code schrijven is niet leuk. Die genereer ik liever. Niet uit luiheid, maar omdat
elke mapper die ik met de hand schrijf een plek is waar mijn backend en mijn app het stilletjes oneens worden.

Geef mij dan liever een compile error. Dat is een bug die nooit in productie komt. Mooi, precies de bedoeling.

Ik heb ook een hekel aan runtime reflection. Oké, misschien wat overdreven. Anders gezegd: ik wil zien wat er gebeurt.
Getypeerde SQL in mijn build directory, niet een Hibernate-log achteraf.

Dat is in een notendop waarom ik Rialto bouw. De rest van dit stuk is de langere versie.

## Contract-first, maar dan helemaal
Ik ben fan van contract-first. Eerst afspreken, dan bouwen. OpenAPI is daar het bekendste voorbeeld van: je beschrijft
je HTTP API in één document, en iedereen praat over hetzelfde. De backend, de app, de tester, en die ene partner die
over drie maanden een koppeling bouwt.

Maar OpenAPI stopt bij de rand van je API. Het weet precies wat er over de lijn gaat. Het weet niet dat dat
`Shipment`-schema eigenlijk je domeinentiteit is. Dat die in de tabel `shipment` staat. Dat het veld `note` in de kolom
`delivery_note` zit. Of dat er een event de deur uit gaat zodra een zending is goedgekeurd.

Die kennis bestaat natuurlijk wel. Alleen staat ze overal en nergens. In annotaties. In mappers. In de conventies van je
framework. En vooral in hoofden.

En daar gaat het mis. Niet met een knal, maar stilletjes. De API zegt dat een veld optioneel is, de database heeft er
een `NOT NULL` op, en de mapper daartussen vult braaf een lege string in. Niemand merkt het, tot iemand het merkt.

## Het moment dat het kwartje viel
Ik liep hier zelf tegenaan terwijl ik aan [Stratastax](/nl/work/stratastax/) werkte, mijn app voor bordspelavonden. Ik had
een eigen Gradle-plugin die code genereerde op basis van annotaties in mijn domein. Daarnaast openapi-generator voor de
API, en jOOQ voor de SQL. Drie generators, drie wereldbeelden. En ik was de lijm daartussen.

Ergens tussen de zoveelste mapper en de zoveelste migratie dacht ik: wat ik eigenlijk wil, is een OpenAPI voor mijn
domein. Eén document dat niet alleen de API beschrijft, maar de hele service. En dat de bestaande standaarden aan elkaar
knoopt in plaats van ze over te doen.

Dat werd Rialto.

## Wat Rialto is
Met Rialto beschrijf je een service één keer, in een Rialto-contract: de domeintypes, de operaties, de events, hoe het
wordt opgeslagen en hoe het wordt getoond. Generators lezen dat contract en maken de infrastructuurcode.

Het belangrijkste woord in die zin is misschien wel *één keer*. Rialto herhaalt niet wat OpenAPI, AsyncAPI en SQL al
zeggen. Het contract verwijst ernaar, en voegt alleen toe wat zij niet zeggen:

```yaml
sources:
  api: {kind: openapi, path: openapi.json, version: 2.0.0, status: current}
  db:  {kind: sql, path: "db/migration/*.sql", dialect: postgresql}

mappings:
  - source: api#/components/schemas/Shipment
    target: Shipment
    direction: both
    properties:
      id: {source: id}
      note: {source: note}

storage:
  Shipment:
    table: db#shipment
    columns: {id: public_id, note: delivery_note}
```

Je OpenAPI blijft je OpenAPI. Je migraties blijven je migraties. Rialto legt de verbinding: dit schema ís dit
domeintype, en het woont in deze tabel, in deze kolommen.

Rialto is dus niet nóg een standaard naast de andere. Het is de lijm tussen de standaarden die je al gebruikt.

## Het domein in het midden
Mijn tweede stokpaardje: domain-driven design. Het domein is het startpunt. Niet de tabellen, niet de endpoints. Een
`Shipment` is een `Shipment` omdat het bedrijf er een zending in ziet, niet omdat er toevallig een tabel met die naam
bestaat.

In een Rialto-contract beschrijf je dat domein expliciet: welke types er zijn, wat hun identiteit is, welke velden er
altijd zijn en welke niet, welke constraints gelden. Dat is geen implementatiedetail van je framework, dat is een
afspraak.

Een mooi bijeffect: je domein wordt draagbaar. De beschrijving van je domein hangt niet aan PostgreSQL of aan Quarkus.
Wil je naar een andere database, dan raakt dat je opslaglaag, niet je domeinmodel. En een generator die wél eigenwijs
is over het platform, zoals [Fabrio](/nl/work/fabrio/), kan daar dan het maximale uit halen. De spec laat de keuze open,
de generator maakt haar.

## Gegenereerd en handgeschreven, netjes gescheiden
Rialto genereert geen applicatie voor je. Het genereert de saaie delen: routing, serialisatie, validatie, persistentie,
transacties. Jouw businesslogica blijft handgeschreven, achter duidelijke naden. En opnieuw genereren raakt die code
nooit.

Hier komt die compile error weer om de hoek kijken. Pas je het contract aan, dan verandert de gegenereerde code mee. Past
jouw code daar niet meer op? Dan faalt je build. Niet je productieomgeving om drie uur 's nachts, maar je build, op je
eigen laptop, met een foutmelding die precies zegt waar het zit.

Dat werkt natuurlijk alleen als je generators ook echt getypeerde code maken. Daarom is generatie in Rialto iets van
build time, niet van runtime. Wat eruit komt is gewoon code. Je kunt het openen, lezen, debuggen en er een breakpoint in
zetten. Geen magie, geen proxy's, geen "het werkt, maar vraag me niet hoe".

Fouten in het contract zelf vang je nog eerder. Een validator controleert het contract samen met de documenten waar het
naar verwijst. Verwijs je naar een kolom die niet bestaat, of naar een schema met een tikfout, dan hoor je dat voordat er
één regel code gegenereerd is.

## Waarom "Rialto"
De Ponte di Rialto in Venetië was eeuwenlang de enige brug over het Canal Grande. En het was de markt van de stad: de
plek waar goederen van de ene oever naar de andere gingen. Precies wat dit contract doet tussen je API, je database en
je domein.

Ja, daarna ben ik een beetje doorgeslagen in Venetiaanse namen. Daarover later meer.

## Open, met opzet
Rialto is een open specificatie. Generators kunnen in elke taal geschreven worden, en het idee is juist dat ze dat doen: een backend uit de ene generator en een app uit de andere, die
zonder verdere afspraken met elkaar werken.

Lijkt je dat wat? Lees de [specificatie](https://rialto.buijs.dev/), kijk rond op
[GitHub](https://github.com/buijs-dev/rialto-spec), en laat vooral weten waar je tegenaan loopt. In de volgende post
duik ik in de principes erachter, en waarom "matching names never imply meaning" misschien wel mijn favoriete regel is.
