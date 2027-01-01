# HomeControl Pro

**Familienkalender · Messenger · Standortfreigabe · Jellyfin · KI-Chat · Aufgaben**

[**Rundgang als ZIP**](https://github.com/Shanomac88/homecontrol-pro/archive/refs/heads/main.zip) · [**Bedienung und Anbindungen**](Bedienung.md) · [**Wochenplaner nachbauen**](Nachbau.md) · [**Drei Tage planen**](Praxis.md)

</div>

## Vom ersten Blick aufs Wetter bis zum gemeinsamen Termin

Wie plant man ein Picknick, wenn alle zu unterschiedlichen Zeiten unterwegs sind? Auf **Start** siehst du den Tag, im **Chat** vereinbart ihr den Treffpunkt und im **Kalender** haltet ihr die Uhrzeit fest.

![Beispielansichten der Tagesübersicht mit Wetter, des Gruppenchats und des Kalenders mit der vollständigen Menüleiste](Rundgang-1.svg)

**Selbst durchklicken** · Lade das [Projekt als ZIP](https://github.com/Shanomac88/homecontrol-pro/archive/refs/heads/main.zip) herunter, entpacke den ganzen Ordner und öffne [HomeControl.html](HomeControl.html) darin im Browser. Wähle unten im Handy einen Reiter oder daneben ein Thema. Die GitHub-Dateiansicht zeigt den Quelltext. Für den Rundgang brauchst du kein Konto und keinen Server.

### Die sechs Reiter im PRO-Menü

| Reiter | Was du dort machst |
| --- | --- |
| [Start](Bedienung.md#start) | Tagesübersicht prüfen und Favoriten öffnen. Wetter und Favoriten sind für eine Android-Entwicklungsversion dokumentiert. |
| [Chat](Bedienung.md#chat) | Nachrichten, Bilder und Sprachnachrichten austauschen oder einen Anruf beginnen. |
| [Kalender](Bedienung.md#kalender) | Einen Termin eintragen und die Sichtbarkeit im gemeinsamen Kalender prüfen. |
| [Jellyfin](Bedienung.md#anbindungen) | Eigene Medien über eine angebundene Bibliothek öffnen. |
| [KI-Chat](Bedienung.md#ki-chat) | Eine persönliche Packliste vorbereiten und selbst entscheiden, was du mit der Gruppe teilst. |
| Bereiche | Weitere Funktionen wie Aufgaben, Einkauf und Schule finden. |

![Beispielansichten der Medienbibliothek, des persönlichen KI-Chats und der Bereichsauswahl](Rundgang-2.svg)

### Wer bringt was mit?

Lege die Decke als Aufgabe an und hake gekaufte Artikel ab. Eine Standortfreigabe ist freiwillig. Die Geräteberechtigung und die Freigabe für andere Konten sind zwei getrennte Entscheidungen.

![Beispielansichten der ausgeschalteten Standortfreigabe, der Aufgaben und der Einkaufsliste](Rundgang-3.svg)

> **Bildnachweis** · Die neun Ansichten oben sind Illustrationen aus dem Offline-Rundgang mit erfundenen Daten. Sie verbinden dokumentierte Funktionen verschiedener Entwicklungsstände. Der Rundgang simuliert die Navigation. Er sendet keine Nachrichten, ruft keine Wetterdaten ab und erfasst keinen Standort.

## Drei Originalbilder aus dem Projekt

Auf den vollständigen Bildern von Kalender und Einkauf siehst du unten **Start · Chat · Kalender · Jellyfin · Mehr**. Dieser Stand hat fünf Einträge. Im oben dargestellten PRO-Menü kommt der KI-Chat hinzu und der letzte Reiter heißt Bereiche. Das Aufgabenbild zeigt keine untere Leiste.

| Kalender | Aufgaben | Einkaufsliste |
| :---: | :---: | :---: |
| [<img src="week.png" alt="Kalender in Listenansicht" width="320">](week.png) | [<img src="tasks.png" alt="Aufgaben mit offenem, eingereichtem und erledigtem Status" width="320">](tasks.png) | [<img src="shopping.png" alt="Einkaufsliste mit offenen und abgehakten Artikeln" width="320">](shopping.png) |

## Was möchtest du ausprobieren?

| Ziel | Einstieg |
| --- | --- |
| Die App verstehen | [Oberfläche, Wetter, Kalender, Chat, Standort und KI-Chat](Bedienung.md) mit Bildern und Testfällen kennenlernen. |
| Website, App und Dienste einordnen | [Weboberfläche und Anbindungen](Bedienung.md#anbindungen) mit getrennten Prüfwegen für Browser, Android und externe Dienste lesen. |
| Etwas aus dem Repository ausführen | [Wochenplaner nachbauen](Nachbau.md) und mit eigenen Beispieldaten [drei Tage planen](Praxis.md). |

Die Android-App und die Weboberfläche haben eigene Veröffentlichungsstände. Wetter und Favoriten sind in einem Entwicklungsstand der Startseite dokumentiert. Die [Bedienungsanleitung](Bedienung.md) zeigt den belegten Funktionsumfang und die zugehörigen Prüfungen.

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

Öffentlich verfügbar sind das originale Wochenplanungsmodul, seine Tests, der Offline-Rundgang, die Anleitung und die drei Projektbilder. Der vollständige Android-Client, die privaten Backend-Dienste, die Datenbankinhalte und die internen Updatewege sind hier nicht enthalten. Der [Bedienungsleitfaden](Bedienung.md) dokumentiert die übrigen Funktionen anhand eines eingerichteten Testsystems. Der ausführbare Nachbau hier im Repository ist der Wochenplaner.

[Zurück zum Portfolio](https://github.com/Shanomac88)
