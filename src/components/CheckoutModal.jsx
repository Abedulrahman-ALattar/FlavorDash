import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  ShoppingBag,
  X,
} from 'lucide-react'
import { dishesById } from '../data/menuData'
import { useLocale } from '../i18n/locale-context'
import { useShop } from '../state/shop-context'
import { createOrderRef, formatCurrency } from '../utils/format'
import { isValidPhone } from '../utils/validation'
import CustomizationSummary from './CustomizationSummary'
import EmptyState from './EmptyState'
import ModalShell from './ModalShell'
import ModeToggle from './ModeToggle'
import Money from './Money'
import LiveOrderStatusTracker from './LiveOrderStatusTracker'
import PriceBreakdown from './PriceBreakdown'

const EMPTY_FORM = { name: '', phone: '', address: '', note: '' }

function Field({ id, label, required, optional, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-cream/85">
        {label}
        {required ? (
          <span className="text-ember" aria-hidden="true">
            *
          </span>
        ) : optional ? (
          <span className="text-[11px] font-normal text-smoke/85">{optional}</span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[11px] text-ember">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default function CheckoutModal({
  open,
  onClose,
  onBrowse,
  onViewOrders,
  onReorderDone,
  showToast,
}) {
  const { locale, t } = useLocale()
  const { cart, totals, mode, promo, completeOrder, reorder } = useShop()
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(null)
  const timerRef = useRef(null)
  const nameRef = useRef(null)
  const phoneRef = useRef(null)
  const addressRef = useRef(null)
  const successRef = useRef(null)

  useEffect(
    () => () => {
      window.clearTimeout(timerRef.current)
    },
    [],
  )

  useEffect(() => {
    if (success) successRef.current?.focus()
  }, [success])

  const updateField = (field) => (event) => {
    const { value } = event.target
    setForm((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: '' }))
    }
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = t('checkout.errorName')
    if (form.phone.trim() && !isValidPhone(form.phone)) {
      next.phone = t('checkout.errorPhone')
    }
    if (mode === 'delivery' && !form.address.trim()) {
      next.address = t('checkout.errorAddress')
    }
    setErrors(next)

    if (next.name) {
      nameRef.current?.focus()
    } else if (next.phone) {
      phoneRef.current?.focus()
    } else if (next.address) {
      addressRef.current?.focus()
    }

    return Object.keys(next).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (submitting || !validate()) return

    const items = cart.map((line) => ({
      dishId: line.dishId,
      qty: line.qty,
      note: line.note,
      options: line.options,
      unitPrice: line.price,
    }))
    const totalsSnapshot = { ...totals }
    const customerName = form.name.trim()

    setSubmitting(true)
    timerRef.current = window.setTimeout(() => {
      const order = {
        ref: createOrderRef(),
        createdAt: new Date().toISOString(),
        mode,
        items,
        totals: totalsSnapshot,
        promoCode: promo?.code ?? null,
      }
      completeOrder(order)
      setSuccess({ order, name: customerName })
      setSubmitting(false)
    }, 700)
  }

  const closeSuccess = () => {
    onClose()
  }

  const viewOrders = () => {
    onClose()
    onViewOrders()
  }

  const handleReorder = (order) => {
    const available = order.items.filter((item) => dishesById[item.dishId])
    if (available.length === 0) {
      showToast(t('orders.reorderPartial'), 'error')
      return
    }

    reorder(available)
    onClose()
    onReorderDone?.()
    showToast(
      t('toast.reordered', {
        count: available.reduce((sum, item) => sum + item.qty, 0),
        ref: order.ref,
      }),
    )
  }

  const addressLabel =
    mode === 'delivery' ? t('checkout.address') : t('checkout.pickupNote')
  const addressPlaceholder =
    mode === 'delivery'
      ? t('checkout.addressPlaceholder')
      : t('checkout.pickupNotePlaceholder')

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      side="center"
      labelledBy="checkout-title"
    >
      <div className="flex max-h-[min(90vh,920px)] flex-col">
        <header className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <h2 id="checkout-title" className="font-display text-2xl text-cream">
              {success ? t('checkout.successTitle') : t('checkout.title')}
            </h2>
            <p className="mt-0.5 text-xs text-smoke">
              {success
                ? t('checkout.successSubtitle', { name: success.name })
                : t('checkout.subtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('a11y.closeCheckout')}
            className="icon-btn"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </header>

        {success ? (
          <div
            ref={successRef}
            tabIndex={-1}
            role="status"
            aria-live="polite"
            className="min-h-0 flex-1 overflow-y-auto px-5 py-8 text-center focus:outline-none sm:px-8"
          >
            <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-sage/30 bg-sage/10 text-sage">
              <CheckCircle2 className="size-8" aria-hidden="true" />
            </div>

            <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-white/10 bg-white/[.03] p-4">
              <p className="label-xs">{t('checkout.successRef')}</p>
              <p
                dir="ltr"
                className="mt-1.5 font-mono text-xl font-semibold tracking-[0.12em] text-saffron"
              >
                {success.order.ref}
              </p>
              <div className="mt-4 flex items-center justify-center gap-4 border-t border-white/10 pt-3 text-[11px] text-smoke">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" aria-hidden="true" />
                  <strong className="font-semibold text-cream">
                    {t(
                      success.order.mode === 'pickup'
                        ? 'checkout.successPickupEta'
                        : 'checkout.successDeliveryEta',
                      {
                        time: t(
                          success.order.mode === 'pickup'
                            ? 'checkout.etaPickup'
                            : 'checkout.etaDelivery',
                        ),
                      },
                    )}
                  </strong>
                </span>
                <span className="text-white/15">|</span>
                <span className="inline-flex items-center gap-1.5">
                  {success.order.mode === 'pickup' ? (
                    <ShoppingBag className="size-3.5" aria-hidden="true" />
                  ) : (
                    <MapPin className="size-3.5" aria-hidden="true" />
                  )}
                  {t('checkout.successMode', {
                    mode:
                      success.order.mode === 'pickup'
                        ? t('checkout.pickup')
                        : t('checkout.delivery'),
                  })}
                </span>
              </div>
            </div>

            <p className="mx-auto mt-4 max-w-sm text-xs leading-5 text-smoke">
              {success.order.mode === 'pickup'
                ? t('checkout.successPickupNote')
                : t('checkout.successDeliveryNote')}
            </p>

            <LiveOrderStatusTracker
              key={success.order.ref}
              mode={success.order.mode}
              order={success.order}
              onReorder={handleReorder}
            />

            <div className="mx-auto mt-6 flex max-w-sm flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={closeSuccess}
                className="btn-primary flex-1"
              >
                {t('checkout.startNew')}
                <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={viewOrders}
                className="btn-secondary flex-1"
              >
                {t('checkout.viewOrders')}
              </button>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="min-h-0 flex-1 overflow-y-auto">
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
            <div className="min-h-0 flex-1 overflow-y-auto">
              <form
                id="checkout-form"
                onSubmit={handleSubmit}
                noValidate
                className="grid gap-6 px-5 py-5 sm:px-6 lg:grid-cols-[1.05fr_.95fr]"
              >
                <div className="space-y-4">
                  <div>
                    <p className="mb-2 text-xs font-semibold text-cream/85">
                      {t('checkout.mode')}
                    </p>
                    <ModeToggle className="w-full" />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      id="checkout-name"
                      label={t('checkout.name')}
                      required
                      error={errors.name}
                    >
                      <input
                        ref={nameRef}
                        id="checkout-name"
                        value={form.name}
                        onChange={updateField('name')}
                        placeholder={t('checkout.namePlaceholder')}
                        autoComplete="name"
                        maxLength={60}
                        dir="auto"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'checkout-name-error' : undefined
                        }
                        className={`field ${errors.name ? 'field-error' : ''}`}
                      />
                    </Field>

                    <Field
                      id="checkout-phone"
                      label={t('checkout.phone')}
                      optional={t('checkout.optional')}
                      error={errors.phone}
                    >
                      <input
                        ref={phoneRef}
                        id="checkout-phone"
                        type="tel"
                        value={form.phone}
                        onChange={updateField('phone')}
                        placeholder={t('checkout.phonePlaceholder')}
                        autoComplete="tel"
                        inputMode="tel"
                        maxLength={30}
                        dir="ltr"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? 'checkout-phone-error' : undefined
                        }
                        className={`field text-start ${errors.phone ? 'field-error' : ''}`}
                      />
                    </Field>
                  </div>

                  <Field
                    id="checkout-address"
                    label={addressLabel}
                    required={mode === 'delivery'}
                    optional={mode === 'pickup' ? t('checkout.optional') : undefined}
                    error={errors.address}
                  >
                    <input
                      ref={addressRef}
                      id="checkout-address"
                      value={form.address}
                      onChange={updateField('address')}
                      placeholder={addressPlaceholder}
                      autoComplete={
                        mode === 'delivery' ? 'street-address' : 'off'
                      }
                      maxLength={120}
                      dir="auto"
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={
                        errors.address ? 'checkout-address-error' : undefined
                      }
                      className={`field ${errors.address ? 'field-error' : ''}`}
                    />
                  </Field>

                  <Field
                    id="checkout-note"
                    label={t('checkout.orderNote')}
                    optional={t('checkout.optional')}
                  >
                    <textarea
                      id="checkout-note"
                      value={form.note}
                      onChange={updateField('note')}
                      placeholder={t('checkout.orderNotePlaceholder')}
                      rows={3}
                      maxLength={200}
                      dir="auto"
                      className="field resize-none"
                    />
                  </Field>

                  <p className="rounded-xl border border-white/10 bg-white/[.02] px-3 py-2.5 text-[11px] leading-4 text-smoke/85">
                    {t('checkout.demo')}
                  </p>
                </div>

                <aside className="rounded-2xl border border-white/10 bg-white/[.02] p-4">
                  <h3 className="font-display text-xl text-cream">
                    {t('checkout.summary')}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-smoke">
                    {t('checkout.items', { count: cart.length })}
                  </p>

                  <ul className="mt-4 space-y-3">
                    {cart.map((line) => (
                      <li key={line.lineId} className="flex gap-2.5">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md bg-saffron/15 text-[11px] font-bold tabular-nums text-saffron">
                          {line.qty}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium leading-5 text-cream">
                            {line.dish.name[locale]}
                          </p>
                          <CustomizationSummary
                            options={line.options}
                            className="text-[11px] font-semibold leading-4 text-saffron"
                          />
                          {line.note ? (
                            <p className="text-[11px] leading-4 text-smoke/85">
                              {line.note}
                            </p>
                          ) : null}
                        </div>
                        <Money
                          value={line.price * line.qty}
                          className="shrink-0 text-xs font-medium text-cream/80"
                        />
                      </li>
                    ))}
                  </ul>

                  {promo ? (
                    <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-sage/20 bg-sage/5 px-2.5 py-1 text-[11px] font-semibold text-sage">
                      {t('promo.applied', { code: promo.code })}
                    </p>
                  ) : null}

                  <div className="mt-4 border-t border-white/10 pt-4">
                    <PriceBreakdown totals={totals} mode={mode} />
                  </div>
                </aside>
              </form>
            </div>

            <footer className="flex flex-col-reverse gap-3 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-smoke transition hover:text-cream"
              >
                <ArrowLeft className="size-3.5 rtl:-scale-x-100" aria-hidden="true" />
                {t('checkout.back')}
              </button>
              <button
                type="submit"
                form="checkout-form"
                disabled={submitting}
                aria-busy={submitting}
                className="btn-primary justify-center px-5 tabular-nums"
              >
                {submitting ? (
                  <>
                    <span className="size-3.5 animate-spin rounded-full border-2 border-ink-950/30 border-t-ink-950" />
                    {t('checkout.placing')}
                  </>
                ) : (
                  t('checkout.placeOrder', {
                    total: formatCurrency(totals.total),
                  })
                )}
              </button>
            </footer>
          </>
        )}
      </div>
    </ModalShell>
  )
}
