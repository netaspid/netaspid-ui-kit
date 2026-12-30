import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Fleet management. Supply a profile with three objects and three stages. */
export type FleetSelectionTotalProps = CompositionProps

const definition = {
  name: 'FleetSelectionTotal',
  group: 'app-fleet',
  title: 'Selection total | Fleet management',
  preset: ['sum'],
} as const

export function FleetSelectionTotalView(props: FleetSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
