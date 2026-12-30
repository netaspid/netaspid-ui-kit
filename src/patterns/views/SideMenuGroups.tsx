import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Enclosed menu. Override the default label and options through props. */
export type SideMenuGroupsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SideMenuGroups',
  group: 'navigation',
  title: 'Enclosed menu',
  preset: ['hierarchy', 'Settings', ['Profile', 'Access', 'Notifications', 'Language']],
} as const

export function SideMenuGroupsView(props: SideMenuGroupsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
