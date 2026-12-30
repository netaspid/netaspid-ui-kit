import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Real estate. Supply a profile with three objects and three stages. */
export type EstatePairProps = CompositionProps

const definition = {
  name: 'EstatePair',
  group: 'app-estate',
  title: 'Record comparison | Real estate',
  preset: ['compare'],
} as const

export function EstatePairView(props: EstatePairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
