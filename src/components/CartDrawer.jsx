import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  Pencil,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import { useLocale } from '../i18n/locale-context'
import { useShop } from '../state/shop-context'
import { MAX_NOTE } from '../state/shopReducer'
import { formatCurrency } from '../utils/format'
import { FREE_DELIVERY_THRESHOLD } from '../utils/pricing'
import CartPairing from './CartPairing'
import CustomizationSummary from './CustomizationSummary'
import EmptyState from './EmptyState'
import FoodPhoto from './FoodPhoto'
import ModalShell from './ModalShell'
import ModeToggle from './ModeToggle'
import Money from './Money'
import PriceBreakdown from './PriceBreakdown'
import PromoCode from './PromoCode'
import QuantityStepper from './QuantityStepper'

function CartLine({ line, showToast, onRemove }) {
  const { locale, t } = useLocale()
  const { setQty, setNote } = useShop()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(line.note)
  const name = line.dish.name[locale]
  const lineTotal = line.price * line.qty

  const startEditing = () => {
    setDraft(line.note)
    setEditing(true)
  }

  const saveNote = () => {
    setNote(line.lineId, draft)
    setEditing(false)
    showToast(t('toast.noteUpdated'), 'info')
  }

  return (
    <li className="rounded-2xl border border-white/10 bg-white/[.02] p-3">
      <div className="flex gap-3">
        <FoodPhoto
          photo={line.dish.photo}
          motif={line.dish.art}
          palette={line.dish.palette}
          alt={name}
          className="size-20 shrink-0 rounded-xl border border-white/10"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-cream">{name}</p>
              <CustomizationSummary
                options={line.options}
                className="mt-0.5 block truncate text-[11px] font-medium text-saffron"
              />
              <p className="mt-0.5 text-[11px] text-smoke">
                <Money value={line.price} /> {t('cart.each')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRemove(line)}
              aria-label={t('cart.remove', { name })}
              className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-smoke/85 transition hover:bg-ember/10 hover:text-ember"
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          {editing ? (
            <div className="mt-2">
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                maxLength={MAX_NOTE}
                rows={2}
                dir="auto"
                aria-label={t('cart.noteEdit')}
                placeholder={t('cart.notePlaceholder')}
                className="field resize-none px-3 py-2 text-xs"
              />
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <span className="text-[11px] tabular-nums text-smoke/85">
                  {draft.length}/{MAX_NOTE}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="rounded-full px-2 py-1 text-[11px] font-semibold text-smoke transition hover:text-cream"
                  >
                    {t('cart.noteCancel')}
                  </button>
                  <button
                    type="button"
                    onClick={saveNote}
                    className="rounded-full bg-saffron/15 px-2.5 py-1 text-[11px] font-semibold text-saffron transition hover:bg-saffron/25"
                  >
                    {t('cart.noteSave')}
                  </button>
                </div>
              </div>
            </div>
          ) : line.note ? (
            <div className="mt-2 flex items-start gap-1.5 rounded-xl bg-white/[.03] px-2.5 py-1.5">
              <p className="min-w-0 flex-1 text-[11px] leading-4 text-smoke">
                <span className="font-semibold text-cream/80">
                  {t('cart.noteLabel')}:
                </span>{' '}
                {line.note}
              </p>
              <button
                type="button"
                onClick={startEditing}
                aria-label={t('cart.noteEdit')}
                className="inline-flex size-5 shrink-0 items-center justify-center rounded-full text-smoke transition hover:text-saffron"
              >
                <Pencil className="size-3" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={startEditing}
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-smoke transition hover:text-saffron"
            >
              <Pencil className="size-3" aria-hidden="true" />
              {t('cart.noteAdd')}
            </button>
          )}

          <div className="mt-3 flex items-center justify-between gap-2">
            <QuantityStepper
              qty={line.qty}
              onDecrease={() => setQty(line.lineId, line.qty - 1)}
              onIncrease={() => setQty(line.lineId, line.qty + 1)}
              size="sm"
            />
            <Money
              value={lineTotal}
              className="text-sm font-semibold text-cream"
            />
          </div>
        </div>
      </div>
    </li>
  )
}

