import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Waiting button. Override the default label and options through props. */
export type LoadingButtonProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LoadingButton',
  group: 'basic',
  title: 'Waiting button',
  preset: ['busy', 'Save', ['save']],
} as const

export function LoadingButtonView(props: LoadingButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
