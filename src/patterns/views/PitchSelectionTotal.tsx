import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchSelectionTotalProps = CompositionProps

const definition = {
  name: 'PitchSelectionTotal',
  group: 'app-pitch',
  title: 'Selection total | Advertising agency',
  preset: ['sum'],
} as const

export function PitchSelectionTotalView(props: PitchSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
