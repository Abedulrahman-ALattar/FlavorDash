import { useState } from 'react'
import { Check, ChefHat, RotateCcw, ShoppingBag, Truck } from 'lucide-react'
import { useLocale } from '../i18n/locale-context'
import { formatNumber } from '../utils/format'

const ETA_RANGES = {
  delivery: [
    [25, 35],
    [10, 20],
    [5, 10],
  ],
  pickup: [
    [15, 20],
    [8, 12],
    [0, 3],
  ],
}

export default function OrderStatusTimeline({ mode, order, onReorder }) {
  const { locale, t } = useLocale()
  const [stage, setStage] = useState(0)
  const pickup = mode === 'pickup'
  const FinalIcon = pickup ? ShoppingBag : Truck
  const etas = ETA_RANGES[pickup ? 'pickup' : 'delivery']

  const stages = [
    { label: t('checkout.timeline.confirmed'), icon: Check },
    { label: t('checkout.timeline.preparing'), icon: ChefHat },
    {
      label: pickup
        ? t('checkout.timeline.finalPickup')
        : t('checkout.timeline.finalDelivery'),
      icon: FinalIcon,
    },
  ]

  const advance = () => setStage((current) => Math.min(current + 1, stages.length - 1))
  const atFinalStage = stage === stages.length - 1

  return (
    <section
      aria-label={t('checkout.timeline.label')}
      className="mx-auto mt-6 max-w-sm text-start"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="label-xs">{t('checkout.timeline.label')}</p>
        <p className="text-[11px] tabular-nums text-smoke">
          {t('checkout.timeline.stage', {
            current: formatNumber(stage + 1, locale),
            total: formatNumber(stages.length, locale),
          })}
        </p>
      </div>

      <ol className="mt-3 grid gap-2 sm:grid-cols-3">
        {stages.map(({ label, icon: Icon }, index) => {
          const done = index < stage
          const current = index === stage
          return (
            <li
              key={label}
              aria-current={current ? 'step' : undefined}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[11px] font-semibold ${
                current
                  ? 'border-saffron/40 bg-saffron/[.08] text-cream'
                  : done
                    ? 'border-sage/25 bg-sage/[.05] text-cream/85'
                    : 'border-white/10 bg-white/[.02] text-cream/60'
              }`}
            >
              <span
                className={`inline-flex size-6 shrink-0 items-center justify-center rounded-full ${
                  current
                    ? 'bg-saffron text-ink-950'
                    : done
                      ? 'border border-sage/40 bg-sage/15 text-sage'
                      : 'border border-white/10 bg-white/[.03] text-smoke'
                }`}
              >
                <Icon className="size-3.5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block truncate">{label}</span>
                <span className="mt-0.5 block text-[10px] font-normal tabular-nums text-smoke">
                  {t('checkout.timeline.etaRange', {
                    from: formatNumber(etas[index][0], locale),
                    to: formatNumber(etas[index][1], locale),
                  })}
                </span>
              </span>
            </li>
          )
        })}
      </ol>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={advance}
          disabled={atFinalStage}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[.03] px-3 py-2 text-[11px] font-semibold text-cream/80 transition hover:border-saffron/40 hover:text-saffron disabled:cursor-default disabled:opacity-50 disabled:hover:border-white/10 disabled:hover:text-cream/80"
        >
          {atFinalStage
            ? t('checkout.timeline.complete')
            : t('checkout.timeline.simulate')}
        </button>
        {onReorder && order ? (
          <button
            type="button"
            onClick={() => onReorder(order)}
            className="inline-flex items-center gap-1.5 rounded-full border border-saffron/40 bg-saffron/10 px-3 py-2 text-[11px] font-semibold text-saffron transition hover:bg-saffron/20 active:scale-[.98]"
          >
            <RotateCcw className="size-3.5 rtl:-scale-x-100" aria-hidden="true" />
            {t('orders.reorder')}
          </button>
        ) : null}
      </div>

      <p className="mt-2 text-[11px] leading-4 text-smoke/80">
        {t('checkout.timeline.hint')}
      </p>
    </section>
  )
}
