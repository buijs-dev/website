---
title: "Rialto: point, don't repeat"
description: The principles behind Rialto, and why matching names mean absolutely nothing.
date: 2026-12-15
project: rialto
audience: [developers, contributors]
draft: true
---

Writing a specification is suspiciously similar to writing the rules of a board game. Every rule you leave vague gets
fought over at the table later. I've seen plenty of game nights derail over what "adjacent" actually means. Diagonally
too? Across the water? Has anyone actually read the rules?

In software, that table is your production environment. And the players are a backend and an app that are both
absolutely sure they're right.

In the [previous post](/blog/rialto-an-openapi-for-your-domain/) I wrote about why I'm building Rialto. This one is
about the rules themselves: the principles that decide what a Rialto contract looks like. It's for anyone who wants to
understand why the spec is the way it is, and especially for anyone thinking about building a generator for it.

## Point, don't repeat
You've seen the first principle already: Rialto doesn't repeat what OpenAPI, AsyncAPI and SQL already say. The contract
points into them.

That sounds like a detail, but it's the heart of it. The moment you copy an API schema into a second document, you have
two truths. On day one they're identical. By day thirty they're not. Someone adds a field to the OpenAPI and forgets
the copy, and from then on nobody knows which one is right.

So OpenAPI stays in charge of what goes over the wire, and your SQL migrations stay in charge of your database. With
all their existing tooling. Rialto only adds what those documents can't say: how their parts relate to each other and
to your domain.

You don't even write down your database schema a second time. The contract simply reads your migrations. No second,
hand-kept schema file slowly drifting out of step.

## Matching names mean nothing
My favourite rule. I did promise.

Say you have an OpenAPI schema `Shipment`, a table `shipment` and a domain class `Shipment`. It's very tempting to assume
they're all the same thing. Most frameworks do. The names look alike, so it'll be fine.

Until it isn't. Because your identifier is called `public_id` in the database, since `id` is taken by an internal key.
And that note is called `delivery_note`, because someone four years ago thought that was clearer. One generator turns
camelCase into snake_case, the other doesn't. And nobody ever wrote it down, because it worked, right?

In Rialto you say it explicitly. This schema belongs to this domain type. This field lives in that column. Yes, that's a
few extra lines of YAML. And yes, this is the same person who complained about repetitive typing in the previous post.
But I'd rather type three lines of YAML than spend three hours debugging why a field quietly stays empty.

The beauty of it: two generators that have never met, in two different languages, don't need to know a single one of
each other's conventions. Everything they need to work together is in the contract.

## No silent information loss
My second favourite rule. (I have a few.)

A field that wasn't sent, a field that's `null` and a field with a value are three different things. In a partial
update, "not sent" means: leave it alone. And `null` means: clear it. Most languages lump the two together. And then you
accidentally wipe someone's phone number because the app simply didn't send the field.

Numbers have the same problem. An amount of money or a long ID that a JSON parser reads as a double breaks quietly.
Rounding hides the error instead of reporting it. So Rialto has exact numbers, and the contract settles how they go over
the wire.

And then there's time, my personal nightmare. "09:00 in Amsterdam", "09:00+01:00" and "08:00Z" look like the same
moment. Until daylight saving time kicks in, or the meeting moves to Lisbon. Then they're three different facts. So
Rialto has different types for them, and never converts one into another behind your back.

No truncation, no wrap-around, no invented defaults. If information gets lost, it's because someone decided it should.
Not because a parser felt like it.

## Opinionated is fine, just not here
There isn't always one right way. Pagination with a cursor or with an offset? Both fine, and good frameworks choose
differently. Errors as RFC 9457 problems or in your own format? It depends.

Rialto doesn't choose for you. Where several good conventions exist, the spec describes each of them fully, and the
contract picks one. That keeps the spec open and every contract unambiguous.

Or in one sentence: frameworks may be opinionated; the specification is not. I'm certainly opinionated myself, but I
save that for [Fabrio](/work/fabrio/). More on that in the next post.

## Fail early
What can be checked during generation fails during generation. What can only be checked at runtime at least fails
visibly.

A reference to a column that doesn't exist? You hear about it before a single line of code is generated, with a
standard error code like `RIALTO-K004` and the file and line where it goes wrong. Those codes aren't decoration.
Because they're standard, tools in different languages say the same thing about the same contract. Two tools in two
languages then agree not only *that* something is wrong, but also on *what*.

## Generated at build time, no lock-in
Generated code doesn't need the generator anymore once it runs. No runtime library you're forced to drag along, only
the dependencies you chose yourself. A generator is free to lean on a library, but the spec never does.

That's more than principled fussing. It means you can pick a different generator tomorrow without describing your
domain all over again. The contract stays. Only what comes out of it changes.

## Build one
And now the honest part: a spec is only worth something once there's more than one implementation of it. Rialto is
open. There's a JSON Schema so your editor checks along while you type, there are standard error codes, and the rules
come with their rationale. So you never have to guess why something is the way it is.

Missing a generator for TypeScript? For Go? For your favourite framework I've never heard of? Build it. Or start
smaller: read the [specification](https://rialto.buijs.dev/) and open an issue on
[GitHub](https://github.com/buijs-dev/rialto-spec) when something isn't clear to you. A vague rule fixed now saves a
game night fought over later.
