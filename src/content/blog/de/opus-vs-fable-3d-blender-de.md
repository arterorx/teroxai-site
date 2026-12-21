---
title: 'Opus 5.5 gegen Fable 5.2 in 3D: ein Horror-Monster in Blender'
description: 'Claude Opus 5.5 und Fable 5.2 haben dasselbe 3D-Monster in Blender modelliert. Eines machte Röhren und ein Ei, das andere ein spielfertiges Modell.'
date: 2026-11-27
updated: 2026-12-21
lang: de
translationOf: opus-vs-fable-3d-blender
cover: monster
---

*Nachtrag, 21. Dezember 2026: Ich habe denselben Test mit dem neuen Opus 5.6 wiederholt, mit genau dem Prompt, den Fable bekam. [Hier ist das Ergebnis](/de/blog/opus-5-6-vs-fable-3d-blender-de/).*

Ich mache ein Horrorspiel, und es brauchte ein Monster. Keinen Platzhalter, sondern ein echtes 3D-Modell mit Skelett und Animationen. Ich modelliere selbst nicht in Blender, also habe ich die Aufgabe einer KI gegeben: zuerst Claude Opus 5.5, dann Claude Fable 5.2.

Dasselbe Konzept, dasselbe Blender, ganz andere Ergebnisse. Hier steht, was jedes Modell gemacht hat, wie Fable 5.2 sein 3D-Modell gebaut hat und was ich beim nächsten Mal anders machen würde.

## Das Konzept

Das Konzeptbild habe ich mit GPT-Image erzeugt: ein ausgemergeltes, menschenähnliches Wesen, das wie eine Spinne kriecht. Sechs lange Gliedmaßen mit Krallen, lange schwarze Haare, ein riesiges Maul voller Reißzähne, leuchtende Augen, Blut an Händen und Füßen.

![KI-Konzeptbild eines Horror-Monsters: ein ausgemergeltes Wesen auf sechs langen Gliedmaßen, schwarze Haare über dem Gesicht, ein Maul voller Reißzähne und leuchtende Augen](../../../assets/blog/monster/concept-art.jpg)

Beide Modelle bekamen dieses Bild und Zugriff auf Blender. Das Spiel selbst bleibt vorerst geheim.

## Opus 5.5: ein grober Entwurf

Opus 5.5 bekam einen Satz: Mach dieses Monster in Blender. Zurück kam etwas, das wie eine erste Skizze aussah.

![Das erste 3D-Modell von Opus 5.5 in Blender: glatte Röhren als Gliedmaßen, ein eiförmiger Kopf und schwarze Zylinder als Haare](../../../assets/blog/monster/opus-body.jpg)

Die Gliedmaßen waren glatte Röhren ohne Anatomie. Der Kopf war ein Ei. Die Haare waren eine Reihe schwarzer Zylinder vor dem Gesicht. Die Farbe war auf die Eckpunkte gemalt statt als echte Textur.

![Nahaufnahme des Opus-5.5-Monsters: zwei weiße Kugeln als Augen und ein Ring aus weißen Zähnen](../../../assets/blog/monster/opus-face.jpg)

Fairerweise: Ich habe einen einzigen Satz geschrieben und wusste nicht, wie ich mehr verlangen soll. Mit einem besseren Prompt wäre das Modell vermutlich besser geworden. Aber so benutzen die meisten Leute diese Werkzeuge, also ist es ein fairer Test dessen, was man standardmäßig bekommt.

## Fable 5.2: ein Prompt, keine Korrekturen

Dann gab ich Fable 5.2 dasselbe Konzeptbild mit einem Prompt: Diese zwei Versuche sind schlecht geworden, mach es so detailliert wie möglich. Das ist ein Hinweis, dazu gleich mehr. Danach habe ich nichts mehr getan. Keine Korrektur, kein zweiter Prompt. Etwa 45 Minuten später stand ein fertiges 3D-Modell mit Texturen, Skelett und sechs Animationen.

![Das fertige 3D-Monster von Fable 5.2 in Blender: Rippen, Sehnen, Blut an den Unterarmen und lange schwarze Haare, gescheitelt über einem Gesicht mit Reißzähnen](../../../assets/blog/monster/fable-final.jpg)

Nebeneinander ist der Unterschied kaum zu übersehen. Rippen und Sehnen unter der Haut, Gelenke, die sich dort beugen, wo Gelenke sind, Blut, das von den Unterarmen bis zu den Krallen läuft.

![Nahaufnahme des Fable-5.2-Monsters: ein weit offener Kiefer voller langer Reißzähne, nasse Lippen und leuchtende Augen hinter den Haarsträhnen](../../../assets/blog/monster/fable-face.jpg)

Und das Gesicht sieht endlich aus wie im Konzept: ein Kiefer, der sich weit öffnet, lange Reißzähne, Augen, die hinter den Haaren leuchten.

