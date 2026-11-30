import {
  lineIdFor as buildLineId,
  normalizeOptions,
  unitPriceFor,
} from '../utils/customization'
import { dishesById } from '../data/menuData'

export const MAX_QTY = 20
export const MAX_NOTE = 80
export const MAX_ORDERS = 3

export const initialShopState = {
  cart: [],
  promo: null,
  favorites: [],
  orders: [],
  mode: 'delivery',
}

export function normalizeNote(note) {
  return String(note ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_NOTE)
}

export function lineIdFor(dishId, note, options) {
  return buildLineId(dishId, note, options)
}

function lineOptions(line) {
  if (line?.options) return normalizeOptions(line.options)
  return normalizeOptions({ size: line?.size, extras: line?.extras })
}

function addLine(cart, dishId, note, qty, options) {
  const normalizedNote = normalizeNote(note)
  const normalizedOptions = normalizeOptions(options)
  const lineId = buildLineId(dishId, normalizedNote, normalizedOptions)
  const amount = Math.max(1, Math.floor(Number(qty) || 1))
  const existing = cart.find((line) => line.lineId === lineId)

  if (existing) {
    return cart.map((line) =>
      line.lineId === lineId
        ? { ...line, qty: Math.min(MAX_QTY, line.qty + amount) }
        : line,
    )
  }

  return [
    ...cart,
    {
      lineId,
      dishId,
      qty: Math.min(MAX_QTY, amount),
      note: normalizedNote,
      options: normalizedOptions,
    },
  ]
}

export function shopReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        cart: addLine(
          state.cart,
          action.dishId,
          action.note,
          action.qty,
          action.options,
        ),
      }

    case 'SET_QTY': {
      const qty = Number(action.qty)
      if (!Number.isFinite(qty)) return state
      if (qty <= 0) {
        return {
          ...state,
          cart: state.cart.filter((line) => line.lineId !== action.lineId),
        }
      }
      return {
        ...state,
        cart: state.cart.map((line) =>
          line.lineId === action.lineId
            ? { ...line, qty: Math.min(MAX_QTY, Math.floor(qty)) }
            : line,
        ),
      }
    }

    case 'SET_NOTE': {
      const line = state.cart.find((item) => item.lineId === action.lineId)
      if (!line) return state

      const note = normalizeNote(action.note)
      const options = lineOptions(line)
      const nextLineId = buildLineId(line.dishId, note, options)

      if (nextLineId === line.lineId) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.lineId === line.lineId ? { ...item, note } : item,
          ),
        }
      }

      const target = state.cart.find(
        (item) => item.lineId === nextLineId && item.lineId !== line.lineId,
      )

      if (target) {
        return {
          ...state,
          cart: state.cart
            .filter((item) => item.lineId !== line.lineId)
            .map((item) =>
              item.lineId === nextLineId
                ? {
                    ...item,
                    qty: Math.min(MAX_QTY, item.qty + line.qty),
                  }
                : item,
            ),
        }
      }

      return {
        ...state,
        cart: state.cart.map((item) =>
          item.lineId === line.lineId
            ? { ...item, lineId: nextLineId, note, options }
            : item,
        ),
      }
    }

    case 'REMOVE_ITEM':
      return {
        ...state,
        cart: state.cart.filter((line) => line.lineId !== action.lineId),
      }

    case 'CLEAR_CART':
      return { ...state, cart: [] }

    case 'APPLY_PROMO':
      return { ...state, promo: action.promo }

    case 'REMOVE_PROMO':
      return { ...state, promo: null }

    case 'TOGGLE_FAVORITE': {
      const exists = state.favorites.includes(action.dishId)
      return {
        ...state,
        favorites: exists
          ? state.favorites.filter((id) => id !== action.dishId)
          : [...state.favorites, action.dishId],
      }
    }

    case 'SET_MODE':
      return {
        ...state,
        mode: action.mode === 'pickup' ? 'pickup' : 'delivery',
      }

    case 'COMPLETE_ORDER':
      return {
        ...state,
        cart: [],
        promo: null,
        orders: [action.order, ...state.orders].slice(0, MAX_ORDERS),
      }

    case 'REORDER': {
      const items = Array.isArray(action.items) ? action.items : []
      const cart = items.reduce(
        (current, item) =>
          addLine(
            current,
            item.dishId,
            item.note,
            item.qty,
            item.options ?? { size: item.size, extras: item.extras },
          ),
        state.cart,
      )
      return { ...state, cart }
    }

    default:
      return state
  }
}

export function unitPrice(line) {
  return unitPriceFor(dishesById[line.dishId], lineOptions(line))
}
