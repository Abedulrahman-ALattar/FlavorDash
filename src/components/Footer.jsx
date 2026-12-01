import {
  ArrowUp,
  Clock,
  Code2,
  MapPin,
  Receipt,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { useLocale } from '../i18n/locale-context'

const CURRENT_YEAR = new Date().getFullYear()

function Shortcut({ keys, label }) {
  return (
    <li className="flex items-center gap-2">
      <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-cream">
        {keys}
      </kbd>
      <span>{label}</span>
    </li>
  )
}

export default function Footer({
  onOpenCart,
  onOpenOrders,
  onTrackOrder,
  onOpenBuildNotes,
  onBackToTop,
}) {
  const { t } = useLocale()
  const year = CURRENT_YEAR

  return (
    <footer className="border-t border-white/10 bg-ink-900/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-display text-2xl text-cream">{t('brand.name')}</p>
          <p className="mt-1 text-sm text-smoke">{t('footer.tagline')}</p>
          <p className="mt-4 max-w-sm text-[11px] leading-5 text-smoke/85">
            {t('footer.demo')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 text-xs">
          <div>
            <p className="label-xs">{t('footer.hoursLabel')}</p>
            <p className="mt-2 flex items-start gap-2 text-smoke">
              <Clock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              {t('footer.hours')}
            </p>
            <p className="mt-3 flex items-start gap-2 text-smoke">
              <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              {t('footer.address')}
            </p>
          </div>
          <div>
            <p className="label-xs">{t('footer.shortcuts')}</p>
            <ul className="mt-2 space-y-1.5 text-smoke">
              <Shortcut keys="/" label={t('footer.search')} />
              <Shortcut keys="C" label={t('footer.cart')} />
              <Shortcut keys="Esc" label={t('footer.close')} />
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-stretch gap-2 md:items-end">
          <button
            type="button"
            onClick={onTrackOrder}
            className="btn-secondary px-4 py-2 text-xs"
          >
            <Truck className="size-3.5" aria-hidden="true" />
            {t('nav.trackOrder')}
          </button>
          <button
            type="button"
            onClick={onOpenOrders}
            className="btn-secondary px-4 py-2 text-xs"
          >
            <Receipt className="size-3.5" aria-hidden="true" />
            {t('footer.orders')}
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            className="btn-secondary px-4 py-2 text-xs"
          >
            <ShoppingBag className="size-3.5" aria-hidden="true" />
            {t('footer.cart')}
          </button>
          <button
            type="button"
            onClick={onOpenBuildNotes}
            className="mt-1 inline-flex items-center justify-center gap-1.5 self-start text-[11px] font-medium text-smoke/80 transition hover:text-saffron md:self-end"
          >
            <Code2 className="size-3.5" aria-hidden="true" />
            {t('buildNotes.trigger')}
          </button>
          <button
            type="button"
            onClick={onBackToTop}
            className="mt-2 inline-flex items-center gap-1 self-start text-[11px] text-smoke transition hover:text-cream md:self-end"
          >
            <ArrowUp className="size-3.5" aria-hidden="true" />
            {t('footer.backToTop')}
          </button>
        </div>
      </div>

      <div className="border-t border-white/5 px-4 py-4 text-center text-[11px] text-smoke/75">
        {t('footer.rights', { year })}
      </div>
    </footer>
  )
}
