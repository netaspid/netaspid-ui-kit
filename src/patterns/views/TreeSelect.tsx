import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Enclosed list. Override the default label and options through props. */
export type TreeSelectProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TreeSelect',
  group: 'forms',
  title: 'Enclosed list',
  preset: ['hierarchy', 'Placement', ['Europe', 'North', 'South', 'Centre']],
} as const

export function TreeSelectView(props: TreeSelectProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
