import { useEffect, useState } from 'react'
import { Check, ChefHat, CheckCircle2, RotateCcw, ShoppingBag, Truck } from 'lucide-react'
import { useLocale } from '../i18n/locale-context'
import { formatNumber } from '../utils/format'

const STAGE_SECONDS = 10

const TRACKER_TIMELINES = {
  delivery: [
    { labelKey: 'confirmed', icon: Check, eta: [20, 30] },
    { labelKey: 'preparing', icon: ChefHat, eta: [15, 25] },
    { labelKey: 'outForDelivery', icon: Truck, eta: [5, 10] },
    { labelKey: 'delivered', icon: CheckCircle2, eta: [0, 2] },
  ],
  pickup: [
    { labelKey: 'confirmed', icon: Check, eta: [25, 35] },
    { labelKey: 'preparing', icon: ChefHat, eta: [10, 20] },
    { labelKey: 'readyForPickup', icon: ShoppingBag, eta: [5, 15] },
    { labelKey: 'pickedUp', icon: CheckCircle2, eta: [0, 3] },
  ],
}

export default function LiveOrderStatusTracker({
  mode,
  order,
  onReorder,
  initialStage = 0,
}) {
  const { locale, t } = useLocale()
  const stages = TRACKER_TIMELINES[mode] || TRACKER_TIMELINES.delivery
  const lastStage = stages.length - 1
  const [stage, setStage] = useState(() =>
    Math.min(Math.max(0, initialStage), lastStage),
  )
  const [elapsed, setElapsed] = useState(0)
  const atFinalStage = stage === lastStage
  const remaining = Math.max(0, STAGE_SECONDS - elapsed)
  const overallProgress = atFinalStage
    ? 100
    : Math.round(((stage + elapsed / STAGE_SECONDS) / stages.length) * 100)

  useEffect(() => {
    if (atFinalStage) return undefined
    const startedAt = Date.now()
    const timer = window.setInterval(() => {
      const seconds = Math.floor((Date.now() - startedAt) / 1000)
      if (seconds >= STAGE_SECONDS) {
        setElapsed(0)
        setStage((current) => Math.min(current + 1, lastStage))
      } else {
        setElapsed(seconds)
      }
    }, 250)
    return () => window.clearInterval(timer)
  }, [atFinalStage, lastStage, stage])

  const advance = () => {
    setElapsed(0)
    setStage((current) => Math.min(current + 1, lastStage))
  }

  return (
    <section
      aria-label={t('checkout.timeline.label')}
      className="mx-auto mt-6 max-w-md text-start"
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

      <div
        role="progressbar"
        aria-label={t('checkout.timeline.progressLabel')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={overallProgress}
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"
      >
        <div
          className="h-full rounded-full bg-saffron transition-[width] duration-700"
          style={{ width: `${overallProgress}%` }}
        />
      </div>

      <ol className="mt-4 grid gap-2 sm:grid-cols-2">
        {stages.map(({ labelKey, icon: Icon, eta }, index) => {
          const done = index < stage
          const current = index === stage
          return (
            <li
              key={labelKey}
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
                <span className="block truncate">
                  {t(`checkout.timeline.${labelKey}`)}
                </span>
                <span className="mt-0.5 block text-[10px] font-normal tabular-nums text-smoke">
                  {t('checkout.timeline.etaRange', {
                    from: formatNumber(eta[0], locale),
                    to: formatNumber(eta[1], locale),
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
        <p className="text-[11px] tabular-nums text-smoke" aria-live="polite">
          {atFinalStage
            ? t('checkout.timeline.completeHint')
            : t('checkout.timeline.nextUpdate', {
                seconds: formatNumber(remaining, locale),
              })}
        </p>
      </div>

      {onReorder && order ? (
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onReorder(order)}
            className="inline-flex items-center gap-1.5 rounded-full border border-saffron/40 bg-saffron/10 px-3 py-2 text-[11px] font-semibold text-saffron transition hover:bg-saffron/20 active:scale-[.98]"
          >
            <RotateCcw className="size-3.5 rtl:-scale-x-100" aria-hidden="true" />
            {t('orders.reorder')}
          </button>
        </div>
      ) : null}

      <p className="mt-2 text-[11px] leading-4 text-smoke/80">
        {t('checkout.timeline.hint')}
      </p>
    </section>
  )
}