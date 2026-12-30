import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Vertical tabs. Override the default label and options through props. */
export type VerticalTabsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'VerticalTabs',
  group: 'navigation',
  title: 'Vertical tabs',
  preset: ['nav', 'Profile', ['Team', 'Devices', 'Subscription']],
} as const

export function VerticalTabsView(props: VerticalTabsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
