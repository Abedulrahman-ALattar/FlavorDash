import { describe, expect, it } from 'vitest'
import {
  MAX_ORDERS,
  MAX_QTY,
  initialShopState,
  shopReducer,
} from './shopReducer'

function baseState(overrides = {}) {
  return {
    ...initialShopState,
    cart: [],
    favorites: [],
    orders: [],
    ...overrides,
  }
}

describe('shopReducer cart', () => {
  it('adds an item with a generated line id', () => {
    const state = shopReducer(baseState(), {
      type: 'ADD_ITEM',
      dishId: 'ember-double',
      qty: 1,
    })
    expect(state.cart).toHaveLength(1)
    expect(state.cart[0]).toMatchObject({
      lineId: 'ember-double',
      dishId: 'ember-double',
      qty: 1,
      note: '',
    })
  })

  it('merges duplicate items without notes', () => {
    let state = shopReducer(baseState(), {
      type: 'ADD_ITEM',
      dishId: 'ember-double',
      qty: 1,
    })
    state = shopReducer(state, {
      type: 'ADD_ITEM',
      dishId: 'ember-double',
      qty: 2,
    })
    expect(state.cart).toHaveLength(1)
    expect(state.cart[0].qty).toBe(3)
  })

  it('keeps different notes on separate lines', () => {
    let state = shopReducer(baseState(), {
      type: 'ADD_ITEM',
      dishId: 'ember-double',
      note: 'No onions',
    })
    state = shopReducer(state, {
      type: 'ADD_ITEM',
      dishId: 'ember-double',
      note: 'Extra spicy',
    })
    expect(state.cart).toHaveLength(2)
    expect(state.cart.map((line) => line.note)).toEqual([
      'No onions',
      'Extra spicy',
    ])
  })

  it('keeps customized lines separate from plain lines', () => {
    let state = shopReducer(baseState(), {
      type: 'ADD_ITEM',
      dishId: 'ember-double',
    })
    state = shopReducer(state, {
      type: 'ADD_ITEM',
      dishId: 'ember-double',
      options: { size: 'large', extras: ['avocado'] },
    })
    expect(state.cart).toHaveLength(2)
    expect(state.cart[1]).toMatchObject({
      options: { size: 'large', extras: ['avocado'] },
    })
    expect(state.cart[1].lineId).toContain('large--avocado')
  })

  it('merges notes case-insensitively after normalizing whitespace', () => {
    let state = shopReducer(baseState(), {
      type: 'ADD_ITEM',
      dishId: 'ember-double',
      note: '  No   onions ',
    })
    state = shopReducer(state, {
      type: 'ADD_ITEM',
      dishId: 'ember-double',
      note: 'no onions',
    })
    expect(state.cart).toHaveLength(1)
    expect(state.cart[0].qty).toBe(2)
  })

  it('caps quantities at MAX_QTY', () => {
    let state = shopReducer(baseState(), {
      type: 'ADD_ITEM',
      dishId: 'ember-fries',
      qty: MAX_QTY,
    })
    state = shopReducer(state, {
      type: 'ADD_ITEM',
      dishId: 'ember-fries',
      qty: 5,
    })
    expect(state.cart[0].qty).toBe(MAX_QTY)
  })

  it('removes a line when quantity reaches zero', () => {
    let state = shopReducer(baseState(), {
      type: 'ADD_ITEM',
      dishId: 'ember-fries',
    })
    state = shopReducer(state, {
      type: 'SET_QTY',
      lineId: 'ember-fries',
      qty: 0,
    })
    expect(state.cart).toEqual([])
  })

  it('updates a note in place when it stays unique', () => {
    let state = shopReducer(baseState(), {
      type: 'ADD_ITEM',
      dishId: 'ember-double',
      note: 'No onions',
    })
    state = shopReducer(state, {
      type: 'SET_NOTE',
      lineId: 'ember-double::no onions',
      note: 'Sauce on the side',
    })
    expect(state.cart).toHaveLength(1)
    expect(state.cart[0]).toMatchObject({
      lineId: 'ember-double::sauce on the side',
      note: 'Sauce on the side',
    })
  })

  it('merges lines when editing a note creates a duplicate', () => {
    let state = shopReducer(baseState(), {
      type: 'ADD_ITEM',
      dishId: 'ember-double',
      note: 'No onions',
      qty: 1,
    })
    state = shopReducer(state, {
      type: 'ADD_ITEM',
      dishId: 'ember-double',
      note: 'Extra spicy',
      qty: 2,
    })
    state = shopReducer(state, {
      type: 'SET_NOTE',
      lineId: 'ember-double::extra spicy',
      note: 'No onions',
    })
    expect(state.cart).toHaveLength(1)
    expect(state.cart[0]).toMatchObject({
      lineId: 'ember-double::no onions',
      qty: 3,
    })
  })

  it('clears the cart', () => {
    let state = shopReducer(baseState(), {
      type: 'ADD_ITEM',
      dishId: 'ember-fries',
    })
    state = shopReducer(state, { type: 'CLEAR_CART' })
    expect(state.cart).toEqual([])
  })
})

