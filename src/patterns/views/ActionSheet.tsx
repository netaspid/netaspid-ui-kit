import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Action panel. Override the default label and options through props. */
export type ActionSheetProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ActionSheet',
  group: 'feedback',
  title: 'Action panel',
  preset: ['menu', 'Investment', ['Open', 'Rename', 'Archive']],
} as const

export function ActionSheetView(props: ActionSheetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
