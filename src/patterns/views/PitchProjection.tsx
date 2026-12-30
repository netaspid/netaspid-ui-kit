import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchProjectionProps = CompositionProps

const definition = {
  name: 'PitchProjection',
  group: 'app-pitch',
  title: 'Period forecast | Advertising agency',
  preset: ['forecast'],
} as const

export function PitchProjectionView(props: PitchProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
