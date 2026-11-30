import { describe, expect, it } from 'vitest'
import { dishes } from '../data/menuData'
import { SUGGESTION_MODES, suggestMeals } from './suggestions'

describe('suggestMeals', () => {
  it('offers three distinct dishes for every mode', () => {
    for (const mode of SUGGESTION_MODES) {
      const picks = suggestMeals(dishes, mode)
      expect(picks).toHaveLength(3)
      expect(new Set(picks.map((dish) => dish.id)).size).toBe(3)
    }
  })

  it('matches the promise of each mode', () => {
    expect(
      suggestMeals(dishes, 'late-night').every(
        (dish) =>
          ['burgers', 'mains'].includes(dish.category) && dish.prep <= 20,
      ),
    ).toBe(true)
    expect(suggestMeals(dishes, 'spicy').every((dish) => dish.spicy >= 2)).toBe(
      true,
    )
    expect(
      suggestMeals(dishes, 'light').every(
        (dish) =>
          dish.kcal <= 400 &&
          dish.category !== 'desserts' &&
          (dish.diet.includes('vegetarian') || dish.diet.includes('vegan')),
      ),
    ).toBe(true)
    expect(suggestMeals(dishes, 'budget').every((dish) => dish.price < 15)).toBe(
      true,
    )
  })

  it('is deterministic and rotates with an offset', () => {
    expect(suggestMeals(dishes, 'spicy')).toEqual(
      suggestMeals(dishes, 'spicy'),
    )
    expect(suggestMeals(dishes, 'spicy', 3, 1)).not.toEqual(
      suggestMeals(dishes, 'spicy'),
    )
  })

  it('respects the limit and the wrap-around offset', () => {
    expect(suggestMeals(dishes, 'spicy', 2)).toHaveLength(2)
    expect(suggestMeals(dishes, 'spicy', 3, 30)).toEqual(
      suggestMeals(dishes, 'spicy'),
    )
  })

  it('returns an empty list for unknown modes or empty menus', () => {
    expect(suggestMeals(dishes, 'unknown')).toEqual([])
    expect(suggestMeals([], 'spicy')).toEqual([])
    expect(suggestMeals(dishes, 'spicy', 0)).toEqual([])
  })

  it('keeps rotated picks valid for the selected mood', () => {
    for (const mode of SUGGESTION_MODES) {
      expect(suggestMeals(dishes, mode, 3, 2)).toHaveLength(3)
    }
    expect(
      suggestMeals(dishes, 'light', 3, 2).every((dish) => dish.kcal <= 400),
    ).toBe(true)
  })

  it('does not mutate the menu data', () => {
    const before = dishes.map((dish) => dish.id)
    suggestMeals(dishes, 'budget', 3, 6)
    expect(dishes.map((dish) => dish.id)).toEqual(before)
  })
})
