import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Project milestones. Override the default label and options through props. */
export type ProjectMilestoneProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ProjectMilestone',
  group: 'patterns',
  title: 'Project milestones',
  preset: ['path', 'Version 2', ['Plan', 'Showdown', 'Launch']],
} as const

export function ProjectMilestoneView(props: ProjectMilestoneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
