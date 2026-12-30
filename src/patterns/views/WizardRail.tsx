import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Navigation of the master. Override the default label and options through props. */
export type WizardRailProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'WizardRail',
  group: 'navigation',
  title: 'Navigation of the master',
  preset: ['steps', 'Usage', ['Selection', 'Parameters', 'Launch']],
} as const

export function WizardRailView(props: WizardRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
