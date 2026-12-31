import { useLocale } from '../../locale/useLocale'
import type { RangePickerProps } from './types'
import { useRangePicker } from './useFields'

export function RangePicker(props: RangePickerProps) {
  const { names, disabled } = props
  const { id, begin, finish, ref, invalid, changeStart, changeEnd } = useRangePicker(props)
  const { translate: t } = useLocale()
  return (
    <div className="ns-range" ref={ref}>
      <div>
        <input
          type="date"
          disabled={disabled}
          name={names?.[0]}
          className="ns-input"
          aria-label={t('Start date')}
          aria-describedby={id}
          value={begin}
          onChange={changeStart}
        />
        <input
          type="date"
          disabled={disabled}
          name={names?.[1]}
          min={begin || undefined}
          className="ns-input"
          aria-label={t('End date')}
          aria-describedby={id}
          value={finish}
          aria-invalid={invalid}
          onChange={changeEnd}
        />
      </div>
      <output id={id}>
        {!begin || !finish
          ? t('Enter both dates')
          : invalid
            ? t('End date precedes start date')
            : t('Date range selected')}
      </output>
    </div>
  )
}
