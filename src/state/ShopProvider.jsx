import { useCallback, useEffect, useMemo, useReducer } from 'react'
import { dishesById } from '../data/menuData'
import { findPromo } from '../data/promos'
import { normalizeOptions, unitPriceFor } from '../utils/customization'
import { calculateTotals } from '../utils/pricing'
import { readStorage, writeStorage } from '../utils/storage'
import { ShopContext } from './shop-context'
import {
  MAX_ORDERS,
  MAX_QTY,
  initialShopState,
  lineIdFor,
  normalizeNote,
  shopReducer,
} from './shopReducer'

const SHOP_KEY = 'flavordash:v1:shop'
const DISH_IDS = new Set(Object.keys(dishesById))

function sanitizeCart(rawCart) {
  if (!Array.isArray(rawCart)) return []
  const lines = []

  for (const rawLine of rawCart) {
    if (!rawLine || typeof rawLine !== 'object') continue
    if (!DISH_IDS.has(rawLine.dishId)) continue

    const qty = Math.min(
      MAX_QTY,
      Math.max(1, Math.floor(Number(rawLine.qty) || 0)),
    )
    if (!qty) continue

    const note = normalizeNote(rawLine.note)
    const options = normalizeOptions(rawLine.options ?? {
      size: rawLine.size,
      extras: rawLine.extras,
    })
    const lineId = lineIdFor(rawLine.dishId, note, options)
    const existing = lines.find((line) => line.lineId === lineId)

    if (existing) {
      existing.qty = Math.min(MAX_QTY, existing.qty + qty)
    } else {
      lines.push({ lineId, dishId: rawLine.dishId, qty, note, options })
    }
  }

  return lines
}

function sanitizeOrder(rawOrder) {
  if (!rawOrder || typeof rawOrder !== 'object') return null
  if (typeof rawOrder.ref !== 'string' || !Array.isArray(rawOrder.items)) {
    return null
  }

  const items = rawOrder.items.filter(
    (item) => item && DISH_IDS.has(item.dishId),
  )
  if (items.length === 0) return null

  return {
    ref: rawOrder.ref,
    createdAt:
      typeof rawOrder.createdAt === 'string'
        ? rawOrder.createdAt
        : new Date().toISOString(),
    mode: rawOrder.mode === 'pickup' ? 'pickup' : 'delivery',
    items: items.map((item) => {
      const options = normalizeOptions(item.options ?? {
        size: item.size,
        extras: item.extras,
      })
      const dish = dishesById[item.dishId]
      return {
        dishId: item.dishId,
        qty: Math.min(MAX_QTY, Math.max(1, Math.floor(Number(item.qty) || 1))),
        note: normalizeNote(item.note),
        options,
        unitPrice: Number(item.unitPrice) || dish?.price || 0,
      }
    }),
    totals:
      rawOrder.totals && typeof rawOrder.totals === 'object'
        ? rawOrder.totals
        : { total: 0 },
    promoCode:
      typeof rawOrder.promoCode === 'string' ? rawOrder.promoCode : null,
  }
}

function loadShop() {
  const stored = readStorage(SHOP_KEY)
  if (!stored || typeof stored !== 'object') return initialShopState

  return {
    cart: sanitizeCart(stored.cart),
    promo: findPromo(stored.promo?.code) ?? null,
    favorites: Array.isArray(stored.favorites)
      ? [...new Set(stored.favorites.filter((id) => DISH_IDS.has(id)))]
      : [],
    orders: Array.isArray(stored.orders)
      ? stored.orders
          .map(sanitizeOrder)
          .filter(Boolean)
          .slice(0, MAX_ORDERS)
      : [],
    mode: stored.mode === 'pickup' ? 'pickup' : 'delivery',
  }
}

export default function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(shopReducer, undefined, loadShop)

  useEffect(() => {
    writeStorage(SHOP_KEY, state)
  }, [state])

  const cart = useMemo(
    () =>
      state.cart
        .map((line) => {
          const dish = dishesById[line.dishId]
          return {
            ...line,
            dish,
            options: normalizeOptions(line.options),
            price: unitPriceFor(dish, line.options),
          }
        })
        .filter((line) => line.dish),
    [state.cart],
  )

  const totals = useMemo(
    () => calculateTotals(cart, state.promo, state.mode),
    [cart, state.promo, state.mode],
  )

  const itemCount = useMemo(
    () => state.cart.reduce((sum, line) => sum + line.qty, 0),
    [state.cart],
  )

  const addItem = useCallback((dishId, note = '', qty = 1, options = {}) => {
    dispatch({ type: 'ADD_ITEM', dishId, note, qty, options })
  }, [])

  const setQty = useCallback((lineId, qty) => {
    dispatch({ type: 'SET_QTY', lineId, qty })
  }, [])

  const setNote = useCallback((lineId, note) => {
    dispatch({ type: 'SET_NOTE', lineId, note })
  }, [])

  const removeItem = useCallback((lineId) => {
    dispatch({ type: 'REMOVE_ITEM', lineId })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' })
  }, [])

  const toggleFavorite = useCallback((dishId) => {
    dispatch({ type: 'TOGGLE_FAVORITE', dishId })
  }, [])

  const setMode = useCallback((mode) => {
    dispatch({ type: 'SET_MODE', mode })
  }, [])

  const applyPromo = useCallback(
    (rawCode) => {
      const code = String(rawCode ?? '').trim()
      if (!code) return { ok: false, error: 'empty' }

      const promo = findPromo(code)
      if (!promo) return { ok: false, error: 'invalid' }

      if (promo.type === 'shipping' && state.mode === 'pickup') {
        return { ok: false, error: 'pickup' }
      }

      dispatch({ type: 'APPLY_PROMO', promo })
      return { ok: true, promo }
    },
    [state.mode],
  )

  const removePromo = useCallback(() => {
    dispatch({ type: 'REMOVE_PROMO' })
  }, [])

  const completeOrder = useCallback((order) => {
    dispatch({ type: 'COMPLETE_ORDER', order })
  }, [])

  const reorder = useCallback((items) => {
    dispatch({ type: 'REORDER', items })
  }, [])

  const value = useMemo(
    () => ({
      cart,
      totals,
      itemCount,
      promo: state.promo,
      favorites: state.favorites,
      orders: state.orders,
      mode: state.mode,
      addItem,
      setQty,
      setNote,
      removeItem,
      clearCart,
      toggleFavorite,
      setMode,
      applyPromo,
      removePromo,
      completeOrder,
      reorder,
    }),
    [
      cart,
      totals,
      itemCount,
      state.promo,
      state.favorites,
      state.orders,
      state.mode,
      addItem,
      setQty,
      setNote,
      removeItem,
      clearCart,
      toggleFavorite,
      setMode,
      applyPromo,
      removePromo,
      completeOrder,
      reorder,
    ],
  )

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}
