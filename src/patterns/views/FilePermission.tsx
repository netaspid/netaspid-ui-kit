import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Access to the file. Override the default label and options through props. */
export type FilePermissionProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FilePermission',
  group: 'patterns',
  title: 'Access to the file',
  preset: ['choice', 'Link', ['Just me', 'Team', 'All']],
} as const

export function FilePermissionView(props: FilePermissionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
