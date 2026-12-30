import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Available signature. Override the default label and options through props. */
export type VisuallyHiddenProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'VisuallyHidden',
  group: 'basic',
  title: 'Available signature',
  preset: ['a11y', 'Open the archives', ['archive']],
} as const

export function VisuallyHiddenView(props: VisuallyHiddenProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
