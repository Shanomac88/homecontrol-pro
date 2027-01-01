<div align="center">

# HomeControl Pro

**Familienorganisation · Aufgaben · Vorräte · Essensplanung**

[**Oberfläche und App-Funktionen**](Bedienung.md) · [**Drei Tage planen**](Praxis.md) · [**Schnellstart**](#lokal-ausführen) · [**Schritt für Schritt**](Nachbau.md) · [**Quellcode**](wochenplan.mjs) · [**Tests**](wochenplan.test.mjs)

</div>

HomeControl verbindet Kommunikation und Organisation im Familienalltag. Die Startseite bündelt Termine und Aufgaben. Im Kalender wird ein gemeinsamer Termin geplant, im Chat besprochen und unter Aufgaben festgehalten. Für persönliche Fragen gibt es einen eigenen KI-Chat. Standortfreigaben, Medien und Einkauf ergänzen die Familienorganisation.

## Was möchtest du ausprobieren?

| Ziel | Einstieg |
| --- | --- |
| Die App verstehen | [Oberfläche, Wetter, Kalender, Chat, Standort und KI-Chat](Bedienung.md) mit Bildern und Testfällen kennenlernen. |
| Website, App und Dienste einordnen | [Weboberfläche und Anbindungen](Bedienung.md#anbindungen) mit getrennten Prüfwegen für Browser, Android und externe Dienste lesen. |
| Etwas aus dem Repository ausführen | [Wochenplaner nachbauen](Nachbau.md) und mit eigenen Beispieldaten [drei Tage planen](Praxis.md). |

Die Android-App und die Weboberfläche haben eigene Veröffentlichungsstände. Wetter und Favoriten sind in einem Entwicklungsstand der Startseite dokumentiert. Die [Bedienungsanleitung](Bedienung.md) zeigt den belegten Funktionsumfang und die zugehörigen Prüfungen.

## Screenshots

Drei Ansichten aus dem HomeControl-Projekt. Sie zeigen die Bedienung von Kalender, Aufgaben und Einkauf. Der hier veröffentlichte Wochenplaner selbst hat keine grafische Oberfläche.

| Kalender | Aufgaben | Einkaufsliste |
| :---: | :---: | :---: |
| <img src="week.png" alt="Kalender in Listenansicht" width="220"> | <img src="tasks.png" alt="Aufgaben mit offenem, eingereichtem und erledigtem Status" width="220"> | <img src="shopping.png" alt="Einkaufsliste mit offenen und abgehakten Artikeln" width="220"> |

## Vom Vorrat zum Wocheneinkauf

Ein Rezept braucht 300 g Reis. Markt A verkauft 200 g für 1,00 €, Markt B bietet 500 g für 2,30 € an. Die größere Packung hat den niedrigeren Grundpreis. Für dieses Rezept sind die **zwei kleinen Packungen für 2,00 €** trotzdem günstiger.

Bei einer ganzen Woche kommen weitere Fragen hinzu. Reicht der vorhandene Vorrat noch für den zweiten Tag? Welche Lieferung sollte zuerst verbraucht werden? Wie belastbar ist ein Preisvergleich, wenn ein Markt für ein Produkt keinen Preis liefert?

Der hier veröffentlichte Entwicklungsstand des Wochenplaners berechnet aus Rezepten, Personenzahl, Vorräten, Angebotspreisen und Budget eine Vorschau für bis zu sieben Tage. Er reserviert verwendete Mengen innerhalb der Berechnung. Die eingegebenen Vorräte bleiben unverändert.

```mermaid
flowchart LR
    A[Rezepte und Portionen] --> P[Wochenplan]
    V[Vorräte und Haltbarkeit] --> P
    P --> M[Fehlende Mengen]
    M --> E[Ganze Packungen]
    B[Angebote am Einkaufstag] --> E
    E --> W[Warenkorb und Budgetprüfung]
```

## Was läuft und was wird entwickelt?

| Bereich | Dokumentierter Stand |
| --- | --- |
| Android und Familienorganisation | Die produktive App enthält Aufgaben mit Punkten und Belohnungen, Wochenübersicht und einen persönlichen KI-Chat. Messenger, Standortfreigaben und Kalender sind ebenfalls dokumentiert. Sprach- und Videoanrufe wurden in früheren Fassungen getestet. Der Gerätetest von Gruppenanrufen ist ein eigener Prüfschritt. |
| Essen und Einkauf | In der Entwicklungsumgebung sind Vorratsverwaltung, Rezeptübernahme und Einkaufslisten dokumentiert. Kamera, Barcode und Mengen müssen auch am echten Gerät geprüft werden. |
| Preisvergleich | 21 lokale Tests für Berechnung und Abruf. Die Datenbanktests mit zwei Testfamilien prüfen die Trennung von Preisen und Produktzuordnungen. Die vollständige Abnahme des Android-Ablaufs steht aus. |
| Automatische Essensplanung | Der Quellstand in diesem Repository ist ein eigenständig testbares Entwicklungsmodul. Die sechs Tests betreffen seine Berechnungslogik. Eine Integration dieses Stands in die produktive App ist damit nicht belegt. |
| Sailfish OS | Für Jolla-Geräte gibt es einen eigenen Client mit Qt und QML. Die [Jolla Build Factory](https://github.com/Shanomac88/jolla-build-factory) dokumentiert den separaten Paketbau. |

## Lokal ausführen

Mit Git und Node.js 24 kannst du in einem neuen Arbeitsordner direkt loslegen. Falls du das ZIP heruntergeladen hast, starte im entpackten Ordner bei der dritten Zeile.

```sh
git clone https://github.com/Shanomac88/homecontrol-pro.git
cd homecontrol-pro
node --test wochenplan.test.mjs
node mein-plan.mjs
```

Erwartet werden sechs erfolgreiche Tests. Das [ausführbare Beispiel](mein-plan.mjs) liefert anschließend diese Werte.

| Markt A | Markt B | Günstigste Kombination | Ersparnis |
| ---: | ---: | ---: | ---: |
| 3,50 € | 3,20 € | 2,90 € | 0,30 € |

Nur Reis und Mehl sind auf beiden Seiten vergleichbar. Mit Salz sind 3,40 € bekannt. Für Zucker fehlt ein Preis. Daher kann das Modul die Einhaltung des Budgets noch nicht bestätigen.

Die [Anleitung](Nachbau.md) zeigt den vollständigen Aufruf, die Eingabefelder und die Berechnung des Warenkorbs. Es sind keine zusätzlichen Pakete, Konten oder Server erforderlich.

## Umfang des Repositories

Öffentlich verfügbar sind das originale Wochenplanungsmodul, seine Tests, die Anleitung und die drei Projektbilder. Der vollständige Android-Client, die privaten Backend-Dienste, die Datenbankinhalte und die internen Updatewege sind hier nicht enthalten. Der [Bedienungsleitfaden](Bedienung.md) dokumentiert die übrigen Funktionen anhand eines eingerichteten Testsystems. Der ausführbare Nachbau hier im Repository ist der Wochenplaner.

[Zurück zum Portfolio](https://github.com/Shanomac88)
