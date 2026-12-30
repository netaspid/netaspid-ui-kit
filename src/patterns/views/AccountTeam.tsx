import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Client team. Override the default label and options through props. */
export type AccountTeamProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AccountTeam',
  group: 'crm',
  title: 'Client team',
  preset: ['team', 'Accompanyment', ['Vera Lee', 'Peter Somov', 'Mira Snowy']],
} as const

export function AccountTeamView(props: AccountTeamProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
