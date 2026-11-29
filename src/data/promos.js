export const PROMOS = {
  DASH10: { code: 'DASH10', type: 'percent', value: 10 },
  FREESHIP: { code: 'FREESHIP', type: 'shipping', value: 0 },
}

export function findPromo(rawCode) {
  const code = String(rawCode ?? '').trim().toUpperCase()
  return PROMOS[code] ?? null
}
