import test from 'node:test'
import assert from 'node:assert/strict'
import { previewWeek } from './wochenplan.mjs'

const first = '2027-01-04'
const second = '2027-01-05'
const ingredient = (product, quantity = 300) => ({ product, quantity, unit: 'g' })
const recipe = (...products) => ({ id: products[0], servings: 2, ingredients: products.map(p => ingredient(p)) })
const offer = (product, market, size, cents) => ({ product, market, size, cents, unit: 'g', from: first, to: first })
const plan = overrides => previewWeek({
  shoppingDay: first, days: [first], people: 2, markets: ['A', 'B'],
  recipes: [recipe('Reis')], budgetCents: 2000, ...overrides
})

test('Portionen skalieren, älteste Lieferung zuerst, Eingabe bleibt erhalten', () => {
  const stock = [ingredient('Reis', 650), { ...ingredient('Reis'), until: first }]
  const result = plan({ days: [first, second], people: 4, stock })
  assert.equal(result.basket.items[0].quantity, 250)
  assert.equal(stock[0].quantity, 650)
})

test('Gleiche Vergleichsmenge trotz einseitiger und fehlender Preise', () => {
  const { basket, budgetVerified } = plan({
    recipes: [recipe('Reis', 'Mehl', 'Salz', 'Zucker')],
    offers: [offer('Reis','A',200,100), offer('Reis','B',500,230),
      offer('Mehl','A',500,150), offer('Mehl','B',300,90), offer('Salz','B',500,50)]
  })
  assert.deepEqual(basket.comparison, { comparable: 2, markets: { A: 350, B: 320 }, combined: 290, savings: 30 })
  assert.equal(basket.knownCents, 340)
  assert.equal(basket.items[3].best, null)
  assert.equal(budgetVerified, false)
})

test('Abgelaufene Angebote und Vorräte nicht einplanen', () => {
  const result = plan({ shoppingDay: second, days: [second],
    stock: [{ ...ingredient('Reis'), until: first }], offers: [offer('Reis','A',500,100)] })
  assert.equal(result.basket.comparison, null)
  assert.equal(result.basket.items[0].best, null)
})

test('Ausschluss vor MHD und Vorlieben', () => {
  const result = plan({ recipes: [recipe('Reis'), recipe('Mehl'), recipe('Salz')],
    stock: [ingredient('Reis'), { ...ingredient('Mehl'), until: first }, ingredient('Salz')],
    preferred: ['Reis'], excluded: ['Salz'] })
  assert.equal(result.meals[0].id, 'Mehl')
  assert.equal(plan({ excluded: ['Reis'] }).meals[0].id, null)
})

test('Eine Packung für zwei Tage, Budgetgrenze und offene Tage', () => {
  const input = { days: [first, second], budgetCents: 100, offers: [offer('Reis','A',600,100)] }
  assert.equal(plan(input).budgetVerified, true)
  assert.equal(plan(input).basket.knownCents, 100)
  assert.equal(plan({ ...input, budgetCents: 99 }).budgetVerified, false)
})

test('Uneindeutige Einheiten und doppelte Tage ablehnen', () => {
  assert.throws(() => plan({ stock: [{ ...ingredient('Reis'), unit: 'ml' }] }), RangeError)
  assert.throws(() => plan({ days: [first, first] }), RangeError)
})
