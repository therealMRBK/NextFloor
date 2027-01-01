---
title: Haus zeichnen
description: Etagen, Räume, Wände, Türen, Fenster, Treppen und Vorlagen im Plan-Editor von NextFloor.
---

Öffne den Reiter **Editor** (nur Administratoren). Die Werkzeugleiste enthält die Werkzeuge, die Seitenleiste zeigt immer die Auswahl, und der Hinweis unten sagt, was das aktive Werkzeug tut. **Rückgängig** (Strg+Z) nimmt fast alles zurück. Die Werkzeuge stehen in Gruppen (Zeichnen, Öffnungen & Möbel, Außenbereich, Haus); in einem schmalen Editor zeigt nur das aktive Werkzeug seinen Namen, über einem Symbol erscheint der Name als Tooltip. Die Seitenleiste merkt sich, welche ihrer aufklappbaren Abschnitte du offen gelassen hast.

![Der Plan-Editor mit der 3D-Ansicht daneben](editor.jpg)

## Etagen

*Etage hinzufügen* bietet die Etagen aus Home Assistant an, wodurch Plan und Home Assistant verbunden bleiben, oder eine *Leere Etage*. Das Etagen-Formular setzt Name, Höhe über dem Boden, Raumhöhe und die Etage in Home Assistant.

- *Verschieben* und *90° drehen* wirken auf die ganze Etage; *Alle Etagen mitnehmen* aufs ganze Haus.
- *Räume aus HA-Bereichen anlegen* setzt zum Start einen Raum je Bereich.
- *Etage duplizieren* legt eine Kopie oben aufs Haus, wahlweise mit Möbeln, Geräte-Pins und Außenflächen. Die Kopie ist von Home Assistant gelöst und wird für das neue Geschoss eingerichtet.
- *Lücken schließen* im Etagen-Formular verbindet haarfeine Spalten zwischen Räumen.

## Räume

- **Rechteck:** ziehen.
- **Freie Form:** Ecken setzen, mit Tippen auf die erste Ecke oder Enter schließen. Esc bricht ab.
- **Nach Maß:** Startpunkt antippen, dann die Länge jeder Wand eintippen und einen Pfeil drücken, oder einen **Winkel** eintippen und *Wand im Winkel anfügen* drücken. Bei der ersten Wand ist der Winkel ihre Richtung (0° rechts, 90° oben), danach die Drehung gegenüber der letzten Wand (+ nach links, − nach rechts). Acht gleich lange Wände mit je 45° ergeben einen achteckigen Turm.
- Ecken rasten am Raster und an vorhandenen Wänden ein. **Alt** schaltet das Einrasten für einen Zug aus.
- Mit **Umschalt** drehen sich Ecke oder freie Wand beim Zeichnen in ganzen 15°-Schritten. Die Beschriftung an der Linie zeigt Länge und Winkel.
- **Hilfslinien:** Beim Zeichnen und beim Ziehen einer Ecke läuft die Linie einer schrägen Wand gestrichelt weiter, sobald der Zeiger in ihre Nähe kommt, und die Ecke rastet darauf ein, oder dort, wo sie eine andere solche Linie oder die Linie durch eine andere Ecke kreuzt.

Beschreibe jeden Raum in der Seitenleiste: Name, **Bereich** (die Verbindung zu deinen Home-Assistant-Geräten) und **Boden**-Material. Position und Größe lassen sich eintippen. An den Eckgriffen formst du um, das **+** auf einer Kante fügt eine Ecke ein. Eine gewählte Ecke zeigt ihren *Innenwinkel*: Tippst du einen Wert ein, dreht sich die nächste Ecke um sie, die Wand dazwischen behält ihre Länge. Ein rechteckiger Raum zeigt sein Innenmaß von Wand zu Wand.

Für Holz, Eiche, Fischgrät, Parkett, Fliesen, Vinyl, Laminat und Terrassendielen aktiviere **Eigene Verlegerichtung** und gib den Winkel in Grad ein. Das Muster dreht sich in der 3D-Ansicht entsprechend. Im Look Realistisch sieht man dabei das Materialmuster ohne schematische Linien. Deaktiviere das Kontrollkästchen, um die bisherige Richtung und Darstellung wiederherzustellen. Beim Drehen der ganzen Etage oder des Hauses um 90° dreht sich die eingestellte Verlegerichtung mit.

> [!TIP]
> **＋ Bereich im Raum** nimmt Home-Assistant-Bereiche dazu, die Teil des Raums sind, aber keine eigenen Wände haben, etwa eine Leseecke oder eine Küchenzeile. Ihre Geräte gehören dann zum Raum.

*Fußbodenheizung* nennt den Thermostat, das Ventil oder den Schalter, bei dessen Heizen der Boden glüht. Hat der Raum mehrere Heizkreise, nennst du unter *… und noch ein Heizkreis* den Thermostat jedes Kreises; der Boden glüht, solange einer davon heizt.

## Wände

Wände entstehen aus den Raumkanten. Jede Kante hat Höhe, Dicke, eine Schere zum Teilen und *Keine Wand* für offene Kanten.

