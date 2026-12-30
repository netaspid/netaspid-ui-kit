import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Team dashboard. Override the default label and options through props. */
export type TeamDashboardProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TeamDashboard',
  group: 'templates',
  title: 'Team dashboard',
  preset: ['sheet', 'Team', ['Active', 'New', 'Invitations']],
} as const

export function TeamDashboardView(props: TeamDashboardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
