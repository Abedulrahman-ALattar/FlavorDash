import { describe, expect, it } from 'vitest'
import {
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  calculateTotals,
} from './pricing'

const burger = { price: 16.5, qty: 1 }

describe('calculateTotals', () => {
  it('returns zeros for an empty cart', () => {
    const totals = calculateTotals([], null, 'delivery')
    expect(totals.subtotal).toBe(0)
    expect(totals.deliveryFee).toBe(0)
    expect(totals.tax).toBe(0)
    expect(totals.total).toBe(0)
  })

  it('adds delivery and tax below the free-delivery threshold', () => {
    const totals = calculateTotals([burger], null, 'delivery')
    expect(totals.subtotal).toBe(16.5)
    expect(totals.deliveryFee).toBe(DELIVERY_FEE)
    expect(totals.tax).toBe(1.44)
    expect(totals.total).toBe(21.93)
  })

  it('waives delivery at the threshold', () => {
    const totals = calculateTotals(
      [{ price: FREE_DELIVERY_THRESHOLD, qty: 1 }],
      null,
      'delivery',
    )
    expect(totals.deliveryFee).toBe(0)
    expect(totals.freeDelivery).toBe(true)
  })

  it('never charges delivery for pickup', () => {
    const totals = calculateTotals([burger], null, 'pickup')
    expect(totals.deliveryFee).toBe(0)
    expect(totals.total).toBe(17.94)
  })

  it('applies a percentage promo before tax', () => {
    const totals = calculateTotals(
      [{ price: 20, qty: 2 }],
      { code: 'DASH10', type: 'percent', value: 10 },
      'delivery',
    )
    expect(totals.subtotal).toBe(40)
    expect(totals.discount).toBe(4)
    expect(totals.tax).toBe(3.15)
    expect(totals.deliveryFee).toBe(DELIVERY_FEE)
    expect(totals.total).toBe(43.14)
  })

  it('applies a shipping promo only to delivery', () => {
    const delivery = calculateTotals(
      [burger],
      { code: 'FREESHIP', type: 'shipping', value: 0 },
      'delivery',
    )
    expect(delivery.deliveryFee).toBe(0)
    expect(delivery.freeShipping).toBe(true)

    const pickup = calculateTotals(
      [burger],
      { code: 'FREESHIP', type: 'shipping', value: 0 },
      'pickup',
    )
    expect(pickup.deliveryFee).toBe(0)
    expect(pickup.freeShipping).toBe(false)
  })

  it('reports the amount left for free delivery', () => {
    const totals = calculateTotals([burger], null, 'delivery')
    expect(totals.amountToFreeDelivery).toBe(28.5)
  })

  it('rounds money to cents', () => {
    const totals = calculateTotals([{ price: 6.5, qty: 3 }], null, 'delivery')
    expect(totals.tax).toBe(1.71)
    expect(totals.total).toBe(25.2)
  })
})
