import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Scale of the canvas. Override the default label and options through props. */
export type ZoomControlProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ZoomControl',
  group: 'advanced',
  title: 'Scale of the canvas',
  preset: ['range', 'Size', ['75', '%']],
} as const

export function ZoomControlView(props: ZoomControlProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
