const BUDGET_MAX = 15
const DRINK_ART = new Set(['spritz', 'cold-brew'])

export const SUGGESTION_MODES = ['late-night', 'spicy', 'light', 'budget']

const hasTag = (dish, tag) => dish.tags?.includes(tag) ?? false
const hasDiet = (dish, diet) => dish.diet?.includes(diet) ?? false

const SKIP = Number.NEGATIVE_INFINITY

const SCORERS = {
  'late-night': (dish) => {
    if (!['burgers', 'mains'].includes(dish.category) || dish.prep > 20) {
      return SKIP
    }
    let score = dish.kcal
    if (hasTag(dish, 'best-seller')) score += 120
    if (hasTag(dish, 'signature')) score += 60
    return score
  },
  spicy: (dish) => {
    if (dish.spicy < 2) return SKIP
    let score = dish.spicy * 100
    if (hasTag(dish, 'best-seller')) score += 120
    if (hasTag(dish, 'new')) score += 60
    return score
  },
  light: (dish) => {
    if (
      dish.category === 'desserts' ||
      DRINK_ART.has(dish.art) ||
      dish.kcal > 400 ||
      (!hasDiet(dish, 'vegetarian') && !hasDiet(dish, 'vegan'))
    ) {
      return SKIP
    }
    return Math.max(0, dish.diet.length * 100 - dish.kcal)
  },
  budget: (dish) => {
    if (dish.category === 'desserts' || dish.price >= BUDGET_MAX) return SKIP
    let score = (BUDGET_MAX - dish.price) * 10
    if (dish.category === 'mains') score += 100
    if (hasTag(dish, 'best-seller')) score += 120
    return score
  },
}

export function suggestMeals(menu, mode, limit = 3, offset = 0) {
  const scorer = SCORERS[mode]
  if (!scorer || !Array.isArray(menu)) return []

  const safeLimit = Math.max(0, Math.trunc(limit) || 0)
  if (safeLimit === 0) return []

  const ranked = menu
    .map((dish, index) => ({ dish, index, score: scorer(dish) }))
    .filter((entry) => Number.isFinite(entry.score))
    .sort((a, b) => b.score - a.score || a.index - b.index)

  if (ranked.length === 0) return []

  const safeOffset = Number.isFinite(offset) ? Math.trunc(offset) : 0
  const start = ((safeOffset % ranked.length) + ranked.length) % ranked.length

  return Array.from({ length: Math.min(safeLimit, ranked.length) }, (_, index) =>
    ranked[(start + index) % ranked.length].dish,
  )
}
