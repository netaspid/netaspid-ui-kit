import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Provision of curtains. Override the default label and options through props. */
export type CurtainPositionProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CurtainPosition',
  group: 'home',
  title: 'Provision of curtains',
  preset: ['range', 'Open', ['54', '%']],
} as const

export function CurtainPositionView(props: CurtainPositionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
