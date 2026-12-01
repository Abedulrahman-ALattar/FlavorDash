import { describe, expect, it } from 'vitest'
import { dishes } from '../data/menuData'
import {
  countByCategory,
  filterDishes,
  normalizeText,
  searchDishes,
  sortDishes,
} from './search'

describe('normalizeText', () => {
  it('strips Arabic diacritics and tatweel', () => {
    expect(normalizeText('اللَّحْمَـــة')).toBe('اللحمه')
  })

  it('normalizes alef, ya, and ta marbuta variants', () => {
    expect(normalizeText('أكلة')).toBe('اكله')
    expect(normalizeText('مصطفى')).toBe('مصطفي')
    expect(normalizeText('شوربة')).toBe('شوربه')
  })

  it('collapses whitespace and lowercases Latin text', () => {
    expect(normalizeText('  Smoked   BRISKET ')).toBe('smoked brisket')
  })
})

describe('searchDishes', () => {
  it('matches English names and descriptions', () => {
    expect(searchDishes(dishes, 'ribeye').map((dish) => dish.id)).toEqual([
      'blackened-ribeye',
    ])
    expect(searchDishes(dishes, 'smoked salt').map((dish) => dish.id)).toContain(
      'ember-fries',
    )
  })

  it('matches Arabic queries with or without diacritics', () => {
    const withDiacritics = searchDishes(dishes, 'لَحْم')
    const plain = searchDishes(dishes, 'لحم')
    expect(withDiacritics.length).toBeGreaterThan(0)
    expect(withDiacritics.map((dish) => dish.id)).toEqual(
      plain.map((dish) => dish.id),
    )
  })

  it('matches across both languages and tags', () => {
    expect(searchDishes(dishes, 'vegan').length).toBeGreaterThan(0)
    expect(searchDishes(dishes, 'حار').length).toBeGreaterThan(0)
    expect(searchDishes(dishes, 'best seller').length).toBeGreaterThan(0)
  })

  it('returns everything for an empty query', () => {
    expect(searchDishes(dishes, '   ')).toHaveLength(dishes.length)
  })
})

describe('filterDishes', () => {
  it('filters by category', () => {
    const desserts = filterDishes(dishes, { category: 'desserts' })
    expect(desserts).toHaveLength(4)
    expect(desserts.every((dish) => dish.category === 'desserts')).toBe(true)
  })

  it('filters the split burger and drink categories', () => {
    expect(filterDishes(dishes, { category: 'burgers' })).toHaveLength(3)
    expect(filterDishes(dishes, { category: 'drinks' })).toHaveLength(2)
  })

  it('filters by dietary tags', () => {
    const vegan = filterDishes(dishes, { diets: ['vegan'] })
    expect(vegan.length).toBeGreaterThan(0)
    expect(vegan.every((dish) => dish.diet.includes('vegan'))).toBe(true)
  })

  it('filters spicy dishes', () => {
    const spicy = filterDishes(dishes, { diets: ['spicy'] })
    expect(spicy.length).toBeGreaterThan(0)
    expect(spicy.every((dish) => dish.spicy > 0)).toBe(true)
  })

  it('filters chef picks and combines them with other filters', () => {
    const picks = filterDishes(dishes, { diets: ['chef-pick'] })
    expect(picks.length).toBeGreaterThan(0)
    expect(picks.every((dish) => dish.tags.includes('signature'))).toBe(true)

    const spicyPicks = filterDishes(dishes, {
      diets: ['chef-pick', 'spicy'],
    })
    expect(
      spicyPicks.every(
        (dish) => dish.tags.includes('signature') && dish.spicy > 0,
      ),
    ).toBe(true)
  })

  it('combines saved dishes with search', () => {
    const result = filterDishes(dishes, {
      favorites: ['ember-double', 'dark-chocolate-tart'],
      savedOnly: true,
      query: 'chocolate',
    })
    expect(result.map((dish) => dish.id)).toEqual(['dark-chocolate-tart'])
  })

  it('requires every selected dietary filter', () => {
    const result = filterDishes(dishes, { diets: ['vegan', 'gluten-free'] })
    expect(result.length).toBeGreaterThan(0)
    expect(
      result.every(
        (dish) => dish.diet.includes('vegan') && dish.diet.includes('gluten-free'),
      ),
    ).toBe(true)
  })
})

describe('sortDishes', () => {
  it('preserves the featured order without mutating the input', () => {
    const sorted = sortDishes(dishes, 'featured')
    expect(sorted.map((dish) => dish.id)).toEqual(dishes.map((dish) => dish.id))
    expect(sorted).not.toBe(dishes)
  })

  it('sorts by price in both directions', () => {
    const ascending = sortDishes(dishes, 'price-asc').map((dish) => dish.price)
    const descending = sortDishes(dishes, 'price-desc').map((dish) => dish.price)
    expect(ascending).toEqual([...ascending].sort((a, b) => a - b))
    expect(descending).toEqual([...descending].sort((a, b) => b - a))
  })

  it('sorts by fastest prep first', () => {
    const preps = sortDishes(dishes, 'prep-asc').map((dish) => dish.prep)
    expect(preps).toEqual([...preps].sort((a, b) => a - b))
  })

  it('sorts top-rated dishes first', () => {
    const ratings = sortDishes(dishes, 'rating-desc').map(
      (dish) => dish.rating,
    )
    expect(ratings).toEqual([...ratings].sort((a, b) => b - a))
    expect(ratings[0]).toBe(4.9)
  })

  it('uses stable tie-breakers and falls back to featured', () => {
    const menu = [
      { id: 'b', name: { en: 'Brisket' }, price: 10, prep: 15 },
      { id: 'a', name: { en: 'Apple' }, price: 10, prep: 15 },
      { id: 'c', name: { en: 'Cheap' }, price: 8, prep: 15 },
    ]
    expect(sortDishes(menu, 'price-asc').map((dish) => dish.id)).toEqual([
      'c',
      'a',
      'b',
    ])
    expect(sortDishes(menu, 'prep-asc').map((dish) => dish.id)).toEqual([
      'c',
      'b',
      'a',
    ])
    expect(sortDishes(menu, 'unknown').map((dish) => dish.id)).toEqual([
      'b',
      'a',
      'c',
    ])
  })
})

describe('countByCategory', () => {
  it('counts each category and the total', () => {
    const counts = countByCategory(dishes)
    expect(counts.all).toBe(dishes.length)
    expect(
      counts.burgers + counts.mains + counts.sides + counts.drinks + counts.desserts,
    ).toBe(dishes.length)
    expect(counts.burgers).toBe(3)
    expect(counts.drinks).toBe(2)
    expect(counts.desserts).toBe(4)
  })
})
