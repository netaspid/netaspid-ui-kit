import { Input } from '../base/fields/Input'
import { NumberInput } from '../base/fields/NumberInput'
import { Slider } from '../base/fields/Slider'
import { useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type { CalendarDayProps, IntervalProps, Quantity } from './types'
import { useInterval } from './useInterval'

export function Measure({ unit, ...props }: Quantity) {
  return (
    <div className="ns-row">
      <NumberInput {...props} />
      {unit && <span>{unit}</span>}
    </div>
  )
}
export function Range({ onChange, ...props }: Quantity) {
  const [amount, change] = useValue({ ...props, onChange }, props.min ?? 0)
  return <Slider {...props} value={amount} onChange={(e) => change(e.target.valueAsNumber)} />
}

export function Interval({ min = 0, max = 100, label, ...props }: IntervalProps) {
  const { bounds, start, end } = useInterval(props, min, max)
  const { translate: t } = useLocale()
  return (
    <fieldset className="ns-panel">
      <legend>{label}</legend>
      <Slider
        label={t('Start')}
        min={min}
        max={bounds[1]}
        unit={props.unit}
        step={props.step}
        disabled={props.disabled}
        value={bounds[0]}
        onChange={start}
      />
      <Slider
        label={t('End')}
        min={bounds[0]}
        max={max}
        unit={props.unit}
        step={props.step}
        disabled={props.disabled}
        value={bounds[1]}
        onChange={end}
      />
    </fieldset>
  )
}

export function CalendarDay(props: CalendarDayProps) {
  const [day, change] = useValue(props, '')
  return (
    <Input
      label={props.label}
      type="date"
      disabled={props.disabled}
      min={props.min}
      max={props.max}
      value={day}
      onChange={(e) => change(e.target.value)}
    />
  )
}
