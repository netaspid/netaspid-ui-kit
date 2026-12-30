import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Firmware line. Override the default label and options through props. */
export type FirmwareQueueProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FirmwareQueue',
  group: 'infrastructure',
  title: 'Firmware line',
  preset: ['queue', 'Updates', ['Fees', 'Controller', 'Module']],
} as const

export function FirmwareQueueView(props: FirmwareQueueProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
