# HomeControl Pro · Einen Einkauf für drei Tage planen

Am Montag laufen 100 g Reis aus. Porridge ist das Lieblingsgericht. Für zwei Personen stehen 3,50 € zur Verfügung. Was landet auf dem Tisch und wann lohnt sich die größere Milchpackung?

Dieser Workshop führt vom ersten Start bis zum eigenen Test mit [`previewWeek`](wochenplan.mjs). Nach dem Durchlauf kannst du die Einkaufsliste für drei Tage von Hand nachrechnen und erklären, weshalb ein Budget von 3,04 € einen Tag offen lässt. Alle Preise und Zutaten dienen der Rechenübung.

**Zeitbedarf** · Rund 20 Minuten mit installiertem Node.js. Die [Kurzanleitung](Nachbau.md) erklärt das mitgelieferte Eintagesbeispiel. Hier arbeitest du anschließend mit einer eigenen Eingabedatei.

## 1. Arbeitsumgebung vorbereiten

Der öffentliche Wochenplaner ist ein JavaScript-Modul. Die Bedienung erfolgt im Texteditor und im Terminal. Die Bilder in der [Projektübersicht](README.md) zeigen weitere Oberflächen der HomeControl-App. Für diese Übung benötigst du nur die drei veröffentlichten Dateien.

| Datei | Aufgabe |
| --- | --- |
| [wochenplan.mjs](wochenplan.mjs) | Berechnet die Vorschau aus deinen Eingaben. |
| [mein-plan.mjs](mein-plan.mjs) | Gibt den mitgelieferten Preisvergleich als JSON aus. |
| [wochenplan.test.mjs](wochenplan.test.mjs) | Prüft die Berechnung mit sechs automatischen Tests. |

