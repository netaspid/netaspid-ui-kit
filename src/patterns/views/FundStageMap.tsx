import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Charity. Supply a profile with three objects and three stages. */
export type FundStageMapProps = CompositionProps

const definition = {
  name: 'FundStageMap',
  group: 'app-fund',
  title: 'Transition matrix | Charity',
  preset: ['matrix'],
} as const

export function FundStageMapView(props: FundStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
