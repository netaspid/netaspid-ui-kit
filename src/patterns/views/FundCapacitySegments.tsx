import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Structure / Charity. Supply a profile with three objects and three stages. */
export type FundCapacitySegmentsProps = CompositionProps & NavigationProps

const definition = {
  name: 'FundCapacitySegments',
  group: 'app-fund',
  title: 'Structure | Charity',
  preset: ['special3'],
} as const

export function FundCapacitySegmentsView(props: FundCapacitySegmentsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
