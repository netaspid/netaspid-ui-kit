import { useLocale } from './LocaleProvider'
export interface SkeletonProps {
  lines?: number
  avatar?: boolean
  label?: string
}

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
