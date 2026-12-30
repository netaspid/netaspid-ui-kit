import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Release mark. Override the default label and options through props. */
export type DeployMarkerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DeployMarker',
  group: 'monitoring',
  title: 'Release mark',
  preset: ['history', 'Versions', ['v1', 'v2', 'v3', 'v4']],
} as const

export function DeployMarkerView(props: DeployMarkerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
