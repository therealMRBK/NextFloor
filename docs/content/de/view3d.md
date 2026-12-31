---
title: Die 3D-Ansicht
description: Bewegen, Geräte schalten, das Raum-Fenster und das Zentralmenü benutzen und das Aussehen einstellen: Themen, Wände, Symbole, Karten und Warnungen.
---

![Ein Raum in 3D mit Lampen und dem Raum-Fenster](view-room.jpg)

## Bewegen

- **Ziehen** dreht, das **Mausrad** zoomt, die **rechte Taste** oder **zwei Finger** verschieben.
- Die Etagen- und Raumknöpfe oben fliegen die Kamera hin. *Zurück* oder Esc geht eine Ebene hoch. Auf Wunsch geht auch ein kurzer Rechtsklick zurück (Einstellung der Ansicht oder die Karten-Option `right_back`).
- **Nur Grundriss** blendet die Möbel aus, für eine saubere Planansicht.

## Dinge steuern

- Den Pin einer Lampe **antippen** schaltet sie, **wischen** dimmt, **langer Druck** öffnet das Schnellmenü mit Farben. Ein Rollladen öffnet sein Menü.
- Lautsprecher und Fernseher öffnen ein Schnellmenü mit Abspielen und Pause, Weiter, Lautstärke, Quellen und Voreinstellungen.
- Eine Tür mit Smart Lock antippen schließt sie ab oder auf.

## Das Raum-Fenster

Öffne einen Raum, um sein Fenster zu bekommen:

- Lichter (schalten, Helligkeit, Farbtemperatur, Farbpunkte, *Alle aus*)
- Rollläden, Medien, Sensoren
- **Szenen** stehen oben; *＋ Stimmung speichern* merkt sich die Lichter des Raums als Stimmung zum Wiederherstellen oder Übertragen auf einen anderen Raum (→)
- die Temperatur des Raums der letzten 24 Stunden und wann gelüftet werden sollte

## Zentralmenü und Suche

- **Zentralmenü (Stern):** alle Lichter und Rollläden der Etage oder des Hauses plus deine Favoriten. *★ Menü offen* in ⚙ hält es auf diesem Gerät offen und größer. Eigene Knöpfe leuchten, solange ihre Entität an ist.
- **Suche (Lupe):** Gerät oder Raum tippen, die Kamera fliegt hin.

## Aussehen

| Einstellung | Möglichkeiten |
|---|---|
| Qualität | *Auto*, *Tablet*, *Hoch* |
| Thema | *Neon*, *Blueprint*, *Tag*, mit einer Akzentfarbe |
| Möbelfarben | im Editor unter *Einstellungen*: eine Farbe je Material (Korpus, Holz, Stoff, Weiß, Metall, Dunkel) für das ganze Haus, auch für Möbel aus dem Möbelbauer und den Paketen. Am stärksten im Look Neon |
| Symbole | *Keine*, *Wichtige*, *Alle* |
| Lichtsymbole | im Editor unter *Einstellungen*: *Standard* (Glühbirne und Helligkeit), *Kompakt* (an: nur die Helligkeit in der Farbe des Lichts, aus: ein kleiner Punkt, den man weiter antippen kann), *Minimal* (an: ein Punkt in der Farbe des Lichts, aus: nichts). Tippen und Halten wirken wie bisher. Karten können mit `light_markers` eine eigene Wahl haben |
| Look *Auto* | tagsüber der Tag-Look, nach Sonnenuntergang Neon |

**Schalter unten:** *Wände hoch / Schnitt / Schräg*, *Massiv*, *Auseinander / Gestapelt*, *Dach bleibt*, Heatmap, *Raumnamen*, *Wetter*, *Stromfluss*, *Karten*.

### Wände

