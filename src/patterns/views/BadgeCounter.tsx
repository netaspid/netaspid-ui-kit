import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Indicator of quantity. Override the default label and options through props. */
export type BadgeCounterProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'BadgeCounter',
  group: 'basic',
  title: 'Indicator of quantity',
  preset: ['badge', 'Updates', ['bell']],
} as const

export function BadgeCounterView(props: BadgeCounterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
