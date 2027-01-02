# HomeControl Pro · Oberfläche, Funktionen und Anbindungen

HomeControl Pro bündelt Aufgaben im Familienalltag. Auf der Startseite sieht man, was heute ansteht. Im Kalender wird ein gemeinsamer Termin geplant, im Messenger besprochen und unter Aufgaben festgehalten. Einkauf und Vorräte helfen anschließend bei der Vorbereitung. Die Standortfreigabe und der persönliche KI-Chat haben eigene Zwecke und eigene Zugriffsgrenzen.

[Startseite und Wetter](#start) · [Kalender](#kalender) · [Chat und Anrufe](#chat) · [Standort](#standort) · [KI-Chat](#ki-chat) · [Anbindungen](#anbindungen) · [Kompletter Durchlauf](#durchlauf) · [Nachbauen und prüfen](#nachbauen)

| Einstieg | Voraussetzung | Ergebnis |
| --- | --- | --- |
| **Die Oberfläche kennenlernen** | Die folgenden Abbildungen und Beispiele | Du findest den passenden Bereich für eine typische Aufgabe. |
| **Die App und das Web prüfen** | Eine eingerichtete HomeControl-Testinstanz und zwei eigene Testkonten | Du kannst einen gemeinsamen Termin, eine Nachricht und die Freigabegrenzen überprüfen. |
| **Den Einkauf selbst nachbauen** | Node.js und dieses Repository | Du führst den originalen Wochenplaner mit selbst gewählten Vorräten und Preisen aus. |

Die Android-App ist der dokumentierte mobile Einstieg. Die Weboberfläche hat eigene Veröffentlichungen und Prüfungen. Die Verfügbarkeit einzelner Ansichten hängt deshalb von der eingesetzten Fassung ab. Für Sailfish OS gibt es eine eigene Cliententwicklung. Der veröffentlichte Quellcode in diesem Repository deckt den unten beschriebenen Wochenplaner ab. Die vollständige Oberfläche und die Serverdienste benötigen eine bereits eingerichtete Instanz.

<a name="start"></a>

## Startseite, Wetter und Navigation

Starte in **Start**. Die Tagesübersicht hilft bei der Frage, welche Termine und Aufgaben heute anstehen. Über **Chat**, **Kalender** und **KI-Chat** wechselst du zu den jeweiligen Ansichten. **Bereiche** führt zu weiteren Teilen wie Aufgaben, Einkauf und Schule. Der dokumentierte PRO-Menüstand führt **Jellyfin** ebenfalls als eigenen Reiter. Prüfe bei abweichenden Beschriftungen die installierte Version.

In der dokumentierten Android-Entwicklungsversion wurden eine persönliche Begrüßung mit Wetter, vier wählbare Favoriten, eine Bereichssuche, der Wochenfortschritt und der Punktestand bereitgestellt. Dieser Entwicklungsstand ist als App-Update dokumentiert. Die gleiche Darstellung in jeder PRO-Fassung und ein erfolgreicher Live-Wetterabruf sind getrennt zu prüfen.

1. Öffne **Start** in einer Fassung mit Wetteranzeige. Prüfe, ob Wetter und Tagesübersicht sichtbar sind. Kontrolliere, ob eine Ortsangabe oder eine Aktualisierungszeit angezeigt wird. Halte den Testort nur als Platzhalter fest.
2. Lade die Ansicht erneut und vergleiche den angezeigten Zeitpunkt. Eine fehlende Wetterinformation getrennt von einem fehlenden Kalendertermin prüfen. Beobachte, wie der Bildschirm reagiert, wenn die Testinstanz vorübergehend keine Aktualisierung abrufen kann. Eine alte Anzeige mit erkennbarer Zeit ist ein anderer Befund als ein frischer Abruf.
3. Wähle, sofern vorhanden, einen Favoriten wie Kalender. Öffne ihn über die Startseite. Er soll zum gleichen Bereich führen wie der gleichnamige Reiter. Wiederhole die Prüfung an einer schmalen Bildschirmbreite.

**Bildmaterial** · Die vorhandenen Projektbilder zeigen drei veröffentlichte Ansichten. Ein freigegebenes Bild der Wetteransicht liegt in diesem Repository derzeit nicht vor.

| Kalender | Aufgaben | Einkaufsliste |
| --- | --- | --- |
| [<img src="week.png" alt="Kalender in Listenansicht" width="220">](week.png) | [<img src="tasks.png" alt="Aufgaben mit ihren verschiedenen Zuständen" width="220">](tasks.png) | [<img src="shopping.png" alt="Einkaufsliste mit offenen und abgehakten Artikeln" width="220">](shopping.png) |
| Prüfe Datum und zeitliche Zuordnung. | Prüfe, wer zuständig ist und wie sich der Status ändert. | Prüfe, welche Artikel offen sind und ob eine Änderung ankommt. |

<a name="kalender"></a>

## Einen gemeinsamen Termin planen

Die Kalenderansicht zeigt Termine für Tag, Woche und Monat. Farben helfen, Einträge der passenden Person oder dem passenden Kalender zuzuordnen. In einer dokumentierten Entwicklungsfassung gibt es zusätzlich Kalenderfilter und eine Tagesübersicht mit Uhrzeit und Ort.

1. Melde dich auf der Testinstanz als Person A an und öffne **Kalender**. Wähle die Woche und lege über die in deiner Version vorhandene Schaltfläche einen Termin an. Nutze erfundene Angaben, etwa „Picknick im Testpark“, Samstag 14 Uhr. Wähle einen gemeinsamen Testkalender, falls die Instanz mehrere Kalender anbietet.
2. Wechsle zwischen Tag, Woche und Monat. Der Eintrag soll am gleichen Datum stehen. Prüfe Uhrzeit, Titel und angezeigte Farbe. Vergleiche bei Abweichungen die Zeitzone des Geräts und den ausgewählten Kalender.
3. Öffne denselben Zeitraum als Person B mit Zugriff auf den Testkalender. Liegt der Eintrag vor, ändere als A die Zeit auf 15 Uhr. Prüfe nach Aktualisierung, ob B die Änderung sieht. Fehlt der Eintrag, kontrolliere zuerst Kalenderfilter und Freigabe.
4. Nutze die Terminübersicht für die gemeinsame Planung. Besprich eine Änderung im **Chat** und passe anschließend den Kalendereintrag an. Die Nachricht und der Termin sind zwei verschiedene Einträge.

Ein Import aus FamilyWall war als Erweiterung vorgesehen. Für die beschriebene Kalenderübung brauchst du keinen Import.

<a name="chat"></a>

## Nachrichten, Bilder und Anrufe prüfen

Der Messenger dient der Unterhaltung zwischen Familienkonten und in Gruppen. Textnachrichten sind dokumentiert. Aufnahme, Versand und Wiedergabe von Sprachnachrichten wurden in einem Entwicklungsstand geprüft. Bilder, Medien und GIF-Funktionen gehören zu dokumentierten App-Ständen. Die genaue Auswahl hängt vom Client und der Version ab.

1. Starte mit zwei eigenen Testkonten A und B. Öffne **Chat**, wähle den Testkontakt und sende eine eindeutig erkennbare Nachricht wie „Probe 14 Uhr“. Vergleiche am zweiten Gerät Inhalt und Zustellung in derselben Unterhaltung.
2. Hänge, wenn die Version die Funktion anbietet, ein eigenes unpersönliches Testbild an. Prüfe Auswahl, Versand, Vorschau und Öffnen auf dem zweiten Gerät. Lasse reale Gesichter, Namen, Adressen und Standortmetadaten aus dem Testmaterial heraus.
3. Sende eine kurze synthetische Sprachnachricht. Prüfe Mikrofonfreigabe, Aufnahmeindikator, Zustellung und Wiedergabe einzeln. Eine zugestellte Nachricht kann bei stummem Gerät weiterhin unhörbar sein.
4. Für einen Anruf vergleiche Klingeln, Annehmen, Ton in beide Richtungen und Auflegen. Prüfe bei Video zusätzlich das Bild auf beiden Geräten. Wiederhole den Versuch auf der eingesetzten Fassung. Frühere Sprach- und Videotests belegen den jeweiligen Versuch. Gruppenanrufe erfordern einen eigenen Mehrgerätetest mit mindestens drei Teilnehmenden.

<a name="standort"></a>

## Standort gezielt freigeben und wieder entziehen

Standorte und Freigaben sind als Funktionen bestätigt. Der öffentliche Prüfablauf verwendet eigene Testkonten und eine Testposition. Hintergrundaktualisierung und Anzeigen wie Verlauf oder letzte Aktualisierung werden gesondert geprüft, da sich Android-Berechtigungen und Verhalten zwischen Geräten und Versionen unterscheiden können.

1. Öffne den Bereich für Familie oder Standort auf Gerät A. Prüfe, welches Konto angemeldet ist und wem der Standort aktuell angezeigt wird. Wähle einen zustimmenden Testkontakt B für die Freigabe.
2. Prüfe als B, ob die freigegebene Position erscheint. Achte auf den Zeitstempel, sofern die Fassung ihn anzeigt. Halte für die Dokumentation nur fest, ob ein Punkt und eine plausible Aktualisierung sichtbar waren.
3. Entziehe die Freigabe als A. Aktualisiere die Ansicht als B und prüfe, ob der geteilte Standort für B weiterhin sichtbar ist. Prüfe neue Aktualisierungen und eventuell bereits gespeicherte Verlaufsdaten getrennt. Melde unerwartete Sichtbarkeit als Fehler.
4. Prüfe den Hintergrund nur mit ausdrücklich zugelassener Testfreigabe. Öffne danach erneut die Karte und vergleiche Zeitstempel und Android-Berechtigung. Beende die Testfreigabe anschließend wieder.

Eine aktuelle Wetterkachel und eine geteilte Familienposition sind zwei unterschiedliche Anzeigen. Teste beide getrennt. Für die öffentliche Dokumentation genügen Platzhalterorte und schriftliche Sollbefunde.

<a name="ki-chat"></a>

## Einen persönlichen KI-Chat verwenden

Der Reiter **KI-Chat** bietet persönliche Unterhaltungen. Mehrere Chats, Projekte und Löschen sind in dokumentierten Ständen vorhanden. Die Sichtbarkeit der Chatliste pro Konto und die tatsächliche Verarbeitung einer Anfrage sind getrennte Fragen. Im Projektverlauf ist für eine Fassung ein angebundener API-Dienst beschrieben. Aus einer in HomeControl angezeigten Chatliste folgt daher keine lokale Modellberechnung.

1. Öffne den Reiter **KI-Chat** als A. Erstelle eine Testunterhaltung, etwa „Ideen für ein Picknick“. Wenn die Oberfläche Projekte anbietet, ordne sie einem neuen Testprojekt zu. Verwende Beispieltexte ohne Familieninformationen.
2. Sende eine neutrale Frage. Prüfe, ob die Antwort vollständig sichtbar oder scrollbar ist. Öffne dann einen zweiten Chat und gehe zurück. Die Verläufe sollen getrennt erscheinen. Eine in DEV am Gerät bestätigte Korrektur für lange Antworten wurde auch für PRO auf Serverseite bereitgestellt.
3. Melde dich in einem separaten Profil als B an und prüfe die eigene Chatliste. Der Testchat von A darf dort nicht erscheinen. Wechsle anschließend zurück zu A und lösche nur den eigens hierfür angelegten Chat. Prüfe die Liste nach erneutem Laden.
4. Prüfe bei Fehlern getrennt den Zugriff auf die Ansicht, die Auswahl des eigenen Chats, den Aufruf des eingerichteten Dienstes und die Darstellung der Antwort. Die angezeigte Antwort kann unvollständig oder fehlerhaft sein. Für den Test zählt hier das Verhalten der Oberfläche und der Kontotrennung.

<a name="anbindungen"></a>

## Website, Weboberfläche und angebundene Dienste

| Baustein | Aufgabe | Was sich damit prüfen lässt |
| --- | --- | --- |
| Projekt-Website | Beschreibt die App und ihren Einstieg. | Links, Beschreibung und sichtbaren Stand der bereitgestellten Seite prüfen. |
| HomeControl-Weboberfläche | Stellt Ansichten der App im Browser bereit. Sie hat einen eigenen Veröffentlichungsstand. | Mit einem Testkonto anmelden und dieselbe freigegebene Funktion gezielt im Browser und auf Android vergleichen. |
| HomeControl-Dienste | Stellen Konten und Anwendungsdaten für die eingerichtete Instanz bereit. | Mit zwei eigenen Testkonten prüfen, welche gemeinsamen und persönlichen Daten sichtbar werden. |
| Jellyfin | Eigener Medienbereich in dokumentierten Android-Ständen mit Filmen, Serien und Musik. | In der eigenen Testinstanz zuerst die Liste und danach mit rechtmäßig verfügbaren eigenen Medien Wiedergabe, Ton und Vollbild getrennt prüfen. |
| Rezeptimport, Vorräte und Einkauf | Der dokumentierte DEV-Rezeptimport übernimmt aus einem eigenen oder freigegebenen Rezept erkannte Zutaten. Der Wochenplaner nutzt Rezepte, vorhandene Vorräte und Preise. | Importierte Mengen vor dem Einplanen kontrollieren. Für den öffentlichen Nachbau synthetische Rezepte verwenden. |
| Bring!, Home Assistant, Paperless-ngx und weitere Dienste | Bring! wurde im Rahmen der Einkaufsliste mit Home Assistant behandelt. Für Paperless-ngx ist ein DEV-Stand dokumentiert. Weitere geplante Integrationen haben eigene Prüfstände. | Zuerst klären, welcher Dienst in der eigenen Fassung eingerichtet ist und was er tatsächlich bereitstellt. Lesezugriff und Änderungen getrennt prüfen. |

```mermaid
flowchart LR
    A[Android-App] --> B[HomeControl-Dienste der Testinstanz]
    W[Weboberfläche] --> B
    B --> C[Gemeinsame Organisation und persönliche Bereiche]
    B -. eingerichtete Anbindung .-> I[Externe Dienste]
    N[Wochenplaner im Repository] --> E[Lokales Ergebnis aus Beispieldaten]
```

Das Diagramm zeigt die Zuständigkeiten der Bausteine. Der öffentliche Wochenplaner läuft direkt mit Eingabedateien. Für die Anbindungen gibt es hier fachliche Prüfwege. Details der privat betriebenen Schnittstellen und Installationspakete gehören zur jeweiligen Testinstanz.

### Typische Fehler unterscheiden

| Beobachtung | Erster Prüfpunkt |
| --- | --- |
| Die Website ist erreichbar, ein App-Bereich lädt nicht. | Prüfe, ob du die Projektseite oder die Weboberfläche der Testinstanz geöffnet hast. Dann Konto und erreichbaren Dienst prüfen. |
| Android und Browser sehen unterschiedlich aus. | Beide Versionsstände vergleichen. Anschließend den einzelnen Vorgang mit demselben Testkonto wiederholen. |
| Ein Termin erscheint bei A und fehlt bei B. | Gemeinsamen Kalender, Berechtigung und aktiven Filter von B prüfen. |
| Bei einem Kontakt fehlt der Standort. | Zustimmung, Freigabe, letzte Aktualisierung und Android-Berechtigung einzeln prüfen. |
| Der KI-Chat öffnet sich, beim Senden passiert nichts. | Sichtbarkeit der Chatliste von der Anfrage an den angebundenen Dienst trennen. Erwartete Antwort und Oberfläche separat prüfen. |
| Die Medienliste lädt, die Wiedergabe beginnt nicht. | Erreichbarkeit, ein rechtmäßig verfügbares Testmedium und tatsächlichen Wiedergabestart separat prüfen. |

<a name="durchlauf"></a>

## Ein kompletter Durchlauf mit zwei Testkonten

Lege in einer eingerichteten Testinstanz zwei Testkonten **A** und **B** an. Plane ein Picknick mit erfundenen Daten. Halte pro Schritt fest, welche App- oder Webversion geöffnet war, mit welchem Konto du gearbeitet hast und was du gesehen hast. Starte mit Android und wiederhole anschließend nur die in deiner Webfassung verfügbaren Schritte im Browser.

[Start, Chat und Kalender](Rundgang-1.svg) · [Jellyfin, KI-Chat und Bereiche](Rundgang-2.svg) · [Standort, Aufgaben und Einkauf](Rundgang-3.svg)

Die verlinkten Illustrationen verwenden Beispieldaten. Die Originalbilder weiter oben zeigen drei einzelne Projektansichten.

| Schritt | Wo du anfängst | Erwartete Beobachtung |
| --- | --- | --- |
| 1. Den Tag überblicken | **Start** · Tagesübersicht und, falls vorhanden, Wetter und Favoriten | Ein Favorit öffnet den passenden Bereich. Wetter und Kalender lassen sich getrennt prüfen. |
| 2. Den Treffpunkt abstimmen | **Chat** · A sendet „Treffen am Eingang“ an B | B sieht die Nachricht im richtigen Chat. Teste danach Bild, Sprache und Anruf einzeln, sofern verfügbar. |
| 3. Gemeinsamen Termin anlegen | **Kalender** · A trägt „Picknick im Testpark“ für Samstag um 14 Uhr ein | B sieht den Termin mit derselben Uhrzeit, wenn der ausgewählte Kalender freigegeben ist. |
| 4. Die Vorbereitung verteilen | **Bereiche → Aufgaben** · B übernimmt „Decke einpacken“ | Die Aufgabe wechselt je nach Fassung ihren Status. A prüft die Änderung nach Aktualisierung. |
| 5. Einkäufe abhaken | **Bereiche → Einkauf** · B hakt Wasser ab | A sieht, dass Wasser erledigt ist. Andere Einträge behalten ihren Status. |
| 6. Persönliche Unterhaltung prüfen | **KI-Chat** · A erstellt eine Unterhaltung mit einem neutralen Testtext | B sieht die Unterhaltung in seinem Konto nicht. Bei einem Fehler Chatliste, Kontozuordnung und Antwortdienst getrennt prüfen. |
| 7. Standortfreigabe prüfen | **Standortfunktion** · Mit ausgeschalteter Freigabe beginnen | B empfängt vor Freigabe keine neue Position. Nach einem optionalen Test mit zwei eigenen Geräten dieselbe Prüfung nach Widerruf wiederholen. |
| 8. Wiedergabe prüfen | **Jellyfin** · Ein eigenes Testvideo auswählen | Die Bibliothek lädt. Bild und Ton funktionieren bei der Wiedergabe. |

### Befunde festhalten

Notiere jeden Schritt als **bestanden**, **abweichend** oder **in dieser Fassung nicht verfügbar**. Schreibe bei einer Abweichung auf, ob sie beim Öffnen, beim Speichern oder erst auf dem zweiten Gerät auftritt. Beispiel für einen Befund: „Android zeigt den Termin nach dem Speichern. Im Browser war ein anderer Kalenderfilter aktiv.“ Lösche anschließend die eigens angelegten Testeinträge und ziehe eine eventuell erteilte Standortfreigabe zurück.

<a name="nachbauen"></a>

## Den veröffentlichten Teil nachbauen

1. Lade das Repository als ZIP herunter und entpacke es. Öffne das Terminal in dem Ordner, der die Datei [wochenplan.mjs](wochenplan.mjs) enthält.
2. Öffne den [Schnellstart](Nachbau.md) und führe zuerst die sechs Modultests aus. Das [Dreitagesbeispiel](Praxis.md) zeigt danach, wie man Rezeptmengen, Haltbarkeit, Packungsgrößen und Budget zusammen prüft.
3. Verändere eine Eingabe in deiner Arbeitskopie. Senke das Budget aus dem Workshop auf 304 Cent. Erwartet werden zwei geplante Tage und ein offener Mittwoch. Der bestätigte Stand mit 305 Cent plant alle drei Tage.
4. Halte getrennt fest, ob du das Rechenmodul, eine Browseransicht oder ein echtes Gerät geprüft hast. Für Berichte aus der App genügen Version, Bereich, Testschritt, Sollwert und anonymisierter Befund.

[Zur Projektübersicht](README.md) · [Zur Anleitung für die Wochenplanung](Praxis.md)
