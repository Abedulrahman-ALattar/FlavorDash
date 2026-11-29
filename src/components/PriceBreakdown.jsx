import { useLocale } from '../i18n/locale-context'
import Money from './Money'

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-smoke">{label}</span>
      <span className="font-medium text-cream">{value}</span>
    </div>
  )
}

export default function PriceBreakdown({ totals, mode, className = '' }) {
  const { t } = useLocale()

  return (
    <div className={`space-y-2.5 text-sm ${className}`}>
      <Row label={t('cart.subtotal')} value={<Money value={totals.subtotal} />} />
      {totals.discount > 0 ? (
        <Row
          label={t('cart.discount')}
          value={
            <span className="text-sage">
              − <Money value={totals.discount} />
            </span>
          }
        />
      ) : null}
      <Row
        label={mode === 'pickup' ? t('cart.pickup') : t('cart.delivery')}
        value={
          totals.deliveryFee === 0 ? (
            <span className="text-sage">{t('cart.free')}</span>
          ) : (
            <Money value={totals.deliveryFee} />
          )
        }
      />
      <Row label={t('cart.tax')} value={<Money value={totals.tax} />} />
      <div className="border-t border-white/10 pt-3">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-cream">
            {t('cart.estimated')}
          </span>
          <Money
            value={totals.total}
            className="text-lg font-semibold text-cream"
          />
        </div>
      </div>
    </div>
  )
}
