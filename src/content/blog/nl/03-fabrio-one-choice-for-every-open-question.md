---
title: "Fabrio: één keuze voor elke open vraag"
description: Waarom Rialto niet eigenwijs mag zijn, Fabrio juist wel, en waarom ik voor Kotlin, Quarkus, PostgreSQL en Dart kies.
date: 2026-12-22
project: fabrio
audience: [developers, clients]
draft: true
---

In de [vorige post](/nl/blog/rialto-points-instead-of-repeating/) schreef ik dat de specificatie niet eigenwijs mag
zijn. Cursor of offset? Allebei goed, het contract kiest. Fouten in dit formaat of dat? Allebei beschreven, het contract
kiest.

Eerlijk gezegd vond ik dat best zwaar. Ik héb namelijk meningen. Veel. Over bijna alles.

Gelukkig is er Fabrio. Daar mag het wel.

## Een spec kiest niet, een framework wel
Een specificatie die alle goede opties openlaat is precies wat je wilt van een standaard. Maar je kunt er geen code mee
genereren. Op een gegeven moment moet iemand zeggen: we pagineren met een cursor, we draaien op deze database, we
schrijven de server in deze taal.

Dat is Fabrio. Rialto zegt wat een contract betekent. Fabrio maakt één keuze voor elke open vraag, en levert de
libraries en de generator erbij. Je geeft het een Rialto-contract en je krijgt een Kotlin-service op Quarkus en
PostgreSQL terug, met persistentie, zoekfuncties, commands, REST-resources en mappers. En aan de andere kant een
Flutter-client. Jij schrijft de businesslogica.

Die keuzes zijn niet willekeurig. Ze zijn de mijne, en ik kan ze allemaal uitleggen. Daar gaat de rest van deze post
over.

## Eerst de naam
Ik zei al dat ik daarna een beetje doorsloeg in Venetiaanse namen. Rialto is de brug. De gedeelde huisstijl van al deze
sites heet Fondamenta, naar de kades langs de Venetiaanse kanalen. En Fabrio komt van *fabbrica*, Italiaans voor
fabriek. De plek waar dingen gemaakt worden.

Het knikt ook naar het Engelse *fabricate*: maken, vervaardigen. Dat *fabriceren* ook "verzinnen" kan betekenen, heb ik
voor het gemak maar genegeerd. Fabrio verzint niets. Alles wat het maakt staat in het contract.

## Kotlin, omdat de compiler meedenkt
Kotlin is wat Java had kunnen zijn als het vandaag was ontworpen. Minder ceremonie, minder boilerplate, en expressief
genoeg dat je code leest als wat het doet.

Maar de echte reden is null-safety. In de vorige post schreef ik over "geen stil informatieverlies": een veld dat
ontbreekt, een veld dat `null` is en een veld met een waarde zijn drie verschillende dingen. In Kotlin zit nullability
in het typesysteem. Zegt het contract dat een veld leeg mag zijn, dan wordt het een `String?`. Zegt het contract dat
het er altijd is, dan wordt het een `String`. En de compiler laat je daar niet stiekem omheen.

Dat is precies het soort hulp dat ik wil. Een regel in het contract wordt een regel in het typesysteem, en een regel in
het typesysteem wordt een compile error als je hem breekt.

## Quarkus, omdat het werk vóór de start gebeurt
Eerst even dit: Spring is een prima framework. Veel van mijn opdrachtgevers draaien erop, en dat doen ze niet zonder
reden. Ik ga er niets lelijks over zeggen.

Maar voor mij voelt het zwaar. Veel gebeurt pas als de applicatie opstart: classpath scannen, proxy's bouwen,
reflection. Quarkus draait dat om. Zoveel mogelijk gebeurt al tijdens de build. Dat maakt het snel bij het opstarten,
zuinig met geheugen, en het kan als native binary draaien via GraalVM.

En het past natuurlijk naadloos bij hoe ik over code generatie denk. Rialto genereert tijdens de build. Quarkus doet
zijn werk tijdens de build. Wat er draait is gewoon code, zonder runtime-magie. Mijn (licht overdreven) hekel aan
runtime reflection heeft hier eindelijk een thuis gevonden.

## PostgreSQL, omdat PostgreSQL alles kan
PostgreSQL kan alles. Dat is half een grap. De andere helft is waar.

JSON opslaan en doorzoeken, arrays, goede transacties, een query planner waar je stil van wordt. Ik ben nog geen
probleem tegengekomen waarvoor ik naast PostgreSQL iets anders nodig had. (Dat ligt misschien ook aan welke problemen
ik uitkies. Ik zeg niks.)

Belangrijker dan de database is hoe Fabrio ermee praat: met letterlijke SQL. Elke statement die een entiteit draait,
wordt tijdens de build uitgeschreven als gewone SQL in één bestand per entiteit:

```kotlin
/** The participants of the matches, and their owned loadouts. `$1` match ids. */
@Language("PostgreSQL")
const val DELETE_PARTICIPANTS: String =
    "DELETE FROM match_participant WHERE match_id = ANY($1::bigint[]) RETURNING loadout_id"
```

Open dat bestand in je build directory en je ziet precies wat de database ziet. Je IDE controleert het tegen je schema.
Een statement heeft bij elke aanroep dezelfde tekst, dus PostgreSQL hoeft hem maar één keer voor te bereiden. En gaat er
iets mis bij het schrijven, dan krijg je een stack trace door gewone code. Niet door een laag configuratieobjecten die
iemand anders bedacht heeft.

Weet je nog, die Hibernate-log achteraf uit de eerste post? Die heb ik niet meer nodig. De SQL staat er al, voordat de
applicatie überhaupt draait.

## Dart, omdat frontend ook leuk mag zijn
Aan de andere kant van het contract staat Dart, met Flutter. Ik doe sinds 2021 veel mobile development, en Dart is
gewoon een geweldige taal om je frontend in te schrijven. Sterk getypeerd, null-safe (ja, dat weer), snel, en
prettig om mee te werken.

Met Flutter bouw je uit één codebase een app voor iOS en Android. Fabrio Dart genereert de client, de runtime die de
gegenereerde code gebruikt en widget-kits voor je schermen. Hoe die twee kanten samenwerken zonder één regel gedeelde
code, daar gaat de volgende post over.

## Eigenwijs, maar niet opgesloten
Nu denk je misschien: leuk al die meningen, maar wat als ik het niet met je eens ben?

Dat is het mooie van deze opzet. Fabrio is eigenwijs, maar het zit bovenop een open contract. Je domein staat in Rialto,
niet in Fabrio. Wil je liever een andere database, een ander framework of een andere taal, dan pak je een andere
generator. Of je bouwt er zelf een. Het contract blijft hetzelfde.

Voor teams en opdrachtgevers betekent dat: je kiest Fabrio omdat je er snel mee bent, niet omdat je er nooit meer vanaf
komt. Dat vind ik zelf een stuk prettiger om te verkopen.

## Waar het nu staat
Fabrio wordt net als Rialto in slices gebouwd richting 1.0.0, één laag van de architectuur tegelijk. De documentatie
staat op [fabrio.buijs.dev](https://fabrio.buijs.dev/), en de code op GitHub:
[Fabrio JVM](https://github.com/buijs-dev/fabrio-jvm) en [Fabrio Dart](https://github.com/buijs-dev/fabrio-dart).

Ben je het oneens met een van mijn keuzes? Laat het weten. Ik heb dan wel meningen, maar ik ben ze ook best eens kwijt
geraakt aan een goed argument.
