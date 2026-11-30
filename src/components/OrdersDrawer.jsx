import {
  Bike,
  Receipt,
  RotateCcw,
  ShoppingBag,
  X,
} from 'lucide-react'
import { dishesById } from '../data/menuData'
import { useLocale } from '../i18n/locale-context'
import { useShop } from '../state/shop-context'
import { formatDate } from '../utils/format'
import CustomizationSummary from './CustomizationSummary'
import EmptyState from './EmptyState'
import ModalShell from './ModalShell'
import Money from './Money'

function orderTotal(order) {
  if (Number.isFinite(order.totals?.total)) return order.totals.total
  return order.items.reduce(
    (sum, item) =>
      sum +
      (Number(item.unitPrice) || dishesById[item.dishId]?.price || 0) * item.qty,
    0,
  )
}

function OrderCard({ order, onReorder }) {
  const { locale, t } = useLocale()
  const total = orderTotal(order)
  const itemCount = order.items.reduce((sum, item) => sum + item.qty, 0)

  return (
    <li className="rounded-2xl border border-white/10 bg-white/[.02] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-sm font-semibold tracking-[0.08em] text-saffron" dir="ltr">
            {order.ref}
          </p>
          <p className="mt-0.5 text-[11px] text-smoke">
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

      <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
        {order.items.map((item) => {
          const dish = dishesById[item.dishId]
          if (!dish) return null
          return (
            <li
              key={`${item.dishId}-${item.note}-${item.unitPrice}`}
              className="flex items-baseline gap-2 text-xs"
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
        <div>
          <p className="text-[11px] text-smoke">
            {t('orders.items', { count: itemCount })}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-cream">
            <Money value={total} />
          </p>
        </div>
        <button
          type="button"
          onClick={() => onReorder(order)}
          className="inline-flex items-center gap-1.5 rounded-full border border-saffron/40 bg-saffron/10 px-3.5 py-2 text-xs font-semibold text-saffron transition hover:bg-saffron/20 active:scale-[.98]"
        >
          <RotateCcw className="size-3.5 rtl:-scale-x-100" aria-hidden="true" />
          {t('orders.reorder')}
        </button>
      </div>
    </li>
  )
}

export default function OrdersDrawer({
  open,
  onClose,
  onBrowse,
  onReorderDone,
  showToast,
}) {
  const { t } = useLocale()
  const { orders, reorder } = useShop()

  const handleReorder = (order) => {
    const available = order.items.filter((item) => dishesById[item.dishId])
    if (available.length === 0) {
      showToast(t('orders.reorderPartial'), 'error')
      return
    }

    reorder(available)
    onReorderDone()
    showToast(
      t('toast.reordered', {
        count: available.reduce((sum, item) => sum + item.qty, 0),
        ref: order.ref,
      }),
    )
  }

  return (
    <ModalShell open={open} onClose={onClose} side="end" labelledBy="orders-title">
      <div className="flex h-full flex-col">
        <header className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <h2 id="orders-title" className="font-display text-2xl text-cream">
              {t('orders.title')}
            </h2>
            <p className="mt-0.5 text-xs text-smoke">{t('orders.subtitle')}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('a11y.closeOrders')}
            className="icon-btn"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </header>

        {orders.length === 0 ? (
          <div className="flex flex-1 items-center justify-center overflow-y-auto">
            <EmptyState
              icon={Receipt}
              title={t('orders.emptyTitle')}
              hint={t('orders.emptyHint')}
              actionLabel={t('orders.emptyCta')}
              onAction={onBrowse}
            />
          </div>
        ) : (
          <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
            {orders.map((order) => (
              <OrderCard
                key={order.ref}
                order={order}
                onReorder={handleReorder}
              />
            ))}
          </ul>
        )}
      </div>
    </ModalShell>
  )
}
