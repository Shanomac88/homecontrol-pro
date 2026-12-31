# HomeControl · Den originalen Wochenplaner ausführen und prüfen

Dieser Leitfaden verwendet [wochenplan.mjs](wochenplan.mjs) und [wochenplan.test.mjs](wochenplan.test.mjs) aus dem Entwicklungsstand für die automatische Essensplanung. Alle Zahlen im ersten Versuch stammen aus dem mitgelieferten Test „Gleiche Vergleichsmenge trotz einseitiger und fehlender Preise“.

**Am Ende kannst du nachvollziehen**, warum die Kombination beider Märkte 2,90 € kostet, wieso 3,40 € an bekannten Einkaufskosten entstehen und weshalb das Budget trotzdem unbestätigt bleibt.

[Vorbereitung](#vorbereitung) · [Berechnung](#berechnung) · [Kontrollwerte](#kontrollwerte) · [Vorräte](#vorraete) · [Algorithmus](#algorithmus) · [Fehlersuche](#fehlersuche)

<a name="vorbereitung"></a>

## 1. Projekt holen und Ausgangszustand prüfen

Installiere [Node.js](https://nodejs.org/en/download) in der Version 24 und optional Git. Öffne ein Terminal in einem neuen Arbeitsordner. Entweder auf GitHub **Code → Download ZIP** wählen, das ZIP entpacken und im entpackten Ordner ein Terminal öffnen oder die folgenden zwei Befehle verwenden.

```sh
git clone https://github.com/Shanomac88/homecontrol-pro.git
cd homecontrol-pro
```

Im Projektordner ausführen.

```sh
node --version
node --test wochenplan.test.mjs
```

**Erwartung** · Sechs Tests bestanden, kein Fehler. Die Tests verwenden ausschließlich die Node.js-Standardbibliothek. Die Dateien müssen im selben Ordner liegen. Es gibt keinen Installationsschritt mit npm und keinen laufenden Webdienst.

<a name="berechnung"></a>

## 2. Den Preisvergleich selbst aufrufen

Öffne die mitgelieferte Datei [mein-plan.mjs](mein-plan.mjs). Du kannst sie direkt ausführen. Für eigene Versuche kopiere sie unter einem neuen Namen. Die Datei ruft die unveränderte Funktion `previewWeek` auf. Markt A und B und die Preise sind Testwerte.

```js
import { previewWeek } from './wochenplan.mjs'

const tag = '2027-01-04'
const angebot = (product, market, size, cents) => ({
  product, market, size, cents, unit: 'g', from: tag, to: tag
})

const eingabe = {
  shoppingDay: tag,
  days: [tag],
  people: 2,
  budgetCents: 2000,
  markets: ['A', 'B'],
  recipes: [{
    id: 'Reis',
    servings: 2,
    ingredients: ['Reis', 'Mehl', 'Salz', 'Zucker'].map(product =>
      ({ product, quantity: 300, unit: 'g' }))
  }],
  offers: [
    angebot('Reis', 'A', 200, 100),
    angebot('Reis', 'B', 500, 230),
    angebot('Mehl', 'A', 500, 150),
    angebot('Mehl', 'B', 300, 90),
    angebot('Salz', 'B', 500, 50)
  ]
}

const ergebnis = previewWeek(eingabe)
console.log(JSON.stringify(ergebnis, null, 2))
```

Starte die Berechnung mit `node mein-plan.mjs`. Das Ergebnis enthält `meals` für die Tagesauswahl, `basket` für die fehlenden Waren und `budgetVerified` für die Budgetprüfung. Die absichtlich einheitlichen Mengen prüfen die Rechenlogik und sind keine Rezeptempfehlung.

<a name="kontrollwerte"></a>

## 3. Ausgabe von Hand nachrechnen

Für jedes Angebot teilt das Modul die fehlende Menge durch die Packungsgröße und rundet auf die nächste ganze Packung auf. Erst dann multipliziert es mit dem Packungspreis.

| Zutat | Fehlmenge | Markt A | Markt B | Günstigster bekannter Einkauf |
| --- | ---: | ---: | ---: | ---: |
| Reis | 300 g | 2 × 100 ct | 1 × 230 ct | 200 ct |
| Mehl | 300 g | 1 × 150 ct | 1 × 90 ct | 90 ct |
| Salz | 300 g | kein Preis | 1 × 50 ct | 50 ct |
| Zucker | 300 g | kein Preis | kein Preis | offen |

Nur Reis und Mehl sind auf beiden Seiten vergleichbar. Die Zeilen für Salz und Zucker bleiben sichtbar, beeinflussen aber den direkten Vergleich nicht.

| Feld | Sollwert | Bedeutung |
| --- | ---: | --- |
| `basket.comparison.comparable` | 2 | Anzahl der beidseitig bepreisten Zutaten |
| `basket.comparison.markets.A` | 350 | 200 + 150 Cent |
| `basket.comparison.markets.B` | 320 | 230 + 90 Cent |
| `basket.comparison.combined` | 290 | Reis von A und Mehl von B |
| `basket.comparison.savings` | 30 | 320 − 290 Cent |
| `basket.knownCents` | 340 | einschließlich 50 Cent für Salz |
| `basket.complete` | false | Preis für Zucker fehlt |
| `budgetVerified` | false | der gesamte Einkauf ist noch nicht bepreist |

<a name="vorraete"></a>

## 4. Vorräte und Haltbarkeit einbeziehen

Setze im Beispiel direkt **vor** `const ergebnis = previewWeek(eingabe)` die folgende Zeile ein.

```js
eingabe.stock = [{ product: 'Zucker', unit: 'g', quantity: 300, until: tag }]
```

Erneut starten. Der vorhandene Zucker reicht für diesen Tag. Die bekannten Kosten bleiben 340 Cent. `basket.complete` und `budgetVerified` sind jetzt beide wahr. Setze das Ablaufdatum danach auf `'2027-01-03'`. Der Vorrat ist vor dem Essen abgelaufen. Zucker fehlt wieder und das Budget ist offen.

Für den Mehrtagestest in der Testdatei den ersten Test lesen. Vier Personen brauchen an zwei Tagen je 600 g Reis. Von 1.200 g Bedarf werden zusammen 950 g Vorrat abgezogen. Es fehlen **250 g**. Die zuerst ablaufende Lieferung wird zuerst verbraucht. Die ursprüngliche Eingabe bleibt erhalten.

<a name="algorithmus"></a>

## 5. Wie die Tagesauswahl funktioniert

- `days` enthält ein bis sieben aufsteigend sortierte Tage ab dem Einkaufstag. Die Datumsangaben verwenden `JJJJ-MM-TT`. `people` ist eine positive ganze Zahl, `budgetCents` ein nicht negativer ganzzahliger Centbetrag.
- `recipes` enthält Kennung, Portionen und Zutaten. Ein Produkt verwendet überall dieselbe Einheit aus `g`, `ml` oder `pcs`. `excluded` filtert Zutaten, `preferred` enthält bevorzugte Rezeptkennungen.
- Das Modul betrachtet genau zwei Märkte. Für Angebote zählt die Gültigkeit am Einkaufstag, für Vorräte die Haltbarkeit am jeweiligen Essenstag. Bereits eingeplante Mengen stehen am Folgetag nicht erneut zur Verfügung.
- Pro Tag fällt eine lokale Entscheidung. Zuerst werden Kandidaten über dem bekannten Budget ausgeschlossen. Danach zählen vollständige Preise, bald ablaufende Vorräte, Abwechslung, Vorlieben und bekannte Kosten. Der Algorithmus garantiert kein globales Wochenoptimum.
- Falls kein Kandidat passt, bleibt der Tag offen. Auch bei einer fehlenden Preisangabe kann ein Vorschlag erscheinen. Eine Budgetbestätigung verlangt vollständige Preise und eine Belegung aller Tage.

<a name="fehlersuche"></a>

## 6. Fehler eingrenzen und Änderungen zurücknehmen

| Beobachtung | Kontrolle |
| --- | --- |
| Modul nicht gefunden | Schreibweise, Dateiendung und gemeinsamer Ordner beider Dateien |
| Produkt oder Einheit prüfen | Dasselbe Produkt darf nicht gleichzeitig in g und ml vorkommen |
| Tage prüfen | Reihenfolge, doppelte Tage und Einkaufstag |
| Kein Vergleich | Für mindestens ein fehlendes Produkt müssen beide Märkte gültige Angebote liefern |
| Ein Tag hat keine Rezept-ID | Ausschlüsse und verbleibendes Budget prüfen |

Die acht Werte aus Schritt 3 nach jeder Änderung erneut vergleichen. Zum Rückbau die eigene Kopie aus dem Projektordner nehmen und die mitgelieferte Beispieldatei unverändert lassen. `node --test wochenplan.test.mjs` prüft weiterhin den unveränderten Originalstand. Die Funktion speichert weder Vorratsänderungen noch Preise und spricht keine privaten HomeControl-Dienste an.

[Zur Projektübersicht](README.md)
