import { useLocale } from './LocaleProvider'
import { useId, useState } from 'react'
export interface RangePickerProps {
  start?: string
  end?: string
  onChange?: (start: string, end: string) => void
}

export function RangePicker({ start = '', end = '', onChange }: RangePickerProps) {
  const { translate: t } = useLocale()
  const id = useId()
  const [begin, setBegin] = useState(start)
  const [finish, setFinish] = useState(end)
  const invalid = Boolean(begin && finish && finish < begin)
  return (
    <div className="ns-range">
      <div>
        <input type="date" className="ns-input" aria-label={t('Start date')} aria-describedby={id} value={begin}
          onChange={event => { setBegin(event.target.value); onChange?.(event.target.value, finish) }} />
        <input type="date" className="ns-input" aria-label={t('End date')} aria-describedby={id} value={finish}
          aria-invalid={invalid} onChange={event => { setFinish(event.target.value); onChange?.(begin, event.target.value) }} />
      </div>
      <output id={id}>{!begin || !finish ? t('Enter both dates') : invalid ? t('End date precedes start date') : t('Date range selected')}</output>
    </div>
  )
}
