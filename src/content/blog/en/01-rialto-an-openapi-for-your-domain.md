---
title: "Rialto: an OpenAPI for your domain"
description: Why I'd rather get a compile error than a mapper that quietly lies, and what a contract has to do with it.
date: 2026-12-08
project: rialto
audience: [developers]
draft: true
---

Writing code is fun. Writing the same code over and over is not. That code I'd rather generate. Not because I'm lazy,
but because every mapper I write by hand is a place where my backend and my app can quietly start to disagree.

I'd much rather get a compile error. That's a bug that never makes it to production. Lovely. Exactly the point.

I also hate runtime reflection. Okay, "hate" might be a bit strong. Put differently: I want to see what's going on.
Typed SQL in my build directory, not a Hibernate log after the fact.

That's why I'm building Rialto, in a nutshell. The rest of this post is the long version.

## Contract-first, all the way
I'm a fan of contract-first. Agree first, build second. OpenAPI is the best-known example: you describe your HTTP API
in one document, and everyone talks about the same thing. The backend, the app, the tester, and that one partner who
builds an integration three months from now.

But OpenAPI stops at the edge of your API. It knows exactly what goes over the wire. It doesn't know that the
`Shipment` schema is really your domain entity. That it lives in the `shipment` table. That the `note` field sits in
the `delivery_note` column. Or that an event goes out the moment a shipment is approved.

That knowledge exists, of course. It's just everywhere and nowhere. In annotations. In mappers. In your framework's
conventions. And mostly in people's heads.

That's where things go wrong. Not with a bang, but quietly. The API says a field is optional, the database has a
`NOT NULL` on it, and the mapper in between dutifully fills in an empty string. Nobody notices, until somebody does.

## When it clicked
I ran into this myself while working on [Stratastax](/work/stratastax/), my app for board game nights. I had my own
Gradle plugin that generated code from annotations in my domain. Next to it, openapi-generator for the API and jOOQ for
the SQL. Three generators, three world views. And me as the glue in between.

Somewhere between the umpteenth mapper and the umpteenth migration, I thought: what I actually want is an OpenAPI for
my domain. One document that describes not just the API but the whole service. And that ties the existing standards
together instead of redoing them.

That became Rialto.

## What Rialto is
With Rialto you describe a service once, in a Rialto contract: its domain types, its operations, its events, how it is
stored and how it is shown. Generators read that contract and produce the infrastructure code.

The key word in that sentence might be *once*. Rialto doesn't repeat what OpenAPI, AsyncAPI and SQL already say. The
contract points into them, and only adds what they don't say:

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

Your OpenAPI stays your OpenAPI. Your migrations stay your migrations. Rialto makes the connection: this schema *is*
this domain type, and it lives in this table, in these columns.

So Rialto isn't yet another standard next to the others. It's the glue between the standards you already use.

## The domain in the middle
My second pet subject: domain-driven design. The domain is the starting point. Not the tables, not the endpoints. A
`Shipment` is a `Shipment` because the business sees a shipment in it, not because there happens to be a table with
that name.

In a Rialto contract you describe that domain explicitly: which types exist, what their identity is, which fields are
always there and which aren't, which constraints apply. That's not an implementation detail of your framework. That's
an agreement.

A nice side effect: your domain becomes portable. The description of your domain isn't tied to PostgreSQL or Quarkus.
Moving to another database touches your storage layer, not your domain model. And a generator that *is* opinionated
about the platform, like [Fabrio](/work/fabrio/), can then get the most out of it. The spec leaves the choice open; the
generator makes it.

## Generated and handwritten, cleanly apart
Rialto doesn't generate an application for you. It generates the boring parts: routing, serialization, validation,
persistence, transactions. Your business logic stays handwritten, behind clear seams. And regenerating never touches
that code.

This is where the compile error comes back in. Change the contract, and the generated code changes with it. Your code
no longer fits? Then your build fails. Not your production environment at three in the morning, but your build, on
your own laptop, with an error that tells you exactly where.

That only works if your generators produce properly typed code, of course. That's why generation in Rialto happens at
build time, not at runtime. What comes out is just code. You can open it, read it, debug it and put a breakpoint in it.
No magic, no proxies, no "it works, but don't ask me how".

Mistakes in the contract itself get caught even earlier. A validator checks the contract together with the documents
it points into. Point to a column that doesn't exist, or a schema with a typo, and you hear about it before a single
line of code is generated.

## Why "Rialto"
For centuries, the Ponte di Rialto in Venice was the only bridge across the Grand Canal. And it was the city's market:
the place where goods changed hands from one bank to the other. Which is exactly what this contract does between your
API, your database and your domain.

Yes, I went a bit overboard with Venetian names after that. More on that later.

## Open by design
Rialto is an open specification. Generators can be written in any language, and that's exactly the idea: a backend from one generator and an app from another, working together without
any further agreement.

Sound good? Read the [specification](https://rialto.buijs.dev/), have a look around on
[GitHub](https://github.com/buijs-dev/rialto-spec), and above all, let me know where you get stuck. In the next post I'll
dig into the principles behind it, and why "matching names never imply meaning" might be my favourite rule.
