import { useLocale } from '../../locale/useLocale'
import type { ProgressProps } from './types'

/** Display a value relative to its maximum. */
export function Progress({ label, value, max = 100 }: ProgressProps) {
  const { locale } = useLocale()
  const ratio = Number.isFinite(value) && max > 0 ? Math.max(0, Math.min(1, value / max)) : 0
  return (
    <div className="ns-progress">
      <div>
        <span>{label}</span>
        <b>{new Intl.NumberFormat(locale, { style: 'percent' }).format(ratio)}</b>
      </div>
      <progress aria-label={label} value={ratio} max={1} />
    </div>
  )
}