function DeliveryMeter({ totals, mode }) {
  const { t } = useLocale()
  const progress = Math.min(
    100,
    (totals.subtotal / FREE_DELIVERY_THRESHOLD) * 100,
  )

  if (totals.subtotal === 0) return null

  if (mode === 'pickup') {
    return (
      <div className="flex items-center gap-2 rounded-2xl border border-sage/20 bg-sage/5 px-3 py-2.5 text-[11px] font-medium text-sage">
        <ShoppingBag className="size-3.5 shrink-0" aria-hidden="true" />
        {t('cart.pickupFree')}
      </div>
    )
  }

  if (totals.freeDelivery || totals.freeShipping) {
    return (
      <div className="flex items-center gap-2 rounded-2xl border border-sage/20 bg-sage/5 px-3 py-2.5 text-[11px] font-medium text-sage">
        <Truck className="size-3.5 shrink-0" aria-hidden="true" />
        {totals.freeShipping && !totals.freeDelivery
          ? t('cart.freeShippingApplied')
          : t('cart.freeDeliveryUnlocked')}
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-saffron/20 bg-saffron/[.05] px-3.5 py-3">
      <p className="flex items-center justify-between gap-3 text-[11px] font-medium tabular-nums text-smoke">
        <span className="inline-flex items-center gap-1.5">
          <Truck className="size-3.5 shrink-0 text-saffron" aria-hidden="true" />
          {t('cart.freeDeliveryProgress', {
            amount: formatCurrency(totals.amountToFreeDelivery),
          })}
        </span>
        <span className="shrink-0 font-semibold text-saffron">
          {Math.round(progress)}%
        </span>
      </p>
      <div
        role="progressbar"
        aria-label={t('cart.freeDeliveryProgressAria')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-saffron to-ember transition-[width] duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

export default function CartDrawer({ open, onClose, onCheckout, onBrowse, showToast }) {
  const { locale, t } = useLocale()
  const {
    cart,
    totals,
    itemCount,
    mode,
    removeItem,
    clearCart,
  } = useShop()
  const [clearArmed, setClearArmed] = useState(false)
  const clearTimer = useRef(null)

  useEffect(
    () => () => {
      window.clearTimeout(clearTimer.current)
    },
    [],
  )

  const handleClear = () => {
    if (!clearArmed) {
      setClearArmed(true)
      window.clearTimeout(clearTimer.current)
      clearTimer.current = window.setTimeout(() => setClearArmed(false), 3500)
      return
    }
    window.clearTimeout(clearTimer.current)
    setClearArmed(false)
    clearCart()
    showToast(t('toast.cartCleared'), 'info')
  }

  const handleRemove = (line) => {
    removeItem(line.lineId)
    showToast(t('toast.removed', { name: line.dish.name[locale] }), 'info')
  }

  return (
    <ModalShell open={open} onClose={onClose} side="end" labelledBy="cart-title">
      <div className="flex h-full flex-col">
        <header className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <h2 id="cart-title" className="font-display text-2xl text-cream">
              {t('cart.title')}
            </h2>
            <p className="mt-0.5 text-xs text-smoke" aria-live="polite">
              {itemCount === 1
                ? t('cart.subtitleOne')
                : t('cart.subtitle', { count: itemCount })}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('a11y.closeCart')}
            className="icon-btn"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </header>

        {cart.length === 0 ? (
          <div className="flex flex-1 items-center justify-center overflow-y-auto">
            <EmptyState
              icon={ShoppingBag}
              title={t('cart.emptyTitle')}
              hint={t('cart.emptyHint')}
              actionLabel={t('cart.emptyCta')}
              onAction={onBrowse}
            />
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              <DeliveryMeter totals={totals} mode={mode} />

              <ul className="space-y-3">
                {cart.map((line) => (
                  <CartLine
                    key={line.lineId}
                    line={line}
                    showToast={showToast}
                    onRemove={handleRemove}
                  />
                ))}
              </ul>

              <CartPairing showToast={showToast} />

              <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                <ModeToggle />
                <button
                  type="button"
                  onClick={handleClear}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition ${
                    clearArmed
                      ? 'bg-ember/15 text-ember'
                      : 'text-smoke hover:text-cream'
                  }`}
                >
                  {clearArmed ? (
                    <Check className="size-3" aria-hidden="true" />
                  ) : (
                    <Trash2 className="size-3" aria-hidden="true" />
                  )}
                  {clearArmed ? t('cart.clearConfirm') : t('cart.clear')}
                </button>
              </div>

              <PromoCode showToast={showToast} />
              <PriceBreakdown totals={totals} mode={mode} />
            </div>

            <footer className="border-t border-white/10 px-5 py-4">
              <button
                type="button"
                onClick={onCheckout}
                className="btn-primary w-full justify-between px-5 py-3.5"
              >
                <span>{t('cart.checkout')}</span>
                <span className="inline-flex items-center gap-2">
                  <Money value={totals.total} className="font-semibold" />
                  <ArrowRight
                    className="size-4 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </span>
              </button>
              <p className="mt-2 text-center text-[11px] text-smoke/80">
                {t('checkout.demo')}
              </p>
            </footer>
          </>
        )}
      </div>
    </ModalShell>
  )
}
