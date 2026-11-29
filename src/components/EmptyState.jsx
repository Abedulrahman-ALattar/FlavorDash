export default function EmptyState({
  icon: Icon,
  title,
  hint,
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center px-6 py-14 text-center ${className}`}
    >
      <div className="mb-5 flex size-16 items-center justify-center rounded-full border border-saffron/20 bg-saffron/10 text-saffron">
        <Icon className="size-7" aria-hidden="true" />
      </div>
      <h3 className="font-display text-2xl text-cream">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-smoke">{hint}</p>
      {actionLabel && onAction ? (
        <button type="button" onClick={onAction} className="btn-primary mt-6">
          {actionLabel}
        </button>
      ) : null}
    </div>
  )
}
