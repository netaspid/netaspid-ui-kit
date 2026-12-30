import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Project space. Override the default label and options through props. */
export type ProjectHomeProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ProjectHome',
  group: 'templates',
  title: 'Project space',
  preset: ['sheet', 'Plan', ['Current', 'Closed', 'Delayed']],
} as const

export function ProjectHomeView(props: ProjectHomeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
