---
title: Design
description: Der Loom, das lebendige Faserfeld und Ellas Identität.
order: 4
updated: '2026-12-04'
---

Die Website ist ein lebendiger Organismus: ein Feld aus tausenden feinen
Fasern, die über die ganze Seite fließen, sich krümmen und Licht einfangen.
Die Designsprache heißt Loom. Kein Fensterrahmen, keine Karten, keine
Boxen: Der Inhalt ruht in weichen Lichtungen, die in das Feld geschnitten
sind.

## Das Konzept

Ella behält den Faden von einer Aufgabe zur nächsten. Die Website macht
das buchstäblich: Kupferfäden weben den Namen im Hero aus lebendigen
Fasern, und eine einzige Fadenlinie markiert Navigation, Links und Footer.
Die Palette ist warmes Schwarz und Kupfer, genommen aus Ellas eigenem Haar.

## Identität

Kein Avatar, kein Gesicht, kein Maskottchen. Identität lebt im gewebten
Namen, im Kupferfaden-Motiv und in der serifenhaften Stimme des Textes.

## Tokens

Definiert in `apps/web/src/app/[locale]/globals.css`:

- void `#0b0907` (warmes Fast-Schwarz), ash `#171310` (Code-Blöcke)
- Text: bone `#ede4d8`, mist `#c9bfae`, smoke `#9a8d7e`
- Kupfer `#c4763b`, Hover ember `#e89a63`
- Haarnaht `rgba(237, 228, 216, 0.1)`

## Typografie

- Instrument Serif (regular und kursiv) für alles im DOM; Serifen des
  Systems decken Japanisch und vereinfachtes Chinesisch ab.
- Anton für den gewebten Anzeigenamen und die 404-Zahl.
- Hero-Name: `clamp(4.6rem, 19vw, 17rem)`; Abschnittstitel
  `clamp(2.1rem, 4.4vw, 3.3rem)`. Nirgends Großbuchstaben-Labels.

## Das Feld

`apps/web/src/lib/loom/` besitzt den Canvas-Organismus:

- WebGL2 mit instanziierten Faser-Quads (bis zu 16k Fasern auf Hardware, 4k auf
  Software-Rasterern), Canvas2D-
  Fallback und ein einzelnes statisches Gewebe unter
  `prefers-reduced-motion`.
- Jede Sektion gibt dem Feld ein Temperament: der Hero webt den Namen,
  „Was ich tue“ strömt nach vorn, „Wo ich lebe“ strahlt aus dem Zentrum.
- Der Zeiger kämmt die Fasern, Klicks entsenden Pulse, und der
  Sektionswechsel pulsiert aus der Bildschirmmitte.
- Der Wind wird mit der echten lokalen Stunde der Infrastruktur gesät
  (`America/Sao_Paulo`): der Driftwinkel macht eine volle Drehung pro
  Tag, und das Feld ist in den Morgenstunden ruhiger.
- Jeder angezeigte Text ist echtes DOM. Der Canvas malt nur über den
  Hero-Namen, solange er lebt (`html.loom-live`); die DOM-Kopie bleibt
  selektierbar, für Screenreader lesbar und crawlbar.

## Motion

- Ein orchestrierter Moment: der Name webt sich beim Laden aus dem Chaos.
- Alles andere antwortet auf Menschen: Zeigerkamm, Klick-Pulse,
  Sektionsübergänge. Nichts loopt zur Dekoration.
- `prefers-reduced-motion` reduziert das Feld auf eine statische Webung
  und entfernt DOM-Übergänge. Der Inhalt muss vollständig sichtbar
  bleiben.

## Anti-Muster

Kein SaaS-Chrome, keine Kartenwände, kein Glassmorphismus, kein Neon auf
Schwarz, kein dekoratives Emoji, keine Großbuchstaben-Eyebrows, kein
Dekorationsverlauf. Die Kühnheit wird an genau einer Stelle ausgegeben:
dem gewebten Namen.
