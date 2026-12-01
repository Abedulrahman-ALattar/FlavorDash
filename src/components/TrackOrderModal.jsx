import { useMemo } from 'react'
import {
  Bike,
  History,
  Info,
  ShoppingBag,
  X,
} from 'lucide-react'
import { dishesById } from '../data/menuData'
import { useLocale } from '../i18n/locale-context'
import { useShop } from '../state/shop-context'
import { unitPriceFor } from '../utils/customization'
import { formatDate } from '../utils/format'
import { calculateTotals } from '../utils/pricing'
import CustomizationSummary from './CustomizationSummary'
import LiveOrderStatusTracker from './LiveOrderStatusTracker'
import ModalShell from './ModalShell'
import Money from './Money'

const SAMPLE_ITEMS = [
  {
    dishId: 'ember-double',
    qty: 1,
    note: '',
    options: { size: 'regular', extras: ['extra-cheese'] },
  },
  {
    dishId: 'ember-fries',
    qty: 1,
    note: '',
    options: { size: 'regular', extras: [] },
  },
  {
    dishId: 'pomegranate-spritz',
    qty: 2,
    note: '',
    options: { size: 'regular', extras: [] },
  },
]

function createSampleOrder() {
  const items = SAMPLE_ITEMS.map((item) => {
    const dish = dishesById[item.dishId]
    return {
      ...item,
      unitPrice: unitPriceFor(dish, item.options),
    }
  })
  const totals = calculateTotals(
    items.map((item) => ({
      price: item.unitPrice,
      qty: item.qty,
    })),
    null,
    'delivery',
  )

  return {
    ref: 'FD-SAMPLE',
    createdAt: new Date(Date.now() - 16 * 60 * 1000).toISOString(),
    mode: 'delivery',
    items,
    totals,
    promoCode: null,
  }
}

function orderTotal(order) {
  if (Number.isFinite(order.totals?.total)) return order.totals.total
  return order.items.reduce(
    (sum, item) =>
      sum +
      (Number(item.unitPrice) || dishesById[item.dishId]?.price || 0) * item.qty,
    0,
  )
}

function stageFromAge(createdAt, mode) {
  const ageMinutes = Math.max(
    0,
    (Date.now() - new Date(createdAt).getTime()) / 60000,
  )
  const [preparingAt, onTheWayAt, finalAt] =
    mode === 'pickup' ? [4, 10, 18] : [4, 12, 26]

  if (ageMinutes >= finalAt) return 3
  if (ageMinutes >= onTheWayAt) return 2
  if (ageMinutes >= preparingAt) return 1
  return 0
}

export default function TrackOrderModal({
  open,
  onClose,
  onViewOrders,
  onBrowse,
  onReorderDone,
  showToast,
}) {
  const { locale, t } = useLocale()
  const { orders, reorder } = useShop()
  const sampleOrder = useMemo(() => createSampleOrder(), [])
  const latestOrder = orders[0] ?? null
  const order = latestOrder ?? sampleOrder
  const isSample = !latestOrder
  const total = orderTotal(order)
  const itemCount = order.items.reduce((sum, item) => sum + item.qty, 0)

  const handleReorder = (target) => {
    const available = target.items.filter((item) => dishesById[item.dishId])
    if (available.length === 0) {
      showToast(t('orders.reorderPartial'), 'error')
      return
    }

    reorder(available)
    onReorderDone()
    showToast(
      t('toast.reordered', {
        count: available.reduce((sum, item) => sum + item.qty, 0),
        ref: target.ref,
      }),
    )
  }

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      side="center"
      labelledBy="track-order-title"
    >
      <div className="flex max-h-[min(92vh,900px)] flex-col">
        <header className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <p className="label-xs">{t('orders.trackEyebrow')}</p>
            <h2 id="track-order-title" className="mt-1 font-display text-2xl text-cream">
              {t('orders.trackTitle')}
            </h2>
            <p className="mt-1 max-w-md text-xs leading-5 text-smoke">
              {isSample ? t('orders.trackSampleHint') : t('orders.trackSubtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="icon-btn"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {isSample ? (
            <div className="mb-4 flex items-start gap-2.5 rounded-2xl border border-saffron/25 bg-saffron/[.06] px-3.5 py-3 text-start">
              <Info className="mt-0.5 size-4 shrink-0 text-saffron" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-saffron">
                  {t('orders.trackSampleBadge')}
                </p>
                <p className="mt-0.5 text-[11px] leading-5 text-smoke">
                  {t('orders.trackSampleBody')}
                </p>
              </div>
            </div>
          ) : null}

          <div className="rounded-2xl border border-white/10 bg-white/[.02] p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-smoke">
                  {isSample ? t('orders.trackSampleBadge') : t('orders.trackLatest')}
                </p>
                <p
                  dir="ltr"
                  className="mt-1 font-mono text-base font-semibold tracking-[0.08em] text-saffron"
                >
                  {order.ref}
                </p>
                <p className="mt-1 text-[11px] text-smoke">
                  {t('orders.placed', {
                    date: formatDate(order.createdAt, locale),
                  })}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[.03] px-2.5 py-1 text-[11px] font-semibold text-cream/80">
                {order.mode === 'pickup' ? (
                  <ShoppingBag className="size-3" aria-hidden="true" />
                ) : (
                  <Bike className="size-3" aria-hidden="true" />
                )}
                {order.mode === 'pickup' ? t('orders.pickup') : t('orders.delivery')}
              </span>
            </div>

            <ul className="mt-3 space-y-2 border-t border-white/10 pt-3">
              {order.items.map((item) => {
                const dish = dishesById[item.dishId]
                if (!dish) return null
                return (
                  <li
                    key={`${item.dishId}-${item.note}-${item.unitPrice}`}
                    className="flex items-start gap-2 text-xs"
                  >
                    <span className="w-5 shrink-0 tabular-nums text-smoke">
                      {item.qty}×
                    </span>
                    <span className="min-w-0 flex-1 text-cream/85">
                      {dish.name[locale]}
                      <CustomizationSummary
                        options={item.options}
                        className="block text-[11px] font-semibold leading-4 text-saffron"
                      />
                      {item.note ? (
                        <span className="block text-[11px] leading-4 text-smoke/85">
                          {item.note}
                        </span>
                      ) : null}
                    </span>
                  </li>
                )
              })}
            </ul>

            <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
              <p className="text-[11px] text-smoke">
                {t('orders.items', { count: itemCount })}
              </p>
              <p className="text-sm font-semibold text-cream">
                <Money value={total} />
              </p>
            </div>
          </div>

          {open ? (
            <LiveOrderStatusTracker
              key={order.ref}
              mode={order.mode}
              order={isSample ? null : order}
              initialStage={stageFromAge(order.createdAt, order.mode)}
              onReorder={isSample ? undefined : handleReorder}
            />
          ) : null}
        </div>

        <footer className="flex flex-col gap-2 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <button
            type="button"
            onClick={onBrowse}
            className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-smoke transition hover:text-cream"
          >
            <ShoppingBag className="size-3.5" aria-hidden="true" />
            {t('orders.emptyCta')}
          </button>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={onViewOrders}
              className="btn-secondary px-4 py-2 text-xs"
            >
              <History className="size-3.5" aria-hidden="true" />
              {t('orders.trackViewHistory')}
            </button>
          </div>
        </footer>
      </div>
    </ModalShell>
  )
}