1. Installiere [Node.js 24](https://nodejs.org/en/download) für dein Betriebssystem. Öffne anschließend ein neues Terminal. Unter Windows eignet sich PowerShell, unter macOS oder Linux die Terminal-App.
2. Lade über **Code → Download ZIP** das [öffentliche Repository](https://github.com/Shanomac88/homecontrol-pro) herunter. Entpacke das Archiv und öffne das Terminal in dem Ordner, der `wochenplan.mjs` enthält. Mit installiertem Git kannst du stattdessen in einem frischen Arbeitsordner die folgenden beiden Befehle verwenden. [Git-Dokumentation](https://git-scm.com/docs/git-clone)

```sh
git clone https://github.com/Shanomac88/homecontrol-pro.git
cd homecontrol-pro
```

3. Prüfe Version, Tests und Beispiel in dieser Reihenfolge.

```sh
node --version
node --test wochenplan.test.mjs
node mein-plan.mjs
```

Die erste Zeile sollte `v24.` mit weiteren Versionsziffern ausgeben. Die Tests melden sechs Erfolge und null Fehler. Im JSON des Beispiels sollten `combined` den Wert 290 und `knownCents` den Wert 340 haben. Die 50 Cent Differenz entfallen auf Salz mit nur einem Marktpreis. Für Zucker fehlt jeder Preis. Deshalb bleibt `budgetVerified` auf `false`.

Nach dem Download läuft die Berechnung offline mit der Node.js-Standardbibliothek. Die Endung `.mjs` kennzeichnet ein ES-Modul. [Node.js zu ES-Modulen](https://nodejs.org/api/esm.html) · [Node.js zum Testlauf](https://nodejs.org/docs/latest-v24.x/api/test.html)

## 2. Einen eigenen Plan anlegen

**Direkt starten** · Die Datei [drei-tage.mjs](drei-tage.mjs) enthält bereits das vollständige Beispiel einschließlich der Prüfungen aus Abschnitt 6. Starte sie mit `node drei-tage.mjs`. Für die Varianten zuerst eine separate Kopie ohne den Prüfblock anlegen. Wer selbst Schritt für Schritt mitbauen möchte, geht so vor.

In einem frischen Arbeitsordner mit einer Kopie des Moduls lege **neben** `wochenplan.mjs` eine Textdatei namens `drei-tage.mjs` an. Kopiere den vollständigen Block hinein und speichere ihn als UTF-8. Die Daten sind Eingaben für das Originalmodul. Das Beispiel enthält keine eigene Preisberechnung.

```js
import { previewWeek } from './wochenplan.mjs'

const montag = '2027-01-04'
const angebot = (market, product, size, unit, cents) => ({
  market, product, size, unit, cents, from: montag, to: montag
})

const plan = {
  shoppingDay: montag,
  days: [montag, '2027-01-05', '2027-01-06'],
  people: 2,
  budgetCents: 350,
  markets: ['A', 'B'],
  preferred: ['porridge'],
  excluded: [],
  recipes: [
    {
      id: 'pfanne',
      servings: 2,
      ingredients: [
        { product: 'Reis', quantity: 160, unit: 'g' },
        { product: 'Bohnen', quantity: 240, unit: 'g' }
      ]
    },
    {
      id: 'porridge',
      servings: 2,
      ingredients: [
        { product: 'Haferflocken', quantity: 100, unit: 'g' },
        { product: 'Milch', quantity: 400, unit: 'ml' }
      ]
    }
  ],
  stock: [
    { product: 'Reis', quantity: 100, unit: 'g', until: '2027-01-12' },
    { product: 'Reis', quantity: 100, unit: 'g', until: montag }
  ],
  offers: [
    angebot('A', 'Reis', 500, 'g', 169),
    angebot('B', 'Reis', 250, 'g', 99),
    angebot('A', 'Bohnen', 240, 'g', 110),
    angebot('B', 'Bohnen', 480, 'g', 190),
    angebot('A', 'Haferflocken', 500, 'g', 90),
    angebot('B', 'Haferflocken', 200, 'g', 65),
    angebot('A', 'Milch', 1000, 'ml', 130),
    angebot('B', 'Milch', 500, 'ml', 85)
  ]
}

const ergebnis = previewWeek(plan)
console.table(ergebnis.meals)
console.log(JSON.stringify(ergebnis.basket, null, 2))
console.log('Budget bestätigt?', ergebnis.budgetVerified)
```

Starte den Plan im selben Ordner.

```sh
node drei-tage.mjs
```

Die Tabelle zeigt die drei Tage. Im JSON folgen unter `items` die fehlenden Mengen und unter `comparison` die Summen. Die letzte Zeile lautet `Budget bestätigt? true`.

## 3. Die Auswahl nachvollziehen

```mermaid
flowchart TD
    A["Montag · 200 g Reis vorhanden"] --> B["Pfanne · 160 g verbraucht"]
    B --> C["Dienstag · Porridge mit 400 ml Milch"]
    C --> D{"Mittwoch bei 350 Cent Budget"}
    D -->|"Nochmals Pfanne"| E["439 Cent · zu teuer"]
    D -->|"Nochmals Porridge"| F["800 ml Milch insgesamt"]
    F --> G["Markt A · 1 Liter für 130 Cent"]
    F --> H["Markt B · 2 kleine Packungen für 170 Cent"]
    G --> I["Gesamteinkauf · 305 Cent"]
```

*Die Menge für beide Tage bestimmt, welche Packung am günstigsten ist. Die Beträge gelten für die Übungsangebote.*

| Tag | Auswahl | Warum gerade dieses Rezept? |
| --- | --- | --- |
| Montag | `pfanne` | Von 160 g Reis kommen 100 g aus der am Montag auslaufenden Lieferung und 60 g aus der länger haltbaren. Es bleiben 40 g. Der Verbrauch des auslaufenden Vorrats hat Vorrang vor der Vorliebe. |
| Dienstag | `porridge` | Die Pfanne kam bereits vor. Porridge sorgt für Abwechslung. |
| Mittwoch | `porridge` | Ein zweites Mal Pfanne würde beim vorhandenen Rest von 40 g eine neue Reispackung erfordern. Der daraus entstehende Warenkorb mit 439 Cent übersteigt das Budget. |

Der Bedarf aus mehreren Tagen wird vor dem Runden addiert. Am Dienstag kosten 400 ml Milch bei B 85 Cent. Für beide Porridge-Tage zusammen sind es 800 ml. Jetzt ist eine große Packung bei A günstiger als zwei kleine bei B.

| Einkauf | Fehlmenge | Markt A | Markt B | Günstigster Einkauf pro Produkt |
| --- | ---: | ---: | ---: | --- |
| Bohnen | 240 g | 1 × 110 ct | 1 × 190 ct | A, 240 g |
| Haferflocken | 200 g | 1 × 90 ct | 1 × 65 ct | B, 200 g |
| Milch | 800 ml | 1 × 130 ct | 2 × 85 ct | A, 1.000 ml |
| **Summe** | | **330 ct** | **425 ct** | **305 ct** |

Die Ersparnis gegenüber dem günstigeren Einzelmarkt beträgt 25 Cent. Der verbleibende Spielraum im Budget beträgt 45 Cent. Fahrtkosten und Zeit für den zweiten Markt entscheidest du selbst.

**So liest du eine Position** · `quantity` bezeichnet die noch benötigte Menge. Unter `choices` steht je Markt das günstigste Angebot für diese Menge. `best` ist die günstigste dieser Möglichkeiten. Für die Milch stehen dort `packs: 1`, `size: 1000` und `cents: 130`. Die 200 ml Überschuss kannst du selbst in den nächsten Plan übernehmen.

## 4. Eigene Daten richtig eingeben

| Bereich | Eingaberegel |
| --- | --- |
| `shoppingDay`, `days` | Verwende gültige Kalendertage in `JJJJ-MM-TT`. Ein bis sieben unterschiedliche Tage in aufsteigender Reihenfolge, frühestens ab dem Einkaufstag. |
| `people`, `budgetCents` | Positive ganze Personenzahl, Gesamtbudget in ganzen Cent ab null. Für 12,50 € trägst du 1250 ein. |
| `recipes` | Gib jedem Rezept eine eindeutige `id`, eine positive Portionszahl `servings` und mindestens eine Zutat. Die Mengen gelten zusammen für diese Portionen. Bei drei Personen werden aus 160 g für zwei Portionen 240 g. Das Modul rundet jede skalierte Zutatenmenge auf. |
| `product`, `unit` | Schreibe den Produktnamen überall exakt gleich. Erlaubt sind `g`, `ml` und `pcs` für Stück. Rechne z. B. 1,5 Liter vorab in 1500 ml um. |
| `stock` | Eine Zeile pro Lieferung mit Bestand ab null. `until` zählt einschließlich des angegebenen Tages. Ein fehlendes Datum sortiert die Lieferung ans Ende. Die Berechnung verwendet Kopien. |
| `markets`, `offers` | Wähle genau zwei unterschiedliche Marktnamen. `size` ist die Menge einer Packung, `cents` ihr positiver ganzzahliger Preis. `from` und `to` schließen den Einkaufstag ein. Alle Angebote im Beispiel gelten nur am Montag. |
| `excluded`, `preferred` | Ausschlüsse beziehen sich auf Produktnamen, Vorlieben auf Rezept-IDs. Ein ausgeschlossenes Produkt entfernt das gesamte Rezept aus der Auswahl. |

Die Auswahl erfolgt Tag für Tag. Kandidaten mit zu hohen bekannten Kosten scheiden aus. Danach zählen der Reihe nach vollständige Preise, die Anzahl verschiedener verbrauchter Produkte mit Ablauf bis zum letzten Plantag, bisher ungenutzte Rezepte, Vorlieben und geringere bekannte Kosten. Ein früherer Tag wird bei späteren Engpässen nicht umgeplant.

Der Preisvergleich bewertet je Angebot ein Vielfaches **derselben** Packungsgröße. Er kombiniert verschiedene Produkte über beide Märkte hinweg. Gemischte Packungsgrößen für dasselbe Produkt und ein globales Wochenoptimum liegen außerhalb dieser Berechnung.

## 5. Mit Grenzfällen experimentieren

Lasse den ursprünglichen Plan stehen. Ergänze jeweils **nur eine** Variante unmittelbar vor `const ergebnis = previewWeek(plan)`. Speichere die Datei und führe `node drei-tage.mjs` erneut aus. Entferne die Änderung vor dem nächsten Versuch.

| Variante | Erwartetes Ergebnis |
| --- | --- |
| `plan.budgetCents = 305` | Alle drei Tage belegt. Genau 305 Cent, Budget bestätigt. |
| `plan.budgetCents = 304` | Mittwoch erhält `id: null`. Die beiden ersten Tage kosten 260 Cent. Alle ausgewählten Produkte haben Preise, aber die Woche ist unvollständig. |
| `plan.excluded = ['Bohnen']` | Dreimal Porridge für 345 Cent. Die Pfanne scheidet aus. |
| `plan.people = 3` | Die Pfanne benötigt am Montag zusätzlich 40 g Reis. Reis und Bohnen kosten zusammen 289 Cent. Die übrigen Tage bleiben bei 350 Cent Budget offen. |

**Preis fehlt** · Setze für einen letzten Versuch diese beiden Zeilen gemeinsam ein.

```js
plan.excluded = ['Bohnen']
plan.offers = plan.offers.filter(offer => offer.product !== 'Milch')
```

Jetzt sind alle drei Tage belegt. Die 90 Cent unter `knownCents` decken nur die Haferflocken ab. Bei Milch steht `best: null`. Deshalb sind `basket.complete` und `budgetVerified` beide falsch. Ein fehlender Preis ist keine Gratislieferung.

## 6. Eine Änderung mit einem eigenen Test absichern

Stelle zuerst das unveränderte Dreitagesbeispiel wieder her. Hänge den folgenden Block **ans Ende** von `drei-tage.mjs` an. Ein Import auf oberster Ebene ist in einer `.mjs`-Datei auch an dieser Stelle zulässig.

```js
import assert from 'node:assert/strict'

assert.deepEqual(ergebnis.meals.map(meal => meal.id), ['pfanne', 'porridge', 'porridge'])
assert.equal(ergebnis.basket.knownCents, 305)
assert.equal(ergebnis.basket.comparison.savings, 25)
assert.equal(ergebnis.budgetVerified, true)

const knapp = previewWeek({ ...plan, budgetCents: 304 })
assert.equal(knapp.meals[2].id, null)
assert.equal(knapp.basket.complete, true)
assert.equal(knapp.budgetVerified, false)
console.log('Dreitagesplan und Budgetgrenze geprüft.')
```

Führe `node drei-tage.mjs` aus. Die Schlussmeldung erscheint nur bei erfolgreichen Prüfungen. Starte danach `node --test wochenplan.test.mjs`. Der separate Projektlauf prüft weiterhin die sechs mitgelieferten Fälle.

Für die Weiterentwicklung beginne mit einem reproduzierbaren Eingabefall. In [wochenplan.mjs](wochenplan.mjs) prüft `previewWeek` die Eingaben, sortiert die Vorräte und wählt die Rezepte. `compareOffers` berechnet intern die Packungszahlen und Vergleichssummen. Wenn du das Verhalten änderst, halte die neue Erwartung in einem gezielten Test fest und lasse beide Prüfungen erneut laufen.

## 7. Fehler lokalisieren und aufräumen

| Beobachtung | Nächster Schritt |
| --- | --- |
| `node` wird nicht gefunden | Terminal nach der Installation neu öffnen und `node --version` prüfen. |
| `ERR_MODULE_NOT_FOUND` | Dateiendungen einblenden. Prüfe `drei-tage.mjs`, den gemeinsamen Ordner und den Import `./wochenplan.mjs`. |
| `Ungültiges Datum`, `Invalid time value` oder `Tage prüfen` | Kalenderdatum, führende Nullen, Reihenfolge und Einkaufstag prüfen. |
| `Produkt oder Einheit prüfen` | In Rezept, Bestand und Angeboten für ein Produkt dieselbe Einheit verwenden. |
| `comparison: null` | Prüfe, ob überhaupt etwas fehlt und mindestens ein fehlendes Produkt in beiden Märkten einen gültigen Preis hat. |
| `budgetVerified: false` | Suche erst nach `id: null` in den Tagen, dann nach `best: null` bei den Produkten. Prüfe die Gültigkeit am Einkaufstag. |
| `AssertionError` | Vergleiche Soll- und Istwert und entferne eventuell verbliebene Varianten aus Schritt 5. |

Der Prozess endet nach der Ausgabe. Eigene Eingaben bleiben in deiner Arbeitsdatei. Bewahre echte Haushaltsdaten außerhalb veröffentlichter Git-Dateien auf. Zum Rückbau genügt es, die eigene Übungsdatei aus dem Projektordner zu nehmen. Die Vorschau bucht keine Bestände ab und löst keine Bestellung aus.

[Zur Projektübersicht](README.md) · [Zum Eintagesbeispiel](Nachbau.md) · [Zum Quellcode](wochenplan.mjs)
