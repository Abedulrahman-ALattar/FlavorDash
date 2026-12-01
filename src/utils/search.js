import { dietLabels, tagLabels } from '../data/menuData'

export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/\u0640/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim()
}

function searchTextFor(dish) {
  const tagText = (dish.tags ?? [])
    .map(
      (tag) =>
        `${tagLabels[tag]?.en ?? ''} ${tagLabels[tag]?.ar ?? ''} ${String(tag).replace(/[-_]/g, ' ')}`,
    )
    .join(' ')
  const dietText = (dish.diet ?? [])
    .map((diet) => `${dietLabels[diet]?.en ?? ''} ${dietLabels[diet]?.ar ?? ''}`)
    .join(' ')
  const spicyText = dish.spicy > 0 ? 'spicy حار' : ''

  return normalizeText(
    [
      dish.name?.en,
      dish.name?.ar,
      dish.description?.en,
      dish.description?.ar,
      tagText,
      dietText,
      spicyText,
      dish.category,
    ].join(' '),
  )
}

export function searchDishes(dishes, query) {
  const normalizedQuery = normalizeText(query)
  if (!normalizedQuery) return dishes
  return dishes.filter((dish) => searchTextFor(dish).includes(normalizedQuery))
}

export function filterDishes(
  dishes,
  { category = 'all', diets = [], savedOnly = false, favorites = [], query = '' },
) {
  let result = dishes

  if (category !== 'all') {
    result = result.filter((dish) => dish.category === category)
  }

  if (savedOnly) {
    result = result.filter((dish) => favorites.includes(dish.id))
  }

  if (diets.length > 0) {
    result = result.filter((dish) =>
      diets.every((filter) => {
        if (filter === 'spicy') return dish.spicy > 0
        if (filter === 'chef-pick') return dish.tags.includes('signature')
        return dish.diet.includes(filter)
      }),
    )
  }

  return searchDishes(result, query)
}

export function sortDishes(dishes, sort = 'featured') {
  const items = [...dishes]

  switch (sort) {
    case 'price-asc':
      return items.sort(
        (a, b) => a.price - b.price || a.name.en.localeCompare(b.name.en),
      )
    case 'price-desc':
      return items.sort(
        (a, b) => b.price - a.price || a.name.en.localeCompare(b.name.en),
      )
    case 'rating-desc':
      return items.sort(
        (a, b) =>
          (b.rating ?? 0) - (a.rating ?? 0) ||
          (a.price ?? 0) - (b.price ?? 0) ||
          a.name.en.localeCompare(b.name.en),
      )
    case 'prep-asc':
      return items.sort(
        (a, b) => a.prep - b.prep || a.price - b.price,
      )
    default:
      return items
  }
}

export function countByCategory(dishes) {
  return dishes.reduce(
    (counts, dish) => {
      counts.all += 1
      counts[dish.category] = (counts[dish.category] ?? 0) + 1
      return counts
    },
    { all: 0 },
  )
}
