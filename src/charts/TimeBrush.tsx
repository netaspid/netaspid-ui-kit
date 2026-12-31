import { Interval } from '../controls/Numbers'
import { useLocale } from '../locale/useLocale'
import { TimeSeries } from './Series'
import type { TimeBrushProps } from './types'
import { useTimeBrush } from './useTimeBrush'

export function TimeBrush(options: TimeBrushProps) {
  const { length, interval, change, chart } = useTimeBrush(options)
  const { translate: t } = useLocale()
  return (
    <div className="ns-stack">
      <TimeSeries {...chart} />
      {length > 1 && (
        <Interval label={t('Interval')} unit="" min={0} max={length - 1} value={interval} onChange={change} />
      )}
    </div>
  )
}
