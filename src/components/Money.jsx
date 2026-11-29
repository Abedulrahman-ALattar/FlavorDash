import { formatCurrency } from '../utils/format'

export default function Money({ value, className = '' }) {
  return (
    <bdi dir="ltr" className={`tabular-nums ${className}`}>
      {formatCurrency(value)}
    </bdi>
  )
}
