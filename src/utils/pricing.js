export const DELIVERY_FEE = 3.99
export const FREE_DELIVERY_THRESHOLD = 45
export const TAX_RATE = 0.0875

function round(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function calculateTotals(lines, promo, mode = 'delivery') {
  const subtotal = round(
    lines.reduce(
      (sum, line) => sum + (Number(line.price) || 0) * (Number(line.qty) || 0),
      0,
    ),
  )

  let discount = 0
  let freeShipping = false

  if (promo?.type === 'percent') {
    discount = round(subtotal * (Number(promo.value) || 0) / 100)
  }

  if (promo?.type === 'shipping' && mode === 'delivery') {
    freeShipping = true
  }

  const taxable = Math.max(0, subtotal - discount)
  const tax = round(taxable * TAX_RATE)
  const deliveryFee =
    mode === 'pickup' ||
    subtotal === 0 ||
    freeShipping ||
    subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : DELIVERY_FEE

  const total = round(taxable + tax + deliveryFee)

  return {
    subtotal,
    discount,
    tax,
    deliveryFee,
    total,
    taxable,
    freeShipping,
    freeDelivery: mode === 'delivery' && subtotal > 0 && deliveryFee === 0,
    amountToFreeDelivery: round(
      Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal),
    ),
  }
}
