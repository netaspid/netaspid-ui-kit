import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Cache levels. Override the default label and options through props. */
export type CacheTiersProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CacheTiers',
  group: 'infrastructure',
  title: 'Cache levels',
  preset: ['stacks', 'Reading', ['RAM', 'NVMe', 'SSD']],
} as const

export function CacheTiersView(props: CacheTiersProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
