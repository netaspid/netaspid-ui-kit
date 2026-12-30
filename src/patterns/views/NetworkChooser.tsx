import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Available networks. Override the default label and options through props. */
export type NetworkChooserProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'NetworkChooser',
  group: 'os',
  title: 'Available networks',
  preset: ['select', 'Wi-Fi', ['Studio', 'Guest', 'Mobile']],
} as const

export function NetworkChooserView(props: NetworkChooserProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