## Wie Fable das 3D-Modell gebaut hat

Das fand ich am spannendsten. Fable 5.2 hat das alte Modell nicht repariert. Es hat bei null angefangen, mit einer anderen Idee.

Statt Röhren und Kugeln zusammenzukleben, hat es den Körper als einige hundert einfache Formen beschrieben, Kapseln und Ellipsoide, die ineinander verschmelzen. Jede Rippe, jeder Wirbel, jeder Knöchel und jede Falte auf der Stirn ist eine eigene Form. Blender hat daraus in etwa einer Sekunde eine Skulptur mit 676.000 Polygonen gemacht, also konnte das Modell eine Form ändern und das Ergebnis sofort ansehen.

Und es hat hingesehen. Es hat Vorschaubilder gerendert, sie geprüft und korrigiert, was es sah.

![Erster Schritt der 3D-Skulptur: Pose und Proportionen stehen, die Gliedmaßen sind noch einfach und das Gesicht wirkt comichaft](../../../assets/blog/monster/step-1-blockout.jpg)

Der erste Durchgang hatte Pose und Proportionen, aber die Gliedmaßen waren noch schlicht und das Gesicht sah aus wie ein Comic.

![Zweiter Schritt der Skulptur: Muskeln und Sehnen an den Gliedmaßen, eine böse Stirn und tiefe Augenhöhlen](../../../assets/blog/monster/step-2-anatomy.jpg)

Der zweite Durchgang brachte Muskeln und Sehnen und ein neues Gesicht: böse Brauen, Augenhöhlen, Nasenschlitze, Falten.

![Fables erster Versuch mit den Haaren: ein schwarzer Vorhang, der das ganze Gesicht verdeckt](../../../assets/blog/monster/step-3-hair-mistake.jpg)

Dann kam ein Fehler. Die ersten Haare waren ein schwarzer Vorhang über dem ganzen Gesicht. Fable hat das selbst im Render gesehen und behoben: ein Scheitel in der Mitte und eine Lücke vor dem Gesicht, in die keine Strähnen fallen.

![Die fertige Skulptur ohne Texturen: Haare zur Seite gescheitelt, das Gesicht ist sichtbar](../../../assets/blog/monster/step-4-sculpt.jpg)

Es war nicht der einzige. Die Hauttextur sah zuerst aus wie Reptilienschuppen, also wurde das Rissmuster abgeschwächt. Das Blut wirkte wie Handschuhe mit einer scharfen Kante mitten am Unterarm, also bekam der Rand Rauschen und eine dunklere Farbe. In der Schrei-Animation senkte sich der Kopf, statt nach hinten zu fliegen, weil eine Achse das falsche Vorzeichen hatte. Jeder Fehler wurde gleich gefunden: Bild rendern, ansehen, korrigieren.

Das ist für mich der eigentliche Unterschied. Fable hat nicht nur Code für Blender geschrieben. Es hat sein eigenes 3D-Modell angesehen und beurteilt wie ein Mensch.

## Fertig fürs Spiel

Eine Skulptur mit 676.000 Polygonen ist für ein Spiel viel zu schwer. Die letzten Schritte haben daraus ein Spielmodell gemacht.

![Die Spielversion des 3D-Modells in einer Testpose, Prüfung des Skeletts vor den Texturen](../../../assets/blog/monster/step-5-rig.jpg)

Das Netz wurde für den Körper auf etwa 22.000 Dreiecke reduziert, wobei der Kopf mehr Details behielt, als eine gleichmäßige Reduzierung übrig gelassen hätte. Haut, Blut und Nässe wurden aus der Skulptur in normale Texturbilder gebacken: Farbe, Normal-Map und Rauheit. Dann kamen ein Skelett mit 40 Knochen und sechs Animationen: Stehen, Gehen, Rennen, Angriff, Schrei und Tod.

![Das Monster schreit mit zurückgeworfenem Kopf und weit offenem Maul, ein Bild aus der Schrei-Animation](../../../assets/blog/monster/anim-scream.jpg)

![Das Monster schlägt mit einem Krallenarm nach vorn, ein Bild aus der Angriffs-Animation](../../../assets/blog/monster/anim-attack.jpg)

Am liebsten mag ich das Gehen. Alle sechs Gliedmaßen nutzen inverse Kinematik und bewegen sich in Dreiergruppen, so wie Insekten laufen.

![Das Monster geht auf sechs Gliedmaßen, die sich in Dreiergruppen bewegen wie bei einem Insekt, ein Bild aus der Geh-Animation](../../../assets/blog/monster/anim-walk.jpg)

![Das Monster bricht zusammen, ein Bild aus der Todes-Animation](../../../assets/blog/monster/anim-death.jpg)

