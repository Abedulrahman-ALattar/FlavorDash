import { Moon, Sun } from 'lucide-react'
import { useLocale } from '../i18n/locale-context'
import { useTheme } from '../state/theme-context'

export default function ThemeToggle() {
  const { isLight, toggleTheme } = useTheme()
  const { t } = useLocale()
  const label = t(isLight ? 'a11y.switchToDark' : 'a11y.switchToLight')
  const Icon = isLight ? Moon : Sun

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isLight}
      title={label}
      className="icon-btn size-9 border-white/20"
    >
      <Icon className="size-4" aria-hidden="true" />
    </button>
  )
}
