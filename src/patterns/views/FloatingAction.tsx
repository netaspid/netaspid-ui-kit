import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Floating action. Override the default label and options through props. */
export type FloatingActionProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FloatingAction',
  group: 'basic',
  title: 'Floating action',
  preset: ['fab', 'Create', ['plus']],
} as const

export function FloatingActionView(props: FloatingActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
