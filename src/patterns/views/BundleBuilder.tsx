import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Set. Override the default label and options through props. */
export type BundleBuilderProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'BundleBuilder',
  group: 'shop',
  title: 'Set',
  preset: ['multi', 'Set', ['Base', 'Cover', 'Belt']],
} as const

export function BundleBuilderView(props: BundleBuilderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
