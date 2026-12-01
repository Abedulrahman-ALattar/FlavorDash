import { HeartOff, SearchX } from 'lucide-react'
import { useLocale } from '../i18n/locale-context'
import { useShop } from '../state/shop-context'
import EmptyState from './EmptyState'
import MenuCard from './MenuCard'

export default function MenuGrid({
  dishes,
  savedOnly,
  onReset,
  showToast,
  onOpenDish,
  onOpenDetails,
}) {
  const { t } = useLocale()
  const { favorites } = useShop()

  if (dishes.length === 0) {
    const savedEmpty = savedOnly && favorites.length === 0
    return (
      <EmptyState
        icon={savedEmpty ? HeartOff : SearchX}
        title={
          savedEmpty ? t('menu.emptySavedTitle') : t('menu.emptyTitle')
        }
        hint={savedEmpty ? t('menu.emptySavedHint') : t('menu.emptyHint')}
        actionLabel={t('menu.clearFilters')}
        onAction={onReset}
        className="surface-card"
      />
    )
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {dishes.map((dish, index) => (
        <MenuCard
          key={dish.id}
          dish={dish}
          index={index}
          showToast={showToast}
          onOpenDish={onOpenDish}
          onOpenDetails={onOpenDetails}
        />
      ))}
    </div>
  )
}
