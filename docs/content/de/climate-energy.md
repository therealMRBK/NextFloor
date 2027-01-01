---
title: Klima und Energie
description: Heatmaps für Temperatur, Feuchte, CO₂ und Schimmelrisiko, Sonnenstunden und Strom je Raum, die WLAN-Karte und der Energiefluss deines Hauses.
---

![Heatmap des Hauses nach Temperatur](view-heat.jpg)

## Heatmaps

Die Kartenauswahl in der 3D-Ansicht färbt jeden Raum nach einem Wert. Neben **Temperatur**, **Feuchte** und **CO₂** gibt es:

| Karte | Was sie zeigt |
|---|---|
| **Schimmel** | das Risiko an der kältesten Wand jedes Raums, mit einer Wohlfühl-Note |
| **Werte** | die Zahlen je Raum, mit Lüftungshinweisen |
| **WLAN** | die Reichweite jedes Access Points auf der Etage, seine Geräte, und welche Netzwerkgeräte offline sind |
| **Sonne** | die Sonnenstunden, die jeder Raum heute durch seine Fenster bekommt |
| **Strom** | was jeder Raum gerade zieht |

Die Temperatur-Skala ist von Mai bis September eine Sommer-Skala, sonst eine Winter-Skala.

> [!NOTE]
> Die **Sonnenstunden** werden aus dem Plan selbst berechnet: seinen Fenstern, dem Kompass und dem Weg der Sonne. Stelle den [Kompass](outside.md#kompass-und-karte) ein, bevor du ihnen traust.

## An den Wänden

Mit *Temperatur und Feuchte an den Wänden* in den [Einstellungen](outside.md) zeigt jeder Raum mit Sensor seine Werte auf einer Karte an einer seiner Wände. Die Karte sucht sich einen freien Platz neben Türen, Fenstern und Schränken und wechselt an eine andere Wand, wenn du die Ansicht drehst. Die Karten brauchen *Hohe Wände*: Bei *Schnitt* und *Schräg* ist kein Platz für sie. Ist ein Raum geöffnet, zeigt nur er seine Karte. In seinem Formular kann ein Raum die Karte weglassen.

## Im Raum-Fenster

- Die **Temperatur des Raums der letzten 24 Stunden** und wann gelüftet werden sollte.
- **kWh und Kosten** des Raums für heute und diesen Monat.
- Die **Sonne übers Jahr**, ein **Schatten-Hinweis**, wenn die Sonne den Raum aufheizt, und ein Hinweis, wenn ein Fenster offen steht, während die Heizung läuft.
- **Schwache Batterien** und **Licht in leeren Räumen** werden als Hinweise gesammelt.
- Eine **Fußbodenheizung** glüht auf dem Boden der Räume, in denen du ihren Thermostat, ihr Ventil oder ihren Schalter genannt hast. Das Raum-Panel listet jeden ihrer Heizkreise, das Symbol leuchtet bei denen, die heizen.

## Energie

Die Energiefunktionen brauchen ein **Solarfeld**, einen **Zähler** und einen **Wechselrichter**. Batterie und Netzanschluss sind optional. Die Einrichtung steht unter [Außen, Dach und Energie](outside.md#energie).

- **Stromfluss:** Teilchen laufen von den Solarmodulen zu Wechselrichter, Haus, Akku und Netz, entlang der echten [Kabelwege](outside.md#energie), die du gezeichnet hast. Eine Glaskarte zeigt Bilanz und Autarkie; der kleine Knopf in ihrer Ecke klappt sie auf Ring und Sonnenleistung zusammen (am Handy wie am Rechner, der Browser merkt es sich).
- **Akku:** Ein Hausspeicher zeigt seinen Ladestand an der Front.
- **Zähler:** Gas- und Wasserzähler stellen ihre Werte zur Bilanz.
- **Etagen-Zähler:** Ein Leistungssensor je Etage zeigt seinen Wert auf dem Etagen-Schild und seinen Anteil am Haus.
- **Hauskarte:** Die Energie-Karte über dem Dach zeigt die letzten 24 Stunden als Kurve (Solar als Fläche, Verbrauch als Linie) und die letzten **sieben Tage** als Balken. Sie steht auch über der geöffneten Etage.
- **Standby-Fresser:** Die Plan-Prüfung listet Geräte, die im Leerlauf Strom ziehen, mit ihren Jahreskosten.

## Weiter

[Haushalt und Haustiere →](household.md)
