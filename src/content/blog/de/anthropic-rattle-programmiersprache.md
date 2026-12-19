---
title: 'Rattle von Anthropic: die neue Programmiersprache einfach erklärt'
description: 'Rattle ist eine neue Sprache von Anthropic, die Code beweist statt nur testet. Was sie kann, was nicht und an welchen Fehler sie mich erinnert.'
date: 2026-12-19
lang: de
translationOf: anthropic-rattle-programming-language
cover: rattle
---

Am 17. Dezember hat Anthropic eine neue Programmiersprache auf GitHub gestellt. Sie heißt [Rattle](https://github.com/anthropics/rattle), sieht aus wie Rust und kann sich weigern, dein Programm zu bauen, bis bewiesen ist, dass der Code tut, was du versprochen hast.

Ich baue Apps mit KI-Agenten und lese nicht jede Zeile, die sie schreiben. Eine Sprache genau für diese Lage hat mich also neugierig gemacht.

Eins vorweg: Ich habe Rattle nicht ausgeführt. Es läuft nur unter Linux auf x86-64, und den Compiler zu bauen dauert vier bis sechs Stunden auf einem Rechner mit 12 Kernen und 32 GB Speicher. Ich habe ein MacBook Air. Ich bin das Repository und die Dokumentation mit Claude durchgegangen, das ebenfalls von Anthropic kommt, und das habe ich mitgenommen.

## Was Rattle macht

Du schreibst auf, was eine Funktion tun muss. Bei Rattle heißt das Vertrag. Dann schreibt jemand den Code, und jemand schreibt einen Beweis, dass der Code den Vertrag einhält. Ein Prüfer geht den Beweis durch und nimmt ihn an oder lehnt ihn ab.

Dieser Jemand kann eine KI sein. Der Prüfer ist ein gewöhnliches Programm, deshalb ist es egal, wie überzeugt die KI klingt.

![So funktioniert Rattle: Du liest den Vertrag, die KI kann Code und Beweis schreiben, und ein Prüfer nimmt den Beweis an oder der Build bricht ab](../../../assets/blog/rattle/flow-de.png)

Warum es die Sprache gibt, steht in der README: Anthropic hält solche Prüfungen für entscheidend, sobald Sprachmodelle den meisten Code schreiben.

## Wie das aussieht

Ein kleines Beispiel aus der [Anleitung von Anthropic](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md). Die Funktion gibt die größere von zwei Zahlen zurück.

![Die Rattle-Funktion max mit Notizen: total heißt, sie stürzt nie ab und wird immer fertig, ensures ist das Versprechen, dass das Ergebnis die größere der beiden Zahlen ist, darunter steht der Code, der das einhalten muss](../../../assets/blog/rattle/contract-de.png)

Der Code im letzten Block könnte auch Rust sein. Neu ist die Zeile mit `ensures`. Sie läuft nicht mit, wenn das Programm läuft. Sie ist das Versprechen, und der Build bricht ab, wenn es niemand beweisen kann.

## Was ein Beweis anders macht als ein Test

Ein Test probiert ein paar Eingaben aus. Ein Beweis deckt alle ab.

![Vier Tests prüfen 4 Zahlenpaare, ein Beweis deckt alle 65.536 möglichen Paare ab](../../../assets/blog/rattle/tests-vs-proof-de.png)

Bei Zahlen von 0 bis 255 könnte ein normaler Rechner noch jedes Paar durchprobieren. Bei zwei 64-Bit-Zahlen geht das nicht mehr, und ein Beweis deckt trotzdem alle ab.

## Der Fehler, an den ich denken musste

Meine App [Postklar](/de/apps/postklar/) liest Briefe von deutschen Behörden und nennt dir die Frist. In einer frühen Version hat das KI-Modell selbst gerechnet und „ein Monat“ als 30 Tage behandelt.

Angenommen, die Frist beginnt am 10. Februar 2027. Einen Monat später ist der 10. März. Dreißig Tage später ist der 12. März.

![Kalenderwoche im März 2027: Ein Monat endet am Mittwoch, dem 10. März, 30 Tage enden am Freitag, dem 12. März, zwei Tage zu spät](../../../assets/blog/rattle/month-vs-30-days-de.png)

Wer dem zweiten Datum glaubt und den Widerspruch am 12. März abschickt, ist zwei Tage zu spät dran. Ich habe das gelöst, indem das Modell nicht mehr rechnen darf. Die Daten zählt jetzt gewöhnlicher Code, [mehr dazu hier](/de/blog/postklar-modell-versteht-code-rechnet/).

Was ein Sprachmodell antwortet, kann Rattle nicht prüfen. Den Code für das Datum schon. Ich habe das nicht in Rattle geschrieben, nimm es also als Gedankenspiel. Der Vertrag würde sagen:

> Die Frist endet am gleichen Tag des nächsten Monats. Gibt es diesen Tag nicht, am letzten Tag des Monats. Fällt das Ende auf ein Wochenende, gilt der Montag.

Code, der 30 Tage addiert, bricht dieses Versprechen. Es gibt also keinen Beweis dafür, und der Build bricht ab. Das gefällt mir sehr. Meine Tests finden so etwas nur, wenn einer davon zufällig den richtigen Monat benutzt.

## Der Haken: Bewiesen wird, was du aufschreibst

Jetzt ein bequemerer Vertrag für dieselbe Funktion:

> Die Frist liegt nach dem Startdatum.

Mit 30 Tagen geht das durch. Der Beweis stimmt, der Prüfer ist zufrieden, und der Nutzer verpasst die Frist trotzdem.

Bei `max` gibt es dieselbe Falle. Angenommen, im Vertrag steht nur, dass das Ergebnis nicht kleiner ist als eine der beiden Zahlen. Dann hält auch eine Funktion das Versprechen ein, die immer 255 zurückgibt.

Die Arbeit verschiebt sich also. Den Beweis kannst du überspringen, aber den Vertrag musst du sehr genau lesen. Wenn dieselbe KI Vertrag, Code und Beweis schreibt und niemand den Vertrag liest, hast du etwas bewiesen und weißt nicht, was.

Das hat schon jemand praktisch ausprobiert. Vanja Petreski hat [drei Claude-Modellen sieben Aufgaben gegeben](https://vanja.io/anthropic-rattle/) und den Beweisprüfer von Rattle entscheiden lassen. Alle 21 Durchläufe endeten mit einem angenommenen Beweis oder Gegenbeweis. Im Artikel steht auch ein Vertrag, dem eine Zeile fehlt. Er akzeptiert ein Packprogramm, das nichts packt.

## Was Anthropic damit gebaut hat

Im Repository steckt mehr als ein Spielzeug-Compiler. Alle Zahlen hier stammen von Anthropic selbst und gelten dort als vorläufig.

- **Eine zlib-Bibliothek**, die Dateien etwa 1,5-mal so schnell entpackt wie libdeflate, die schnellste nicht bewiesene Bibliothek in ihrem Test.
- **Ein Raytracer**, der bei Szenen mit Millionen Objekten etwa so schnell ist wie Embree von Intel und bei kleinen Szenen 1,2- bis 1,6-mal so lange braucht.
- **Ein kleiner Compiler** mit dem Beweis, dass seine Programme das richtige Ergebnis ausgeben.

Der Beweisprüfer AnTT kann auch reine Mathematik. Anthropic hat fast die ganze Mathlib übersetzt, die große Mathematik-Bibliothek für Lean, und damit mehr als 230.000 Sätze geprüft.

## Was Rattle nicht kann

Die README beginnt damit, dass dies eine Forschungsvorschau ist, die nicht gepflegt wird und keine Beiträge annimmt. Auch der Rest benennt die Grenzen offen:

- Es läuft nur unter Linux auf x86-64. Kein Mac, kein iPhone, kein Windows.
- Es gab kein Sicherheitsaudit, und Anthropic bittet darum, es nicht produktiv einzusetzen.
- Der Teil, der deinen Quellcode für den Beweis übersetzt, ist selbst nicht bewiesen. Laut Dokumentation übersetzt er manche Programme falsch, ohne es zu melden.
- Auch der Beweisprüfer hat bekannte Lücken, und kein Mensch hat seinen Kern Zeile für Zeile gelesen.
- Über Geschwindigkeit, Speicherverbrauch oder den Fall, dass der Speicher ausgeht, verspricht Rattle nichts.

Das [Bedrohungsmodell](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md) lohnt sich auch dann, wenn du die Sprache nie anfasst. Wenige Projekte listen ihre eigenen Schwachstellen so offen auf.

## Solltest du es benutzen?

Für eine App nicht. Für den App Store kann ich damit nichts bauen, und Anthropic rät ohnehin vom produktiven Einsatz ab. Es wird auch Rust nicht ablösen, obwohl manche Beiträge das schon behaupten.

Eine Gewohnheit nehme ich trotzdem mit. Bevor ich eine KI um Code bitte, bei dem ein Fehler jemanden Geld oder ein Recht kostet, schreibe ich in einfachen Worten auf, was am Ende stimmen muss. Und zwar alles, auch die langweiligen Fälle wie den 31. Januar und das Wochenende. Dann lasse ich mir den Code geben und dazu Tests gegen diese Liste.

Das ist kein Beweis. Aber meine 30 Tage wären damit aufgefallen.

