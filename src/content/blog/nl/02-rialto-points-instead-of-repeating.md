---
title: "Rialto: verwijzen in plaats van herhalen"
description: De principes achter Rialto, en waarom gelijke namen helemaal niets betekenen.
date: 2026-12-15
project: rialto
audience: [developers, contributors]
draft: true
---

Een specificatie schrijven lijkt verdacht veel op het schrijven van spelregels. Elke regel die je vaag laat, wordt later
aan tafel uitgevochten. Ik heb genoeg spelavonden zien ontsporen op de vraag wat "aangrenzend" nou precies betekent.
Diagonaal ook? Over het water heen? Wie heeft de regels eigenlijk gelezen?

Bij software is die tafel je productieomgeving. En de spelers zijn een backend en een app die allebei zeker weten dat
ze gelijk hebben.

In de [vorige post](/nl/blog/rialto-an-openapi-for-your-domain/) schreef ik waarom ik Rialto bouw. Deze gaat over de
spelregels zelf: de principes die bepalen hoe een Rialto-contract eruitziet. Dit stuk is voor iedereen die wil snappen
waarom de spec is zoals ze is, en zeker voor wie overweegt er een generator voor te bouwen.

## Verwijzen, niet herhalen
Het eerste principe zag je al langskomen: Rialto herhaalt niet wat OpenAPI, AsyncAPI en SQL al zeggen. Het contract
verwijst ernaar.

Dat klinkt als een detail, maar het is de kern. Zodra je een API-schema kopieert naar een tweede document, heb je twee
waarheden. Die zijn op dag één identiek. Op dag dertig niet meer. Iemand voegt een veld toe aan de OpenAPI en vergeet de
kopie, en vanaf dat moment weet niemand meer welke van de twee klopt.

Dus blijft OpenAPI de baas over wat er over de lijn gaat, en blijven je SQL-migraties de baas over je database. Met al
hun bestaande tooling erbij. Rialto voegt alleen toe wat die documenten niet kunnen zeggen: hoe hun onderdelen bij
elkaar en bij je domein horen.

Zelfs je databaseschema schrijf je niet nog een keer op. Het contract leest gewoon je migraties. Geen tweede
schemabestand dat je met de hand bijhoudt en dat langzaam uit de pas loopt.

## Gelijke namen betekenen niets
Mijn favoriete regel. Ik beloofde het al.

Stel: je hebt een OpenAPI-schema `Shipment`, een tabel `shipment` en een domeinklasse `Shipment`. Het is heel
verleidelijk om aan te nemen dat dat allemaal hetzelfde ding is. De meeste frameworks doen dat ook. Naam lijkt op naam,
dus het zal wel kloppen.

Tot het niet klopt. Want je identifier heet in de database `public_id`, omdat `id` al bezet is door een interne
sleutel. En die notitie heet `delivery_note`, omdat iemand vier jaar geleden vond dat dat duidelijker was. De ene
generator zet camelCase om naar snake_case, de andere niet. En niemand heeft het ooit opgeschreven, want het werkte
toch?

In Rialto zeg je het expliciet. Dit schema hoort bij dit domeintype. Dit veld zit in die kolom. Ja, dat zijn een paar
regels YAML extra. En ja, dit is dezelfde persoon die in de vorige post klaagde over repetitief typen. Maar ik typ liever
drie regels YAML dan dat ik drie uur debug waarom een veld stilletjes leeg blijft.

Het mooie is: twee generators die elkaar nooit hebben gezien, in twee verschillende talen, hoeven geen enkele conventie
van elkaar te kennen. Alles wat ze nodig hebben om samen te werken staat in het contract.

## Geen stil informatieverlies
Mijn tweede favoriete regel. (Ik heb er een paar.)

Een veld dat niet is meegestuurd, een veld dat `null` is en een veld met een waarde zijn drie verschillende dingen. Bij
een gedeeltelijke update betekent "niet meegestuurd": laat staan. En `null` betekent: maak leeg. De meeste talen gooien
die twee op één hoop. Dan wis je per ongeluk iemands telefoonnummer omdat de app het veld gewoon niet meestuurde.

Getallen hebben hetzelfde probleem. Een bedrag of een lange ID die door een JSON-parser als double wordt gelezen, gaat
stilletjes stuk. Afronden verbergt de fout in plaats van hem te melden. Dus kent Rialto exacte getallen, en spreekt het
contract af hoe die over de lijn gaan.

En dan tijd, mijn persoonlijke nachtmerrie. "09:00 in Amsterdam", "09:00+01:00" en "08:00Z" lijken hetzelfde moment. Tot
de zomertijd ingaat, of de vergadering naar Lissabon verhuist. Dan zijn het drie verschillende feiten. Rialto heeft er
dus ook verschillende types voor, en zet ze nooit ongevraagd in elkaar om.

Geen afkappen, geen overflow, geen verzonnen standaardwaarden. Als informatie verloren gaat, dan omdat iemand dat zo heeft
besloten. Niet omdat een parser het zo uitkwam.

## Eigenwijs mag, maar niet hier
Er is niet altijd één goede manier. Paginering met een cursor of met een offset? Allebei prima, en goede frameworks
kiezen verschillend. Fouten als RFC 9457-problems of in je eigen formaat? Hangt ervan af.

Rialto kiest daar niet voor je. Waar meerdere goede conventies bestaan, beschrijft de spec ze allemaal volledig, en
kiest het contract er één. Zo blijft de spec open en is elk contract toch eenduidig.

Of in één zin: frameworks mogen eigenwijs zijn, de specificatie niet. Ik ben zelf zeker eigenwijs, maar dat bewaar ik
voor [Fabrio](/nl/work/fabrio/). Daarover in de volgende post meer.

## Vroeg falen
Wat je tijdens het genereren kunt controleren, faalt tijdens het genereren. Wat pas bij runtime kan, faalt dan in elk
geval zichtbaar.

Een verwijzing naar een kolom die niet bestaat? Dat hoor je voordat er één regel code is gegenereerd, met een
standaard foutcode zoals `RIALTO-K004` en het bestand en de regel waar het misgaat. Die codes zijn niet voor de sier.
Doordat ze standaard zijn, zeggen tools in verschillende talen hetzelfde over hetzelfde contract. Twee tools in twee
talen zijn het dan niet alleen eens óf er iets mis is, maar ook over wát er mis is.

## Gegenereerd tijdens de build, geen lock-in
Gegenereerde code heeft de generator niet meer nodig zodra hij draait. Geen runtime-library die je verplicht moet
meeslepen, alleen de afhankelijkheden die je zelf hebt gekozen. Een generator mag best op een library leunen, maar de
spec doet dat nooit.

Dat is meer dan principieel gedoe. Het betekent dat je morgen een andere generator kunt kiezen zonder je domein opnieuw
te beschrijven. Het contract blijft. Alleen wat eruit komt verandert.

## Bouw er eentje
En dan het eerlijke verhaal: een spec is pas wat waard als er meer dan één implementatie van bestaat. Rialto is open.
Er is een JSON Schema zodat je editor meekijkt terwijl je typt, er zijn standaard foutcodes, en de regels staan
beschreven met hun rationale erbij. Je hoeft dus niet te raden waarom iets zo is.

Mis je een generator voor TypeScript? Voor Go? Voor jouw favoriete framework waar ik nog nooit van heb gehoord? Bouw
hem. Of begin kleiner: lees de [specificatie](https://rialto.buijs.dev/) en open een issue op
[GitHub](https://github.com/buijs-dev/rialto-spec) als iets je niet duidelijk is. Een vage regel nu scheelt een
uitgevochten spelavond later.
