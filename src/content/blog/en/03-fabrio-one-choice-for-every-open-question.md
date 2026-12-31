---
title: "Fabrio: one choice for every open question"
description: Why Rialto isn't allowed to be opinionated, why Fabrio is, and why I pick Kotlin, Quarkus, PostgreSQL and Dart.
date: 2026-12-22
project: fabrio
audience: [developers, clients]
draft: true
---

In the [previous post](/blog/rialto-points-instead-of-repeating/) I wrote that the specification isn't allowed to be
opinionated. Cursor or offset? Both fine, the contract picks. Errors in this format or that one? Both described, the
contract picks.

Honestly, I found that pretty hard. Because I *have* opinions. Lots of them. About almost everything.

Luckily, there's Fabrio. Over there, opinions are allowed.

## A spec doesn't choose, a framework does
A specification that keeps every good option open is exactly what you want from a standard. But you can't generate
code with it. At some point someone has to say: we paginate with a cursor, we run on this database, we write the server
in this language.

That's Fabrio. Rialto says what a contract means. Fabrio makes one choice for every open question, and ships the
libraries and the generator to go with it. You give it a Rialto contract and you get back a Kotlin service on Quarkus and
PostgreSQL, with persistence, search, commands, REST resources and mappers. And on the other side, a Flutter client. You
write the business logic.

Those choices aren't random. They're mine, and I can explain every one of them. That's what the rest of this post is
about.

## The name first
I did say I went a bit overboard with Venetian names. Rialto is the bridge. The shared style of all these sites is
called Fondamenta, after the quays along the Venetian canals. And Fabrio comes from *fabbrica*, Italian for factory. The
place where things get made.

It also nods to *fabricate*: to make, to manufacture. That *fabricate* can also mean "to make things up" is something I
have conveniently chosen to ignore. Fabrio doesn't make anything up. Everything it makes is in the contract.

## Kotlin, because the compiler thinks along
Kotlin is what Java might have been if it were designed today. Less ceremony, less boilerplate, and expressive enough
that your code reads like what it does.

But the real reason is null safety. In the previous post I wrote about "no silent information loss": a missing field, a
field that's `null` and a field with a value are three different things. In Kotlin, nullability lives in the type system.
If the contract says a field may be empty, it becomes a `String?`. If the contract says it's always there, it becomes a
`String`. And the compiler won't let you quietly sneak around that.

That's exactly the kind of help I want. A rule in the contract becomes a rule in the type system, and a rule in the type
system becomes a compile error when you break it.

## Quarkus, because the work happens before startup
First things first: Spring is a fine framework. Plenty of my clients run on it, and not without reason. I'm not going to
say anything nasty about it.

But to me it feels heavy. A lot happens only when the application starts: scanning the classpath, building proxies,
reflection. Quarkus turns that around. As much as possible happens at build time. That makes it fast to start, light on
memory, and able to run as a native binary through GraalVM.

And of course it fits seamlessly with how I think about code generation. Rialto generates at build time. Quarkus does
its work at build time. What runs is just code, without runtime magic. My (slightly exaggerated) dislike of runtime
reflection has finally found a home.

## PostgreSQL, because PostgreSQL can do everything
PostgreSQL can do everything. That's half a joke. The other half is true.

Storing and querying JSON, arrays, solid transactions, a query planner that leaves you speechless. I have yet to run
into a problem where I needed something next to PostgreSQL. (That might also say something about which problems I pick.
I'm not saying anything.)

More important than the database is how Fabrio talks to it: in literal SQL. Every statement an entity runs is written
out at build time as plain SQL, in one file per entity:

```kotlin
/** The participants of the matches, and their owned loadouts. `$1` match ids. */
@Language("PostgreSQL")
const val DELETE_PARTICIPANTS: String =
    "DELETE FROM match_participant WHERE match_id = ANY($1::bigint[]) RETURNING loadout_id"
```

Open that file in your build directory and you see exactly what the database sees. Your IDE checks it against your
schema. A statement has the same text on every call, so PostgreSQL only has to prepare it once. And when a write fails,
you get a stack trace through ordinary code. Not through a layer of configuration objects someone else came up with.

Remember that Hibernate log after the fact from the first post? I don't need it anymore. The SQL is already there,
before the application even runs.

## Dart, because frontend gets to be fun too
On the other side of the contract sits Dart, with Flutter. I've done a lot of mobile development since 2021, and Dart is
simply a great language to write your frontend in. Strongly typed, null safe (yes, that again), fast, and pleasant to
work with.

With Flutter you build an app for iOS and Android from one codebase. Fabrio Dart generates the client, the runtime the
generated code uses, and widget kits for your screens. How those two sides work together without a single line of
shared code is what the next post is about.

## Opinionated, not locked in
Now you might be thinking: nice, all those opinions, but what if I don't agree with you?

That's the beauty of this setup. Fabrio is opinionated, but it sits on top of an open contract. Your domain lives in
Rialto, not in Fabrio. Prefer a different database, a different framework or a different language? Pick a different
generator. Or build one yourself. The contract stays the same.

For teams and clients, that means: you choose Fabrio because it makes you fast, not because you can never get away from
it again. I find that a lot nicer to sell, to be honest.

## Where it stands
Like Rialto, Fabrio is built in slices on the way to 1.0.0, one layer of the architecture at a time. The documentation
is at [fabrio.buijs.dev](https://fabrio.buijs.dev/), and the code is on GitHub:
[Fabrio JVM](https://github.com/buijs-dev/fabrio-jvm) and [Fabrio Dart](https://github.com/buijs-dev/fabrio-dart).

Disagree with one of my choices? Let me know. I may have opinions, but I've lost a few of them to a good argument
before.