- **Schräg** schneidet die Wände schräg ab, vorne halbhoch und hinten voll hoch, wie ein Puppenhaus. Die Schräge dreht mit der Kamera.
- **Massiv** zeigt blickdichte Wände in ihren Farben statt Glas. Im geöffneten Raum werden die Wände vor der Kamera abgesenkt.
- *Massiv* und *Schräg* lassen sich kombinieren.
- Die Farben stellst du im Editor ein: *Einstellungen → Wandfarbe außen / innen*, pro Etage *Wandfarbe außen (diese Etage)* (ein Sockel, eine Garage) und pro Raum *Wandfarbe innen (dieser Raum)*.
- Realistischer Look: pro Raum gibt *Farbton des Bodens* dem Bodenmaterial eine Farbe (die Maserung bleibt), *Glanz des Bodens* macht ihn matt (kein Sonnenglanz) oder glänzend, *Einstellungen → Farbe der Zimmertüren* färbt Türblätter und Zargen im Haus, und das Formular einer Tür kann das für sie überschreiben. *Einstellungen → Farbe des Daches* färbt die Dachhaut und die Oberseite von Attiken genau in der gewählten Farbe, ohne Licht und Schatten des Looks (leer: das Grau des Looks).
- Im Look *Realistisch* zeigt eine Wand mit eingestellter Farbe diese auch ohne *Massiv* als gestrichenen Putz; die vorderen Wände bleiben durchsichtig. Wände mit einem anderen Material als Putz behalten ihr Material.
- *Einstellungen → Glatte Wandfarben* zeigt gestrichene Wände im realistischen Look genau in ihrer Farbe, ohne Putzstruktur. In jedem Look fällt innen kein Lampenlicht auf sie, und der dunkle Streifen am Boden entfällt. Wände aus Ziegel, Holz oder Fliesen behalten ihr Material und ihr Licht. Ganz ohne Schatten wird es, wenn du in den Ansichtsoptionen auch die Sonnenschatten ausschaltest.

## Karten

Neben Temperatur, Feuchte und CO₂ gibt es in der Kartenauswahl **Schimmel**, **Werte** und **WLAN**. Siehe [Klima und Energie](climate-energy.md).

## Warnungen

Rauch, Gas, CO, Wasser, Alarmanlage und offene Fenster bei Regen erscheinen als Banner. Ein Tipp springt in den Raum. Ein ausgelöster Alarm nennt den Sensor, der ihn ausgelöst hat, und lässt dessen Raum pulsieren. Du kannst [eigene Warnungen](devices.md#favoriten-knoepfe-und-warnungen) hinzufügen.

## Im Haus unterwegs

- **Durchs Haus gehen (🚶):** auf der geöffneten Etage in Augenhöhe. Ziehen schaut sich um, `W A S D` oder die Pfeiltasten gehen (`Q`/`E` drehen), das Mausrad macht einen Schritt, auf dem Tablet steuert der Stick unten rechts. ✕ beendet es.
- **Zeitreise (⏪):** spielt die letzten 24 Stunden oder 7 Tage aus dem Verlauf von Home Assistant ab: Lampen, Rollläden, Türen und Fenster, Schlösser, Medien und Roboter. Die Leiste zeigt jede Änderung als Strich. Abspielen mit 1 Min., 10 Min. oder 1 Std. pro Sekunde oder an einen Zeitpunkt ziehen. *Live* kehrt zurück. **In der Vergangenheit wird nichts geschaltet.**
- **3D-Sperre (🔒):** Drehen, Zoomen und Verschieben sind auf diesem Gerät aus, Tippen auf Geräte geht weiter.
- **Uhr:** 🕒 in der Kopfzeile stellt eine große Uhr in eine Ecke der Ansicht.
- **Kleine Bildschirme:** 🔍 in ⚙ holt die eingepassten Ansichten näher. *🎥 Kamera behalten* behält Seite, Höhe und Abstand beim Etagenwechsel.
- **Heute:** Mit gewählten Kalendern listet eine Karte oben rechts die Termine des Tages und die Mülltonnen, die heute oder morgen abgeholt werden. *Tage auf der Karte „Heute“* (Haus-Einstellungen, bei den Kalendern) zeigt bis zu sieben Tage, jeder spätere Tag mit eigener Überschrift.
- **Wettervorhersage:** In den Haus-Einstellungen unter *Wettervorhersage* 3, 5 oder 7 Tage wählen und eine Ecke (oben links oder oben rechts, dort unter *Heute*). Die Karte zeigt pro Tag das Wetter, Höchst- und Tiefstwert und den Regen (Menge oder Wahrscheinlichkeit). Sie liest die Wetter-Entität aus den Einstellungen über `weather.get_forecasts`; eine Entität ohne Tagesvorhersage zeigt keine Karte.

## Weiter

[Live-Funktionen →](live.md)
