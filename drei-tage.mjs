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
