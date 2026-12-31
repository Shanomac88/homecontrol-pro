// Quantities use g, ml or pieces per product. Prices are integer cents.
// Input dates are local calendar dates. The result is a preview without writes.
function requirePositive(value) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError('Ungültige Menge')
}

function dateKey(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) ||
      new Date(value).toISOString().slice(0, 10) !== value) {
    throw new RangeError('Ungültiges Datum')
  }
  return value
}

function compareOffers(missing, offers, markets) {
  const totals = new Map(markets.map(market => [market, 0]))
  let combined = 0
  let comparable = 0
  const items = []
  for (const [product, quantity] of missing) {
    const prices = new Map()
    for (const offer of offers) {
      if (offer.product !== product) continue
      const packs = Math.ceil(quantity / offer.size)
      const cents = packs * offer.cents
      if (!Number.isSafeInteger(cents)) throw new RangeError('Ungültiger Gesamtpreis')
      if (!prices.has(offer.market) || cents < prices.get(offer.market).cents) {
        prices.set(offer.market, { market: offer.market, packs, size: offer.size, cents })
      }
    }
    const choices = [...prices.values()].sort((a, b) => a.cents - b.cents)
    const best = choices[0] ?? null
    if (prices.size === markets.length) {
      comparable++
      combined += best.cents
      for (const [market, price] of prices) totals.set(market, totals.get(market) + price.cents)
    }
    items.push({ product, quantity, choices, best })
  }
  const knownCents = items.reduce((sum, item) => sum + (item.best?.cents ?? 0), 0)
  return {
    items, knownCents, complete: items.every(item => item.best),
    comparison: comparable ? {
      comparable, markets: Object.fromEntries(totals), combined,
      savings: Math.min(...totals.values()) - combined
    } : null
  }
}

export function previewWeek({ days, shoppingDay, people, budgetCents, recipes,
  markets, offers = [], stock = [], excluded = [], preferred = [] }) {
  dateKey(shoppingDay)
  requirePositive(people)
  if (!Number.isSafeInteger(people) || !Number.isSafeInteger(budgetCents) || budgetCents < 0 ||
      days.length < 1 || days.length > 7 || markets.length !== 2 || new Set(markets).size !== 2) {
    throw new RangeError('Planungsdaten prüfen')
  }
  const units = new Map()
  function validateProduct(row) {
    if (!row.product || !['g', 'ml', 'pcs'].includes(row.unit) ||
        (units.has(row.product) && units.get(row.product) !== row.unit)) {
      throw new RangeError('Produkt oder Einheit prüfen')
    }
    units.set(row.product, row.unit)
  }
  const available = offers.filter(offer => markets.includes(offer.market) &&
    dateKey(offer.from) <= shoppingDay && dateKey(offer.to) >= shoppingDay)
  for (const offer of available) {
    validateProduct(offer)
    requirePositive(offer.size)
    if (!Number.isSafeInteger(offer.cents) || offer.cents <= 0) throw new RangeError('Preis prüfen')
  }
  let lots = stock.map(row => {
    validateProduct(row)
    if (!Number.isFinite(row.quantity) || row.quantity < 0) throw new RangeError('Bestand prüfen')
    return { ...row, until: row.until == null ? '9999-12-31' : dateKey(row.until) }
  }).sort((a, b) => a.until.localeCompare(b.until))
  const allowed = recipes.filter(recipe => recipe.ingredients.length &&
    !recipe.ingredients.some(row => excluded.includes(row.product)))
  for (const recipe of allowed) {
    requirePositive(recipe.servings)
    for (const row of recipe.ingredients) {
      validateProduct(row)
      requirePositive(row.quantity)
    }
  }

  const meals = []
  let missing = new Map()
  let basket = compareOffers(missing, available, markets)
  for (const day of days) {
    if (dateKey(day) < shoppingDay || day <= meals.at(-1)?.day) throw new RangeError('Tage prüfen')
    const candidates = allowed.map(recipe => {
      const remaining = lots.map(lot => ({ ...lot }))
      const needs = new Map(missing)
      const expiring = new Set()
      for (const ingredient of recipe.ingredients) {
        const { product } = ingredient
        let amount = Math.ceil(ingredient.quantity * people / recipe.servings)
        for (const lot of remaining) {
          if (lot.product !== product || lot.until < day || !lot.quantity || !amount) continue
          const used = Math.min(amount, lot.quantity)
          if (lot.until <= days.at(-1)) expiring.add(product)
          amount -= used
          lot.quantity -= used
        }
        if (amount > 0) needs.set(product, (needs.get(product) ?? 0) + amount)
      }
      const quote = compareOffers(needs, available, markets)
      return { recipe, remaining, needs, quote, expiring: expiring.size,
        favorite: preferred.includes(recipe.id), repeated: meals.some(m => m.id === recipe.id) }
    })
    // Greedy daily suggestions. Preserve open days when no known price fits the budget.
    const choice = candidates.filter(c => c.quote.knownCents <= budgetCents)
      .sort((a, b) => b.quote.complete - a.quote.complete || b.expiring - a.expiring ||
        a.repeated - b.repeated || b.favorite - a.favorite || a.quote.knownCents - b.quote.knownCents)[0]
    meals.push({ day, id: choice?.recipe.id ?? null })
    if (!choice) continue
    lots = choice.remaining
    missing = choice.needs
    basket = choice.quote
  }
  for (const item of basket.items) item.unit = units.get(item.product)
  return { meals, basket, budgetVerified: basket.complete && meals.every(meal => meal.id != null) }
}
