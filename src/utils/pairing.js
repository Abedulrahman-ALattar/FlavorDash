import { dishes } from '../data/menuData'

const DRINK_IDS = new Set(['pomegranate-spritz', 'maple-cold-brew'])

const PAIRING_META = {
  'pomegranate-spritz': {
    bestFor: 'spicy',
    note: {
      en: 'Bright fizz to cool the heat.',
      ar: 'فقاعات منعشة تُخفّف الحرارة.',
    },
  },
  'maple-cold-brew': {
    bestFor: 'mild',
    note: {
      en: 'Smooth after the smoke.',
      ar: 'نعومة بعد الدخان.',
    },
  },
  'basque-cheesecake': {
    bestFor: 'mild',
    note: {
      en: 'A rich, caramel-edged finish.',
      ar: 'خاتمة غنية بحواف مكرملة.',
    },
  },
  'dark-chocolate-tart': {
    bestFor: 'mild',
    note: {
      en: 'Deep chocolate, small bite.',
      ar: 'شوكولاتة عميقة في لقمة صغيرة.',
    },
  },
  'pistachio-semifreddo': {
    bestFor: 'spicy',
    note: {
      en: 'Cool and light after the heat.',
      ar: 'بارد وخفيف بعد الحرارة.',
    },
  },
  'sticky-date-pudding': {
    bestFor: 'mild',
    note: {
      en: 'Warm, sticky comfort.',
      ar: 'دفء حلو ولزج.',
    },
  },
}

function isDrink(dish) {
  return Boolean(dish) && DRINK_IDS.has(dish.id)
}

function isDessert(dish) {
  return dish?.category === 'desserts'
}

export function suggestPairings(cartLines = [], limit = 2) {
  if (!Array.isArray(cartLines) || cartLines.length === 0) return []

  const safeLimit = Math.max(0, Math.trunc(limit) || 0)
  if (safeLimit === 0) return []

  const inCart = new Set(
    cartLines
      .map((line) => line?.dishId ?? line?.dish?.id)
      .filter(Boolean),
  )
  const missingDrink = !cartLines.some((line) => isDrink(line?.dish))
  const missingDessert = !cartLines.some((line) => isDessert(line?.dish))
  const slots = []

  if (missingDrink) slots.push('drink')
  if (missingDessert) slots.push('dessert')
  if (slots.length === 0) return []

  const mood =
    !missingDessert || cartLines.some((line) => (line?.dish?.spicy ?? 0) >= 2)
      ? 'spicy'
      : 'mild'

  const rank = (dish) => {
    const meta = PAIRING_META[dish.id]
    let score = meta?.bestFor === mood ? 10 : 0
    if (dish.tags?.includes('signature')) score += 3
    if (dish.tags?.includes('best-seller')) score += 2
    return score
  }

  const suggestions = []

  for (const slot of slots) {
    const matches = slot === 'drink' ? isDrink : isDessert
    const best = dishes
      .filter((dish) => matches(dish) && !inCart.has(dish.id))
      .sort((a, b) => rank(b) - rank(a))[0]

    if (best) {
      suggestions.push({
        ...best,
        pairingNote: PAIRING_META[best.id]?.note ?? { en: '', ar: '' },
      })
    }
  }

  return suggestions.slice(0, safeLimit)
}
