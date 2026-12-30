import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Home panel. Override the default label and options through props. */
export type HomeDashboardProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'HomeDashboard',
  group: 'templates',
  title: 'Home panel',
  preset: ['gallery', 'My house', ['heater', 'lamp', 'curtains']],
} as const

export function HomeDashboardView(props: HomeDashboardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
