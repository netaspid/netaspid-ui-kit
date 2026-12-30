import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Network tests. Override the default label and options through props. */
export type ProbeListProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ProbeList',
  group: 'monitoring',
  title: 'Network tests',
  preset: ['tasks', 'Answers', ['Edge', 'API', 'CDN']],
} as const

export function ProbeListView(props: ProbeListProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