- Eine niedrigere Höhe macht eine Brüstung oder Theke.
- Eine geteilte Kante kann auf jedem Teilstück eine eigene Dicke haben.
- **Freistehende Wände** zeichnest du mit dem Werkzeug *Wand*. Umschalt dreht sie in 15°-Schritten; das Formular hat Länge und Winkel (0° rechts, 90° oben).
- **◠ Bogen** an einer Kante oder einer freien Wand öffnet das Feld *Wölbung*: eintragen, wie weit sich die Mitte wölbt (negativ in den Raum), dann *Biegen*. Ein Nachbarraum an der ganzen Wand biegt sich mit, Türen und Fenster wandern mit. Ein Raum, der nur einen Teil der Wand berührt, oder eine freie Wand darauf bleibt gerade. Ist eine Tür oder ein Fenster zu breit für einen tiefen Bogen, biegt die Wand nicht, und ein Hinweis sagt warum.
- **Schräge freie Wände** haben an jedem Ende eine eigene Höhe, für Giebel, Rampen und schräge Brüstungen.

## Türen und Fenster

*Tür & Fenster* wählen, eine Wand antippen und die Art aussuchen: Tür, Haustür, Doppeltür, Fenster, Doppelfenster, Terrassentür, Balkontür, Garagentor oder Glaswand. Breite, Mitte von der Ecke, Brüstung und Höhe einstellen, Anschlag oder Öffnungsrichtung wechseln. Der Stil *Automatisch* nimmt außen eine Haustür, innen eine Zimmertür. Fenster und Glastüren haben außerdem *Scheiben pro Flügel* (Sprossen), einen *Kämpfer* in frei gewählter Höhe und bei zwei Flügeln eine *Flügelteilung* für ungleiche Flügel. Ein Fenster kann auch ein *Dreieckfenster (Giebel)* sein: eine feste dreieckige Scheibe mit der Basis auf der Brüstung; die *Spitze* legt fest, wo der Punkt liegt (0 = links, 1 = rechts, 0,5 = Mitte). Die Scheibe ist fest: ohne Flügel, Anschlag und Sensor. Eine Glaswand unter einer Dachschräge oder schrägen Wand kann *Oberkante folgt dem Dach* haben: das Glas reicht dann bis unter die Schräge und endet in einer schrägen Oberkante statt in einem Rechteck auf der eingestellten Höhe.

Mehr zu Türen und Fenstern steht unter [Außen, Dach und Energie](outside.md#tueren-und-fenster-mehr) (Smart Lock, Lichtschacht) und unter [Geräte verbinden](devices.md#rolllaeden) (Rollläden).

## Treppen und Öffnungen

Das Werkzeug *Treppe* zeichnet eine Treppe dort, wo du ziehst; sie läuft entlang der langen Seite.

| Einstellung | Möglichkeiten |
|---|---|
| Form | gerade, viertelgewendelt, L mit Podest, halbgewendelt, U mit Podest, Wendeltreppe |
| Richtung | läuft links oder rechts herum |
| Bauart | massiv, Wangen-, Holm- oder Kragarmtreppe; mit oder ohne Setzstufen und Geländer |

Die Steigungen kommen aus der Etagenhöhe; das Formular zeigt Steigung, Auftritt und Schrittmaß und warnt bei unbequemen Maßen. *Führt nach unten* macht einen Abgang in einen Keller, der nicht gezeichnet sein muss.

Die Treppe öffnet die Decke nur, wo über den Stufen keine 2,2 m Kopfhöhe bleiben. Die Treppen aus dem Pack *Treppen & Geländer* schneiden ihre ganze Grundfläche aus. **Bodenöffnung** schneidet jedes andere Loch, für eine Galerie oder einen Schacht.

## Vorlage: ein Grundriss-Bild nachzeichnen

*Vorlage (Grundriss-Bild)* legt ein Bild hinter den Plan. Verschieben, skalieren, drehen und geraderichten, den Maßstab an einer bekannten Länge einstellen, dann nachzeichnen. Bei einem Scan oder einer CAD-Datei kannst du sie auch [direkt importieren](plan-tools.md#import-aus-anderen-programmen).

## Sperre

Das Schloss *Grundriss* verhindert, dass Räume, Wände, Öffnungen und Außenflächen aus Versehen wandern. Einzelne Stücke sperrt *Fixieren*.

## Nützliche Schalter

- **3D daneben** zeigt das 3D-Modell neben dem Plan, während du zeichnest. Sobald eine Wand eine Farbe hat, starten die Wände dort geschlossen und im realistischen Look, damit du die Farbe schon beim Aussuchen siehst.
- *Ansicht als Start der Etage / des Raums* merkt sich die aktuelle 3D-Kamera.
- **Rechtsklick** (oder langes Tippen) auf eine Stelle heftet eine [Notiz](plan-tools.md#notizen) an.

## Dünnere Maßangaben

Die Längenangaben im Editor sind fett mit einer dünnen Kontur. Ein Home-Assistant-Theme kann beides mit zwei Variablen ändern (Standard: `600` und `3px`, ohne Eintrag bleibt alles wie bisher):

```yaml
# in deinem Theme
nextfloor-dim-example:
  nf-dim-weight: "400"
  nf-dim-stroke: "1px"
```

## Weiter

[Einrichten →](furnish.md)
