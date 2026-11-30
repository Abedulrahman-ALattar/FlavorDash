import { useLocale } from '../i18n/locale-context'
import { normalizeOptions } from '../utils/customization'

export default function CustomizationSummary({ options, className = '' }) {
  const { t } = useLocale()
  const { size, extras } = normalizeOptions(options)
  const labels = []

  if (size !== 'regular') labels.push(t(`options.size.${size}`))
  extras.forEach((id) => labels.push(t(`options.extra.${id}`)))

  if (labels.length === 0) return null

  return (
    <span className={className}>
      {labels.join(' · ')}
    </span>
  )
}
