# HomeControl Pro nachbauen · Wochenwechsel bei einem Serverfehler

**Lernziel** · Wenn sich der Essensplan für die nächste Woche nicht laden lässt, müssen Datum und angezeigte Mahlzeiten zusammenpassen. Diese kleine Webanwendung demonstriert das Verhalten der nativen Qt/QML-App mit einem lokalen HTTP-Server, zwei Beispielwochen und einer echten HTTP-503-Antwort. Die private App und ihr Backend sind für den Versuch entbehrlich.

## 1. Start in einem leeren Ordner

Installiere eine aktuelle Node.js-LTS-Version ab 22. Kopiere [demo.mjs](demo.mjs), [ansicht.mjs](ansicht.mjs) und [index.html](index.html) in dasselbe Verzeichnis. Öffne darin ein Terminal. Es werden keine zusätzlichen Pakete installiert.

```sh
node --version
node demo.mjs --test
node demo.mjs
```

Nach der Erfolgsmeldung des Tests startet der letzte Befehl den Server. Öffne `http://127.0.0.1:8787/` im Browser desselben Rechners. Der Server lauscht ausschließlich auf IPv4-Loopback. Die HTML-Datei braucht den lokalen Server für ihre API.

## 2. Den Fehler sichtbar machen

1. **Woche 1** öffnen. Notiere die Tage 4.–10. Januar und das Gericht Gemüsesuppe. Hake die Aufgabe und den Einkauf ab.
2. **Woche 2 mit Fehler laden** anklicken. Die Anfrage an `/woche/1?fehler=1` antwortet mit HTTP 503. Erwartet werden die Fehlermeldung, weiterhin Woche 1, Gemüsesuppe und beide Häkchen.
3. **Erneut versuchen** anklicken. Jetzt müssen gleichzeitig das Datum 11.–17. Januar, Ofenkartoffeln und die neuen Listen erscheinen. Die Häkchen werden beim erfolgreichen Laden zurückgesetzt.
4. Über **Woche 1** zurückkehren. Bei geöffneten Entwicklerwerkzeugen unter Netzwerk die fehlgeschlagene Anfrage und die erfolgreiche Wiederholung vergleichen. Im Terminal liefert `curl -i "http://127.0.0.1:8787/woche/1?fehler=1"` unabhängig vom Browser denselben Fehlerstatus. Unter Windows bei Bedarf `curl.exe` wählen.

## 3. So funktioniert der Nachbau

| Datei | Aufgabe | Eigene Erweiterung |
| --- | --- | --- |
| demo.mjs | Zwei Datensätze, erlaubte Pfade, Antwortcodes und Selbsttest | In Woche 2 das Gericht ändern und den Server neu starten |
| ansicht.mjs | Angefragte Woche und erfolgreich geladene Daten getrennt halten | Eine Meldung für einen fehlgeschlagenen Erstabruf prüfen |
| index.html | Bedienung, Beschriftungen und Statusausgabe | Eine weitere Karte für eine Notiz ergänzen |

`ladeWoche` ersetzt das Datenobjekt erst nach einer erfolgreichen Antwort. Bei einem Fehler bleiben die bisherigen Daten erhalten, während `ziel` auf die gewünschte Woche zeigt. Damit fragt die Wiederholung die richtige Woche ab. Die Demo hält Eingaben nur im Arbeitsspeicher. Authentifizierung, Chats, externe Kalender und Konten sind hier bewusst ausgeklammert.

## 4. Prüfen und beenden

Bei einer leeren Seite zuerst die Adresse und die Serverausgabe prüfen. Bei belegtem Port läuft eventuell schon eine Instanz. Nur die eigene Demo mit Strg+C beenden. Im Selbsttest wird automatisch ein freier Port gewählt.

Der Test prüft die HTTP-Antworten, den Datenstand nach dem Fehler, den Wiederholungsversuch und die Beschränkung der Pfade und Methoden. Die Darstellung und die Häkchen lassen sich mit Schritt 2 manuell abnehmen. Für eine native Umsetzung bleiben Gerätewechsel, Bildschirmtastatur und echte Netzwechsel eigene Prüfungen.

[Originalprojekt und Screenshots](README.md) · [Node.js](https://nodejs.org/en/download)
