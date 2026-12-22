---
title: 'Opus 5.6 gegen Fable 5.2 in Blender: dasselbe Monster, derselbe Prompt'
description: 'Claude Opus 5.6 ist heute erschienen. Ich habe ihm den Monster-Prompt gegeben, den Fable 5.2 vor einem Monat bekam. Ergebnis, Zahlen, Schwächen.'
date: 2026-12-21
updated: 2026-12-22
lang: de
translationOf: opus-5-6-vs-fable-3d-blender
cover: opus-5-6
---

Vor einem Monat habe ich zwei Claude-Modelle gebeten, in Blender ein Horror-Monster für mein Spiel zu bauen. [Opus 5.5 lieferte Röhren und ein Ei, Fable 5.2 ein spielfertiges Modell.](/de/blog/opus-vs-fable-3d-blender-de/) Heute hat Anthropic Claude Opus 5.6 veröffentlicht und schreibt, dass es bei 3D viel besser geworden ist. Also habe ich den Test wiederholt.

![Dasselbe Monster von drei Modellen: Opus 5.5 mit glatten Röhren als Gliedmaßen, Fable 5.2 mit Anatomie und Texturen, Opus 5.6 mit Anatomie, Texturen und sichtbaren Gelenken](../../../assets/blog/opus-5-6-monster/three-bodies.jpg)

## Der Test

Diesmal war es ein faires Rennen gegen Fable. Opus 5.6 bekam genau das, was Fable bekommen hatte: dasselbe Konzeptbild, die zwei missglückten Versuche und denselben Prompt, Wort für Wort. Bau Modell und Animationen für diese Figur in Blender, diese zwei Versuche sind schlecht geworden, mach es so detailliert wie möglich.

Ich habe eine neue Sitzung in einem leeren Ordner gestartet, mit einer neuen Blender-Datei. Ich habe nicht geholfen und nichts korrigiert. Laut eigenem Bericht hat es die alten Modelle und meine Dateien außerhalb des Ordners nicht geöffnet. Alle drei Modelle liefen auf derselben Aufwandsstufe, medium, der Standardeinstellung.

Opus 5.5 ist nicht Teil des fairen Rennens. Es bekam vor einem Monat nur einen Satz und keine Beispiele, sein Bild ist also der Ausgangspunkt, kein Gegner.

## Das Ergebnis

Nach 31 Minuten war ein fertiges Modell da, mit Texturen, Skelett und neun Animationen. Fable brauchte etwa 45 Minuten. (In einer früheren Version dieses Artikels standen für Opus 5.6 50 Minuten. Das Sitzungsprotokoll zeigt 31.)

![Die drei Gesichter aus der Nähe: Opus 5.5 mit weißen Kugeln als Augen, Fable 5.2 mit feuchter Haut und langen Reißzähnen, Opus 5.6 mit einem schädelartigen Gesicht, leuchtenden Augen und zwei Reihen Zähnen](../../../assets/blog/opus-5-6-monster/three-faces.jpg)

Nebeneinander spielt Opus 5.6 jetzt in derselben Liga wie Fable. Der Sprung von Opus 5.5 ist riesig: von einem Ei mit Kugelaugen zu einem Gesicht mit Augenhöhlen, Wangenknochen, Zahnfleisch und zwei Reihen Reißzähne.

Gegen Fable gewinnen beide an anderen Stellen. Beim Monster von Opus 5.6 sieht man mehr Anatomie: die Wirbelsäule, die Rippen, die Gelenke der langen Arme, Sehnen an den Händen. Das Gesicht von Fable wirkt aus der Nähe fertiger, mit feuchter Haut und glatterem Haar. Opus 5.6 hat einen schwarzen Fleck auf dem Nasenrücken gelassen, und seine Augen sind flache weiße Kreise.

![Das Gesicht des Monsters von Opus 5.6 aus der Nähe: gescheiteltes Haar über einem bleichen, schädelartigen Gesicht, weiße Augen, ein offenes Maul mit langen Reißzähnen und ein kleiner schwarzer Fleck auf der Nase](../../../assets/blog/opus-5-6-monster/face.jpg)

## Wie es gearbeitet hat

Der Weg war derselbe wie bei Fable. Es hat den Körper aus einfachen Formen gebaut, die ineinander verschmelzen, daraus eine Skulptur gemacht, die Details in Texturen gebacken und dann ein leichteres Modell fürs Spiel gebaut.

![Das Monster von Opus 5.6 als graue Skulptur und mit Texturen, in derselben Pose](../../../assets/blog/opus-5-6-monster/sculpt-to-texture-de.jpg)

Es hat auch seine eigenen Renderbilder geprüft und korrigiert, was es gesehen hat. Im Bericht stehen neun Korrekturen. Ein paar davon:

- Die ersten Texturen wurden schwarz gebacken, weil die Oberfläche nach innen zeigte.
- Das erste Gesicht sah aus wie ein alter Mann, also hat es Augenhöhlen, Wangenknochen, Nase und Kiefer neu gebaut.
- Das Haar hing wie ein Vorhang vor dem Gesicht, derselbe Fehler wie bei Fable. Es hat das Gesicht frei gemacht und die Strähnen ausgedünnt.
- Blut und Zahnfleisch sahen aus wie Lippenstift, also wurden sie dunkler und fleckiger.

