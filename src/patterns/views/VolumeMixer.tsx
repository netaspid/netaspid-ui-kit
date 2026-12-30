import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Micksher. Override the default label and options through props. */
export type VolumeMixerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'VolumeMixer',
  group: 'os',
  title: 'Micksher',
  preset: ['tasks', 'Exits', ['Storage system', 'Calls', 'Media']],
} as const

export function VolumeMixerView(props: VolumeMixerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
