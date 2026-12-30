export interface SkeletonProps {
  lines?: number
  avatar?: boolean
  label?: string
}

export function Skeleton({ lines = 3, avatar = true, label = 'Загрузка' }: SkeletonProps) {
  return (
    <div className="ns-skeleton" role="status" aria-label={label}>
      {avatar && <span />}
      <div>
        {Array.from({ length: lines }, (_, index) => <span key={index} />)}
      </div>
    </div>
  )
}
