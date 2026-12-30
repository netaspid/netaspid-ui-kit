import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Charity. Supply a profile with three objects and three stages. */
export type FundThresholdProps = CompositionProps

const definition = {
  name: 'FundThreshold',
  group: 'app-fund',
  title: 'Threshold check | Charity',
  preset: ['limit'],
} as const

export function FundThresholdView(props: FundThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