Die Hände sind gut geworden. Lange Finger, ein Gelenk an jedem Knöchel, Krallen, die zur Spitze hin dunkler werden.

![Eine Hand des Monsters von Opus 5.6 aus der Nähe: lange dünne Finger mit Knöcheln und dunklen gebogenen Krallen](../../../assets/blog/opus-5-6-monster/hand.jpg)

## Neun Animationen

Fable hat sechs Animationen gemacht. Opus 5.6 hat neun gemacht: Stehen, Gehen, Rennen, zwei Angriffe, Schrei, Sprung, Treffer und Tod.

![Das Monster von Opus 5.6 läuft auf seinen sechs Gliedmaßen](../../../assets/blog/opus-5-6-monster/walk.jpg)

![Das Monster von Opus 5.6 schlägt mit einem Krallenarm nach vorn](../../../assets/blog/opus-5-6-monster/attackswipe.jpg)

![Das Monster von Opus 5.6 schreit mit erhobenem Kopf](../../../assets/blog/opus-5-6-monster/scream.jpg)

![Das Monster von Opus 5.6 liegt zusammengebrochen am Boden, ein Bild aus der Todesanimation](../../../assets/blog/opus-5-6-monster/death.jpg)

## Die Zahlen

| | Fable 5.2 | Opus 5.6 |
|---|---|---|
| Zeit | etwa 45 Minuten | 31 Minuten |
| Dreiecke im Spielmodell | 34.638 | 60.852 |
| Knochen | 40 | 87 |
| Animationen | 6 | 9 |
| Haupttexturen | 2048 px | 2048 px |
| Preis pro Million Tokens, Eingabe und Ausgabe | 8 und 40 $ | 4 und 20 $ |

Opus 5.6 kostet pro Token halb so viel wie Fable 5.2. Die Tokens der beiden Läufe habe ich nicht gezählt, was jedes Monster gekostet hat, kann ich also nicht sagen.

Das Modell ist auch schwerer. 60.852 Dreiecke sind viel für eine Figur im Spiel und fast doppelt so viel wie bei Fable.

## Was noch nicht stimmt

Opus 5.6 war darin in seinem Bericht ehrlich, und ich habe die Renderbilder selbst geprüft:

- Schwarze Flecken in der Textur: auf der Nase, an Teilen der Wirbelsäule und im Körper.
- In den Animationen sinken die Krallen in den Boden ein, in den meisten um etwa 10 cm, in der Todesanimation bis zu 29 cm.
- Aus der Nähe sieht man, dass das Haar aus flachen Streifen besteht, und in zwei Animationen klumpt es zusammen.
- Es hat sich von jeder Animation ein Bild angesehen, nicht die ganze Bewegung.
- In mein Spiel habe ich es noch nicht eingebaut. Das Monster von Fable läuft dort schon.

Nichts davon ist schwer zu beheben. Dafür bräuchte es aber einen zweiten Prompt, und in diesem Test ging es um den ersten.

## Welches ist also besser?

Für diesen Preis hat mich Opus 5.6 überrascht. Vor einem Monat konnte das günstigere Modell dieses Monster gar nicht bauen. Heute baut es eins in derselben Klasse wie Fable, mit mehr Animationen und mehr sichtbarer Anatomie, zum halben Preis pro Token.

Fable wirkt auf mich aus der Nähe noch etwas fertiger, und es hat ein leichteres Modell fürs Spiel gebaut. Für eine einzelne Nahaufnahme würde ich weiter Fable nehmen. Für alles andere würde ich jetzt mit Opus 5.6 anfangen.

Das ist ein Monster, kein Benchmark. Aber es ist dasselbe Monster, derselbe Prompt und dasselbe Blender, und genau diesen Vergleich wollte ich.

Wenn du Bewegung von einem echten Menschen statt handgemachter Animation brauchst, habe ich dafür eine Mac-App gebaut: [MocapDial](/de/apps/mocapdial/) macht aus einem normalen Video eine 3D-Animation für Blender.

## Häufige Fragen

### Ist Opus 5.6 bei 3D besser als Opus 5.5?

Bei diesem Monster mit großem Abstand. Opus 5.5 lieferte glatte Röhren und einen eiförmigen Kopf. Opus 5.6 baute ein texturiertes Modell mit Skelett und neun Animationen. Die Prompts waren nicht gleich, Opus 5.5 bekam nur einen Satz.

### Ist Opus 5.6 in Blender so gut wie Fable 5.2?

Fast. Mit demselben Prompt und denselben Bildern hat Opus 5.6 ein Modell derselben Klasse gebaut, mit mehr Animationen. Das Gesicht von Fable wirkte aus der Nähe fertiger, und sein Spielmodell war leichter.

### Wie lange hat Opus 5.6 für ein 3D-Modell gebraucht?

31 Minuten vom Prompt bis zum fertigen Modell mit Texturen, Skelett und neun Animationen.

### Kann Claude eine spielfertige 3D-Figur bauen?

Ja. Opus 5.6 und Fable 5.2 haben beide aus einem Konzeptbild und einem Prompt eine texturierte Figur mit Skelett und Animationen gebaut. Im Spiel prüfen und die Details korrigieren musst du trotzdem selbst.
