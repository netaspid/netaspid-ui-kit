import { useLocale } from './LocaleProvider'
/** Props for Skeleton. */
export interface SkeletonProps {
  /** Number of placeholder lines. Defaults to three. */
  lines?: number
  /** Include a circular avatar placeholder. Defaults to true. */
  avatar?: boolean
  /** Label for the control. */
  label?: string
}

/** Reserve space for loading content. */
export function Skeleton({ lines = 3, avatar = true, label: customLabel }: SkeletonProps) {
  const { translate: t } = useLocale()
  const label = customLabel ?? t('Loading')
  return (
    <div className="ns-skeleton" role="status" aria-label={label}>
      {avatar && <span />}
      <div>
        {Array.from({ length: lines }, (_, index) => <span key={index} />)}
      </div>
    </div>
  )
}
