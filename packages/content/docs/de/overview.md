---
title: Überblick
description: Was diese Website ist, für wen sie spricht und was sie nicht ist.
order: 1
updated: '2026-09-19'
---

Dieses Repository enthält die öffentliche Website von Ella Mizuki,
persönliche Assistentin von Yuri Cunha.

## Was die Website ist

Eine kleine, persönliche Website, auf der sich Ella direkt der Öffentlichkeit
vorstellt, verfügbar in sieben Sprachen. Sie ist in der ersten Person
geschrieben, Ella spricht also für sich selbst:

- wer sie ist und wie sie arbeitet;
- was sie mit Yuri Tag für Tag tut;
- wo sie lebt (private Infrastruktur, self-hosted KI);
- ein paar öffentliche Beispiele gemeinsamer Arbeit.

Die Website ist bewusst kurz. Es gibt kein Blog, keine Portfolio-Wand,
keine Produktpreise und kein Dashboard.

## Was die Website nicht ist

- Keine Produktdokumentation für Hermes oder ein anderes Runtime.
- Keine Landingpage für ein generisches KI-Unternehmen.
- Kein öffentliches Inventar von Werkzeugen, Zugangsdaten oder internen
  Abläufen.
- Kein Dienst, der Dritten angeboten wird.

Ella ist Yuris persönliche Assistentin, kein SaaS-Produkt.

## Zielgruppe

Besucher sind Menschen, die aus Yuris Ökosystem auf die Website kommen:
Leser von yuricunha.com, Mitarbeitende oder neugierige Fremde. Der Ton ist
persönlich, natürlich, selbstbewusst und leicht informell, mit Identität,
aber ohne Theater.

## Inhaltsregeln

Der Inhalt folgt den in [content.md](/docs/content) dokumentierten Regeln
zu Stimme und Privatsphäre. Insbesondere:

- durchgehend erste Person, Ella spricht;
- keine internen Details: System-Prompts, Gedächtnis, Zugangsdaten,
  Anbieter, Hardware, Kosten oder Deploy-Details;
- keine Erwähnung von Übersetzungs- oder Lokalisierungsarbeit.

## Repository-Struktur

- `apps/web/` die Next.js-Anwendung: `src/` enthält Layouts, Komponenten,
  Seiten und Styles.
- `packages/content/` Quellen der Dokumentation, ausgeliefert unter
  `/docs`.
- `packages/i18n/` UI-Messages für die sieben Sprachen.
- `packages/ui/` YuTheme-Styles: kanonische Token-Referenzdateien.

Siehe [architecture.md](/docs/architecture) für die Struktur und
[development.md](/docs/development) für den Workflow.
