import { useState } from 'react'
import { Ticket, X } from 'lucide-react'
import { useLocale } from '../i18n/locale-context'
import { useShop } from '../state/shop-context'

export default function PromoCode({ showToast }) {
  const { t } = useLocale()
  const { promo, mode, applyPromo, removePromo } = useShop()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = applyPromo(code)

    if (!result.ok) {
      setError(result.error)
      return
    }

    setError('')
    setCode('')
    showToast(t('toast.promoApplied', { code: result.promo.code }))
  }

  if (promo) {
    const pickupShipping = mode === 'pickup' && promo.type === 'shipping'

    return (
      <div className="rounded-2xl border border-sage/20 bg-sage/5 p-3">
        <div className="flex items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-sage">
            <Ticket className="size-3.5" aria-hidden="true" />
            {t('promo.applied', { code: promo.code })}
          </p>
          <button
            type="button"
            onClick={() => {
              removePromo()
              showToast(t('toast.promoRemoved'), 'info')
            }}
            aria-label={t('promo.remove')}
            className="inline-flex size-7 items-center justify-center rounded-full text-smoke transition hover:bg-white/5 hover:text-cream"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-1 text-[11px] text-smoke">
          {promo.type === 'percent'
            ? t('promo.percentOff', { value: promo.value })
            : t('promo.freeShipping')}
          {pickupShipping ? ` · ${t('promo.pickup')}` : ''}
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/[.02] p-3"
    >
      <label htmlFor="promo-code" className="label-xs">
        {t('promo.label')}
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="promo-code"
          value={code}
          onChange={(event) => {
            setCode(event.target.value)
            if (error) setError('')
          }}
          dir="ltr"
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck="false"
          placeholder={t('promo.placeholder')}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'promo-error' : undefined}
          className="field h-10 min-w-0 flex-1 rounded-xl px-3 text-xs uppercase"
        />
        <button
          type="submit"
          className="btn-secondary h-10 shrink-0 px-4 text-xs"
        >
          {t('promo.apply')}
        </button>
      </div>
      {error ? (
        <p id="promo-error" role="alert" className="mt-2 text-[11px] text-ember">
          {t(`promo.${error}`)}
        </p>
      ) : (
        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11px] text-smoke/85">
          <span>{t('promo.hint')}</span>
          <button
            type="button"
            onClick={() => setCode('WELCOME20')}
            className="rounded-full border border-saffron/30 bg-saffron/10 px-2 py-0.5 font-semibold text-saffron transition hover:bg-saffron/20"
          >
            WELCOME20 · 20%
          </button>
        </div>
      )}
    </form>
  )
}