Ich habe es in mein Spiel eingebaut, und alles funktioniert: Die Haare schwingen, das Maul öffnet und schließt sich, Arme und Beine bewegen sich so, wie sie sollen. Die Texturen sehen in Bewegung so gut aus wie in den Renderbildern.

## Die Zahlen

| Was | Wert |
|---|---|
| Skulptur | 676.000 Polygone |
| Spielmodell | 34.638 Dreiecke insgesamt |
| Kopf, Rumpf, Gliedmaßen | 7.766, 3.616 und 10.448 Dreiecke |
| Haare, Zähne und Krallen | 9.520 und 3.120 Dreiecke |
| Skelett | 40 Knochen |
| Texturen | 2048 px, drei Maps pro Körperteil |
| Reißzähne, Krallen, Haarsträhnen | 30, 28 und 170 |
| Animationen | 6 Clips mit 30 Bildern pro Sekunde |
| Zeit | etwa 45 Minuten, ein Prompt |

Der ganze Ablauf sind etwa 2.000 Zeilen Python in zehn Dateien. Lässt man ihn noch einmal laufen, entsteht dasselbe Modell.

## Was nicht perfekt ist

- Jede Hand beugt ihre Finger mit einem Knochen, nicht Finger für Finger.
- Die Haare sind steife Strähnen aus Geometrie mit ein paar Knochen zum Schwingen, keine echte Haarphysik.
- Aus der Nähe wirken die Hände etwas kantig. Sechs Hände und Füße teilen sich etwa 10.000 Dreiecke.

Bei einem Monster, das sich schnell in einem dunklen Spiel bewegt, sieht man davon nichts. In einer Nahaufnahme in einer Zwischensequenz schon.

## Ist Fable 5.2 in 3D besser als Opus 5.5?

Bei dieser Aufgabe mit großem Abstand. Aber es ist ein Beispiel, kein Benchmark, und es war kein ganz faires Rennen. Opus bekam einen Satz. Fable bekam dasselbe Bild plus den Hinweis, dass die ersten Versuche schlecht waren, und die Bitte um maximale Details. Es hatte auch die alten Versuche vor Augen, hat sie aber verworfen und sein eigenes Modell gebaut.

Die ehrliche Lehre ist also nicht „Opus kann kein 3D“. Sondern das:

1. Zeig dem Modell mit einem Konzeptbild, was du willst.
2. Sag klar, wie detailliert es sein soll. „So detailliert wie möglich“ hat viel verändert.
3. Wenn ein erster Versuch gescheitert ist, zeig ihn und sag, was falsch ist.
4. Lass das Modell seine eigene Arbeit rendern und ansehen. Die besten Korrekturen kamen genau daher.

Für mich ist das Ergebnis einfach: ein 3D-Monster für mein Spiel, aus einem Prompt, in unter einer Stunde, ohne dass ich Blender kann. Vor einem Jahr wäre das eine Woche Arbeit für einen 3D-Künstler gewesen.

Noch ein Hinweis. Fable hat diese Animationen von Hand gemacht, im Code. Wer stattdessen die Bewegung eines echten Menschen braucht: Dafür habe ich eine Mac-App gebaut. [MocapDial](/de/apps/mocapdial/) macht aus einem ganz normalen Video eine 3D-Skelettanimation, die du als BVH oder FBX in Blender öffnest.

## Fragen, die gestellt werden

### Kann eine KI ein 3D-Modell für ein Spiel machen?

Ja. Mit Zugriff auf Blender hat Claude Fable 5.2 aus einem Konzeptbild und einem Prompt in etwa 45 Minuten ein texturiertes 3D-Monster mit Skelett und Animationen gebaut. Ein Mensch musste trotzdem entscheiden, was entsteht, und das Ergebnis im Spiel prüfen.

### Funktioniert Claude mit Blender?

Ja. Claude kann Blender über Python-Skripte steuern: Netze bauen, modellieren, Texturen backen, ein Skelett einrichten, animieren und exportieren. Hier hat es auch Vorschaubilder der eigenen Arbeit gerendert und korrigiert, was es sah.

### Was ist besser für 3D-Modelle, Opus 5.5 oder Fable 5.2?

Bei diesem Monster war Fable 5.2 weit besser: echte Anatomie, gebackene Texturen, ein Skelett und sechs Animationen, gegen Röhren und einen eiförmigen Kopf von Opus 5.5. Die Prompts waren nicht gleich, also ist es ein starkes Beispiel, kein Benchmark.

### Wie lange braucht eine KI für eine spielfertige 3D-Figur?

Hier etwa 45 Minuten, vom Prompt bis zum fertigen Paket mit Modell, Texturen und Animationen.

### Muss ich Blender können, um mit KI 3D-Modelle zu machen?

Für ein Ergebnis wie dieses nicht. Ich modelliere nicht in Blender. Ich habe ein Konzeptbild und einen klaren Prompt gegeben und das Ergebnis in meinem Spiel geprüft.
