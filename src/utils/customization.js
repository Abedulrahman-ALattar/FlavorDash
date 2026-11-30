import { extraOptions, sizeOptions } from '../data/menuData'

const SIZE_IDS = new Set(sizeOptions.map((option) => option.id))
const EXTRA_IDS = new Set(extraOptions.map((option) => option.id))
const DEFAULT_SIZE = 'regular'

export function normalizeSize(size) {
  return SIZE_IDS.has(size) ? size : DEFAULT_SIZE
}

export function normalizeExtras(extras) {
  if (!Array.isArray(extras)) return []
  return [...new Set(extras.filter((id) => EXTRA_IDS.has(id)))].sort()
}

export function normalizeOptions(options = {}) {
  return {
    size: normalizeSize(options?.size),
    extras: normalizeExtras(options?.extras),
  }
}

export function customizationId(options = {}) {
  const { size, extras } = normalizeOptions(options)
  return `${size}--${extras.length ? extras.join('+') : 'no-extras'}`
}

export function normalizeCustomNote(note) {
  return String(note ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80)
}

export function lineIdFor(dishId, note, options) {
  const custom = customizationId(options)
  const normalizedNote = normalizeCustomNote(note).toLowerCase()
  const segments = [dishId]

  if (custom !== 'regular--no-extras') segments.push(custom)
  if (normalizedNote) segments.push(normalizedNote)

  return segments.join('::')
}

export function optionDelta(options = {}) {
  const { size, extras } = normalizeOptions(options)
  const sizeDelta = sizeOptions.find((option) => option.id === size)?.delta ?? 0
  const extrasDelta = extras.reduce(
    (sum, id) => sum + (extraOptions.find((option) => option.id === id)?.delta ?? 0),
    0,
  )
  return sizeDelta + extrasDelta
}

export function unitPriceFor(dish, options) {
  return (Number(dish?.price) || 0) + optionDelta(options)
}
