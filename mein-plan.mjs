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
