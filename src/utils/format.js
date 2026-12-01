const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

const ORDER_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

export function formatCurrency(value) {
  // Isolate the LTR currency value inside RTL sentences.
  return `\u2066${currencyFormatter.format(Number(value) || 0)}\u2069`
}

export function formatNumber(value, locale = 'en') {
  const tag = locale === 'ar' ? 'ar-SA-u-nu-latn' : 'en-US'
  return new Intl.NumberFormat(tag).format(Number(value) || 0)
}

export function formatDate(iso, locale = 'en') {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const tag = locale === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-US'
  return new Intl.DateTimeFormat(tag, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

export function createOrderRef() {
  let suffix = ''

  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const values = new Uint32Array(6)
    crypto.getRandomValues(values)
    suffix = Array.from(
      values,
      (value) => ORDER_ALPHABET[value % ORDER_ALPHABET.length],
    ).join('')
  } else {
    suffix = Array.from(
      { length: 6 },
      () => ORDER_ALPHABET[Math.floor(Math.random() * ORDER_ALPHABET.length)],
    ).join('')
  }

  return `FD-${suffix}`
}
