import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Hidden tabs. Override the default label and options through props. */
export type TabOverflowProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TabOverflow',
  group: 'navigation',
  title: 'Hidden tabs',
  preset: ['overflow', 'Documents', ['Estimates', 'Brief', 'Plan', 'Sketches', 'Archive']],
} as const

export function TabOverflowView(props: TabOverflowProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
