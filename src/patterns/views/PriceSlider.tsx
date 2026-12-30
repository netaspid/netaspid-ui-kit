import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Volume tariff. Override the default label and options through props. */
export type PriceSliderProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PriceSlider',
  group: 'landing',
  title: 'Volume tariff',
  preset: ['range', 'Users', ['35', 'people.']],
} as const

export function PriceSliderView(props: PriceSliderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
