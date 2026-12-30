import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Suffixed number. Override the default label and options through props. */
export type UnitMarkProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'UnitMark',
  group: 'basic',
  title: 'Suffixed number',
  preset: ['unit', 'Width', ['128', 'px']],
} as const

export function UnitMarkView(props: UnitMarkProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
