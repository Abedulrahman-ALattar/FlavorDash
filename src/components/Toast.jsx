import { useEffect, useRef } from 'react'
import { AlertCircle, Check, Info, X } from 'lucide-react'
import { useLocale } from '../i18n/locale-context'

const supportsPopover =
  typeof HTMLElement !== 'undefined' && 'showPopover' in HTMLElement.prototype

export default function Toast({ toast, onDismiss }) {
  const { t } = useLocale()
  const popoverRef = useRef(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(onDismiss, 3400)
    return () => window.clearTimeout(timer)
  }, [toast, onDismiss])

  useEffect(() => {
    const node = popoverRef.current
    if (!node || !toast || !supportsPopover) return
    if (!node.matches(':popover-open')) {
      try {
        node.showPopover()
      } catch {
        // Older browsers without the Popover API fall back to the fixed layout.
      }
    }
  }, [toast])

  if (!toast) return null

  const Icon = toast.tone === 'error' ? AlertCircle : toast.tone === 'info' ? Info : Check
  const toneClass =
    toast.tone === 'error'
      ? 'bg-ember/15 text-ember'
      : toast.tone === 'info'
        ? 'bg-white/10 text-cream'
        : 'bg-saffron/15 text-saffron'

  return (
    <div
      ref={popoverRef}
      popover={supportsPopover ? 'manual' : undefined}
      className={
        supportsPopover
          ? 'toast-popover'
          : 'pointer-events-none fixed inset-x-0 bottom-20 z-[80] flex justify-center px-4 sm:bottom-5'
      }
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div
        key={toast.id}
        className="toast-in flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-ink-800/95 px-4 py-3 text-sm text-cream shadow-2xl backdrop-blur-md"
      >
        <span
          className={`flex size-8 shrink-0 items-center justify-center rounded-full ${toneClass}`}
        >
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <p className="flex-1 leading-5">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-smoke transition hover:bg-white/5 hover:text-cream"
          aria-label={t('common.close')}
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
