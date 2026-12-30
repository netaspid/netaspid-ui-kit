import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Container of proportions. Override the default label and options through props. */
export type RatioBoxProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RatioBox',
  group: 'basic',
  title: 'Container of proportions',
  preset: ['aspect', 'Cover', ['16∶9', '4∶3', '1∶1']],
} as const

export function RatioBoxView(props: RatioBoxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
