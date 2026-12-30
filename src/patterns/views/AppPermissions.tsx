import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Access to applications. Override the default label and options through props. */
export type AppPermissionsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AppPermissions',
  group: 'os',
  title: 'Access to applications',
  preset: ['tri', 'Browser', ['Camera', 'Sound', 'Location']],
} as const

export function AppPermissionsView(props: AppPermissionsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
