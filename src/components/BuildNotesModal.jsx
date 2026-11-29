import {
  Accessibility,
  ArrowUpDown,
  Eye,
  FlaskConical,
  Info,
  Keyboard,
  Languages,
  ListChecks,
  Palette,
  ShoppingBasket,
  Sparkles,
  X,
} from 'lucide-react'
import { useLocale } from '../i18n/locale-context'
import ModalShell from './ModalShell'

const HIGHLIGHTS = [
  {
    icon: Languages,
    titleKey: 'buildNotes.highlights.bilingual.title',
    bodyKey: 'buildNotes.highlights.bilingual.body',
  },
  {
    icon: Palette,
    titleKey: 'buildNotes.highlights.art.title',
    bodyKey: 'buildNotes.highlights.art.body',
  },
  {
    icon: Eye,
    titleKey: 'buildNotes.highlights.quickView.title',
    bodyKey: 'buildNotes.highlights.quickView.body',
  },
  {
    icon: Sparkles,
    titleKey: 'buildNotes.highlights.suggestions.title',
    bodyKey: 'buildNotes.highlights.suggestions.body',
  },
  {
    icon: ArrowUpDown,
    titleKey: 'buildNotes.highlights.sorting.title',
    bodyKey: 'buildNotes.highlights.sorting.body',
  },
  {
    icon: ShoppingBasket,
    titleKey: 'buildNotes.highlights.pairing.title',
    bodyKey: 'buildNotes.highlights.pairing.body',
  },
  {
    icon: ListChecks,
    titleKey: 'buildNotes.highlights.timeline.title',
    bodyKey: 'buildNotes.highlights.timeline.body',
  },
  {
    icon: Accessibility,
    titleKey: 'buildNotes.highlights.a11y.title',
    bodyKey: 'buildNotes.highlights.a11y.body',
  },
  {
    icon: Keyboard,
    titleKey: 'buildNotes.highlights.shortcuts.title',
    bodyKey: 'buildNotes.highlights.shortcuts.body',
  },
  {
    icon: FlaskConical,
    titleKey: 'buildNotes.highlights.tests.title',
    bodyKey: 'buildNotes.highlights.tests.body',
  },
]

export default function BuildNotesModal({ open, onClose }) {
  const { t } = useLocale()

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      side="center"
      labelledBy="build-notes-title"
    >
      <div className="flex max-h-[min(90vh,920px)] flex-col">
        <header className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-start gap-3">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-2xl border border-saffron/30 bg-saffron/10 text-saffron">
              <Info className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="label-xs">{t('buildNotes.subtitle')}</p>
              <h2
                id="build-notes-title"
                className="mt-1 font-display text-2xl text-cream"
              >
                {t('buildNotes.title')}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('buildNotes.close')}
            className="icon-btn"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </header>

        <div className="quick-view-scroll min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <p className="text-sm leading-6 text-cream/80">{t('buildNotes.intro')}</p>

          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {HIGHLIGHTS.map(({ icon: Icon, titleKey, bodyKey }) => (
              <li
                key={titleKey}
                className="rounded-2xl border border-white/10 bg-white/[.02] p-4"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-xl border border-saffron/20 bg-saffron/10 text-saffron">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-cream">
                  {t(titleKey)}
                </h3>
                <p className="mt-1 text-xs leading-5 text-smoke">{t(bodyKey)}</p>
              </li>
            ))}
          </ul>

          <div className="mt-5 rounded-2xl border border-saffron/20 bg-saffron/[.04] p-4">
            <p className="label-xs text-saffron">{t('buildNotes.stackLabel')}</p>
            <p
              dir="ltr"
              className="mt-1.5 text-xs leading-5 text-cream/85"
            >
              {t('buildNotes.stack')}
            </p>
          </div>
        </div>

        <footer className="border-t border-white/10 px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary w-full justify-center"
          >
            {t('buildNotes.close')}
          </button>
        </footer>
      </div>
    </ModalShell>
  )
}
