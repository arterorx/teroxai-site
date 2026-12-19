---
title: 'Motion Capture für Blender: meine Mac-App in fünf Tagen'
description: 'Mein Spiel brauchte Animationen, also baute ich MocapDial: Die Mac-App macht aus einem Video BVH oder FBX für Blender. Modelle, Lizenzen, Zahlen.'
date: 2026-12-13
updated: 2026-12-19
lang: de
translationOf: video-to-animation-blender-mac
cover: mocapdial
---

Ich baue ein Spiel, und seine Figuren sollen sich wie Menschen bewegen. Gehen, drehen, ducken, kämpfen. In meinem [letzten 3D-Artikel](/de/blog/opus-vs-fable-3d-blender-de/) hat ein KI-Modell ein Monster animiert, indem es Code geschrieben hat, Knochen für Knochen. Für ein Monster, das kriecht, passt das. Bei einem Menschen, der geht, wirkt Handanimation schnell steif.

Also wollte ich Motion Capture aus einem normalen Video, auf meinem Mac. Ein Werkzeug, das mir gefiel, habe ich nicht gefunden, also habe ich eins gebaut: [MocapDial](/de/apps/mocapdial/), [kostenlos zum Ausprobieren im Mac App Store](https://apps.apple.com/app/id6842046862). Hier steht, wie es entstanden ist, was schwer war und was es kann und was nicht. Die App selbst ist derzeit nur auf Englisch.

<div class="cta"><img class="cta__icon" src="/cta/mocapdial.png" alt="" width="64" height="64"><div class="cta__text"><strong>MocapDial: AI Motion Capture</strong><span>Tracking und Vorschau gratis. Voller Export einmalig 24,99 $, ohne Abo. Apple Silicon, ab macOS 14.</span></div><a class="cta__badge" href="https://apps.apple.com/app/id6842046862" rel="noopener" target="_blank"><img src="/cta/mac-app-store-de.svg" alt="Im Mac App Store laden" width="172" height="44"></a></div>

![Links ein Video einer Tänzerin in einem weiten Ausfallschritt, rechts eine 3D-Figur in Blender in derselben Pose, bewegt von der Bewegung aus MocapDial](../../../assets/blog/mocapdial/video-to-character.jpg)

*Video der Tänzerin: Antoni Shkraba auf Pexels.*

## Was ich vorher gefunden habe

Klassisches Motion Capture heißt: ein Anzug mit Sensoren oder Markern, Kameras rund um den Raum und ein Studiobudget. Nichts für einen Entwickler, der allein arbeitet.

Motion Capture aus Video gibt es, und die bekannten Dienste sind gut. Die meisten laufen aber im Browser, das Video landet also auf fremden Servern, und das Nützliche steckt hinter einem Abo. Der kostenlose Weg ist Forschungscode auf GitHub. Viele dieser Projekte erwarten eine Python-Umgebung und eine NVIDIA-Grafikkarte, und die hat ein Mac nicht. Dazu kommt: Viele der besten Forschungsmodelle haben Lizenzen, die eine kommerzielle Nutzung verbieten.

Ich wollte etwas Einfaches: ein Video in eine Mac-App ziehen und eine Animation bekommen, die sich in Blender öffnen lässt. Nichts hochladen, nichts installieren außer der App.

## Fünf Tage von der Idee bis in den App Store

Die Idee kam am 29. November. Am 4. Dezember war MocapDial im Mac App Store. Wie alle meine Apps ist sie mit KI-Coding-Agenten entstanden, und die meiste Zeit dieser fünf Tage ging in Tests und Entscheidungen, nicht ins Tippen von Code.

Die erste Frage war, welches Modell aus einem Videobild eine 3D-Pose macht. Bevor ich die App geschrieben habe, habe ich die Kandidaten auf meinem MacBook Air M2 mit 8 GB Speicher getestet:

- **Apple Vision**, in macOS eingebaut. Kostenlos und schon da, aber es liefert 17 Gelenke ohne Füße, das Skelett zittert, und es verliert die Pose, wenn ein Arm den Körper verdeckt.
- **Ein großes Forschungsmodell von Meta (SAM 3D Body).** Das genaueste von allem, was ich ausprobiert habe, aber auf meinem Mac brauchte es 1,3 bis 1,6 Sekunden pro Bild. Ein Clip von 10 Sekunden hätte Minuten gedauert.
- **InstantHMR in der kommerziellen Version.** In meinen Tests etwa 1,5-mal genauer als Apple Vision und MediaPipe, klein genug (83 MB), um auf einem Mac schnell zu laufen, und nur mit Bildern trainiert, die kommerzielle Nutzung erlauben.

Die Lizenz hat viel entschieden. Mehrere bekannte Modelle fielen einfach weg, weil ihre Lizenz den Verkauf einer App damit nicht erlaubt. InstantHMR hat eine eigene Variante für kommerzielle Nutzung, und genau die steckt in MocapDial. Apple Vision ist trotzdem dabei, aber nur, um die Person im Bild zu finden.

## Das Schwierige war nicht das Modell

Ein Posenmodell liefert für jedes Bild ein Skelett. Wenn man diese Bilder hintereinander legt, ist das noch keine brauchbare Animation. Vier Dinge haben die meiste Arbeit gekostet.

**Rutschende Füße.** Bei jedem Modell, das ich getestet habe, gleiten die Füße über den Boden, auch beim besten. MocapDial erkennt, welcher Fuß gerade steht, und hält ihn fest, während sich der Körper darüber bewegt.

**Zittern.** Auf dem Grafikchip des Mac läuft das Modell schnell, aber seine Ausgabe ist unruhiger als auf dem Prozessor. Die Glättung folgt der Bewegung: stark, solange sich der Körper gleichmäßig bewegt, schwach bei schnellen Bewegungen. So bleibt ein Schlag ein Schlag.

**Knochen, die sich dehnen.** Das Modell schätzt jedes Bild für sich, also kann ein Arm in einem Bild etwas länger sein als im nächsten. MocapDial misst jeden Knochen über den ganzen Clip, nimmt den Median und hält ihn fest. Links und rechts bekommen dieselbe Länge.

**Das Dateiformat.** BVH ist reiner Text und leicht zu schreiben. FBX ist ein Binärformat mit eigenen Regeln, und damit Blender es sauber liest, brauchte es einen eigenen Writer.

Auf sieben Testclips, verglichen mit Referenzbewegungen, lag der Posenfehler nach dem Ausrichten zwischen 46 und 74 mm. Auf meinem MacBook Air M2 läuft der ganze Ablauf mit 19 bis 23 Bildern pro Sekunde, das Tracking dauert also etwa so lange wie der Clip.

![MocapDial-Fenster mit einem Tanzvideo links und dem erkannten 3D-Skelett im selben Ausfallschritt rechts](../../../assets/blog/mocapdial/app-window.jpg)

## Vom Video nach Blender, kurz

Die ausführliche Anleitung mit Bildern steht auf der Website der App, auf Englisch: [how to turn a video into Blender animation on a Mac](https://mocapdial.app/video-to-blender-animation-mac/). Kurz gesagt:

1. **Eine Person filmen**, der ganze Körper im Bild. Ein Handy reicht. Was den Körper verdeckt, etwa ein Tisch zwischen dir und der Kamera, kostet Qualität. Mehr dazu in [how to film a video for motion capture](https://mocapdial.app/how-to-film-video-for-motion-capture/).
2. **Das Video in MocapDial ziehen**, den gewünschten Teil wählen und auf Track Motion drücken.
3. **Das Ergebnis prüfen.** Video und Skelett laufen nebeneinander, und die 3D-Ansicht lässt sich drehen, um die Bewegung von jeder Seite zu sehen.
4. **BVH oder FBX exportieren** und in Blender mit dem normalen Import öffnen.
5. **Die Bewegung auf die eigene Figur übertragen**, mit [MocapDial Retarget](https://mocapdial.app/blender-retarget-addon/), einem kostenlosen Blender-Add-on, das ich dafür gebaut habe. Es nimmt auch Mixamo-Skelette und andere BVH- und FBX-Dateien, und der [Quellcode liegt auf GitHub](https://github.com/arterorx/mocapdial-retarget).

![Das Adjust-Fenster in MocapDial mit Glättung, festen Füßen, dem Entfernen plötzlicher Sprünge, Bewegung auf der Stelle und Knochennamen für MocapDial oder Mixamo](../../../assets/blog/mocapdial/adjust.jpg)

Wenn die Bewegung zu glatt oder zu zackig ist, ändert das Adjust-Fenster Glättung, feste Füße und ein paar andere Dinge, ohne das Video neu zu tracken. Es kann auch Mixamo-Knochennamen in die Datei schreiben.

## Was es noch nicht kann

Die ehrlichen Grenzen der aktuellen Version:

- nur Körperbewegung, keine Finger und kein Gesicht;
- zwei Personen in einem Clip gehen als Beta: zuverlässig, wenn sie nebeneinander stehen oder eine hinter der anderen vorbeigeht;
- eine Kamera heißt, Tiefe und echte Größe werden geschätzt, nicht gemessen;
- FBX-Dateien sind in Blender getestet. Andere 3D-Programme lesen sie vielleicht auch, aber geprüft habe ich das nicht;
- nötig ist ein Mac mit Apple Silicon und macOS 14 oder neuer.

## Warum es offline läuft

MocapDial hat überhaupt keinen Netzwerkzugriff, das Video kann den Mac also nicht verlassen. Genau darum ging es mir. Die Clips, die ich für mein Spiel filme, zeigen mich zu Hause, und die will ich nicht auf fremden Servern haben, nur um einen Gang-Zyklus zu bekommen. Dazu kommt: kein Konto, keine Warteschlange beim Hochladen.

Der Preis folgt derselben Idee. Tracking und Vorschau sind für den ganzen Clip gratis, mit drei Probe-Exporten der ersten 5 Sekunden kannst du das Ergebnis in deiner eigenen Szene testen, und der volle Export ist ein einmaliger Kauf für 24,99 $, ohne Abo.

<div class="cta"><img class="cta__icon" src="/cta/mocapdial.png" alt="" width="64" height="64"><div class="cta__text"><strong>MocapDial: AI Motion Capture</strong><span>Tracking und Vorschau gratis. Voller Export einmalig 24,99 $, ohne Abo. Apple Silicon, ab macOS 14.</span></div><a class="cta__badge" href="https://apps.apple.com/app/id6842046862" rel="noopener" target="_blank"><img src="/cta/mac-app-store-de.svg" alt="Im Mac App Store laden" width="172" height="44"></a></div>

## Häufige Fragen

### Kann ich aus einem Video eine Animation für Blender machen?

Ja. Motion Capture aus Video schätzt für jedes Bild ein 3D-Skelett und speichert es als BVH oder FBX, das Blender mit dem normalen Import öffnet. Mit MocapDial trackst du das Video auf dem Mac und exportierst die Datei.

### Geht Motion Capture ohne Anzug?

Ja. Für Motion Capture aus Video braucht es nur eine Kamera und eine Person, die ganz im Bild ist. Es ist ungenauer als ein Anzug oder ein Studio mit Markern, für Spielfiguren und Previs reicht es aber oft.

### Gibt es kostenloses Motion Capture für den Mac?

MocapDial ist beim Tracking und in der Vorschau gratis, dazu kommen drei kostenlose Probe-Exporte von je 5 Sekunden. Kostenlose Forschungsprojekte gibt es auch auf GitHub, viele davon erwarten aber eine NVIDIA-Grafikkarte und eine Python-Umgebung.

### Welches KI-Modell nutzt MocapDial?

InstantHMR in der kommerziellen Version, auf dem Mac über ONNX Runtime und Core ML. Apple Vision findet nur die Person im Bild.

### Wie lange hat die Entwicklung gedauert?

Fünf Tage von der Idee bis in den Mac App Store, mit KI-Coding-Agenten. Die meiste Zeit ging in Tests von Modellen und Lizenzen, nicht ins Schreiben von Code.
