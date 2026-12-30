import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Capacity limit. Override the default label and options through props. */
export type PoolQuotaProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PoolQuota',
  group: 'infrastructure',
  title: 'Capacity limit',
  preset: ['range', 'Quota', ['72', '%']],
} as const

export function PoolQuotaView(props: PoolQuotaProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