describe('shopReducer shop state', () => {
  it('applies and removes a promo', () => {
    let state = shopReducer(baseState(), {
      type: 'APPLY_PROMO',
      promo: { code: 'DASH10', type: 'percent', value: 10 },
    })
    expect(state.promo.code).toBe('DASH10')
    state = shopReducer(state, { type: 'REMOVE_PROMO' })
    expect(state.promo).toBeNull()
  })

  it('toggles favorites', () => {
    let state = shopReducer(baseState(), {
      type: 'TOGGLE_FAVORITE',
      dishId: 'ember-double',
    })
    expect(state.favorites).toEqual(['ember-double'])
    state = shopReducer(state, {
      type: 'TOGGLE_FAVORITE',
      dishId: 'ember-double',
    })
    expect(state.favorites).toEqual([])
  })

  it('normalizes the fulfillment mode', () => {
    let state = shopReducer(baseState(), { type: 'SET_MODE', mode: 'pickup' })
    expect(state.mode).toBe('pickup')
    state = shopReducer(state, { type: 'SET_MODE', mode: 'teleport' })
    expect(state.mode).toBe('delivery')
  })

  it('completes an order, clears the cart, and caps history', () => {
    let state = shopReducer(
      baseState({
        cart: [{ lineId: 'ember-fries', dishId: 'ember-fries', qty: 1, note: '' }],
        promo: { code: 'DASH10', type: 'percent', value: 10 },
      }),
      { type: 'COMPLETE_ORDER', order: { ref: 'FD-1' } },
    )
    expect(state.cart).toEqual([])
    expect(state.promo).toBeNull()
    expect(state.orders).toHaveLength(1)

    for (let index = 2; index <= MAX_ORDERS + 2; index += 1) {
      state = shopReducer(state, {
        type: 'COMPLETE_ORDER',
        order: { ref: `FD-${index}` },
      })
    }
    expect(state.orders).toHaveLength(MAX_ORDERS)
    expect(state.orders[0].ref).toBe(`FD-${MAX_ORDERS + 2}`)
  })

  it('reorders items into the existing cart', () => {
    const state = shopReducer(
      baseState({
        cart: [{ lineId: 'ember-fries', dishId: 'ember-fries', qty: 1, note: '' }],
      }),
      {
        type: 'REORDER',
        items: [
          { dishId: 'ember-fries', qty: 2, note: '' },
          { dishId: 'ember-double', qty: 1, note: 'No onions' },
        ],
      },
    )
    expect(state.cart).toHaveLength(2)
    expect(state.cart[0].qty).toBe(3)
    expect(state.cart[1].note).toBe('No onions')
  })
})
