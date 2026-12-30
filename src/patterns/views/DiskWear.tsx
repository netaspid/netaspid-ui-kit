import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Carrier wear and tear. Override the default label and options through props. */
export type DiskWearProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DiskWear',
  group: 'infrastructure',
  title: 'Carrier wear and tear',
  preset: ['ring', 'Resource SSD', ['83', '%']],
} as const

export function DiskWearView(props: DiskWearProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
