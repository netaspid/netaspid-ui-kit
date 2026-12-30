import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Filling the disk. Override the default label and options through props. */
export type DiskUsageProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DiskUsage',
  group: 'os',
  title: 'Filling the disk',
  preset: ['stacks', 'Disc', ['Annexes', 'Data', 'Available']],
} as const

export function DiskUsageView(props: DiskUsageProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
