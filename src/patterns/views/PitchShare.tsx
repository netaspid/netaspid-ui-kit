import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchShareProps = CompositionProps

const definition = {
  name: 'PitchShare',
  group: 'app-pitch',
  title: 'Metric breakdown | Advertising agency',
  preset: ['split'],
} as const

export function PitchShareView(props: PitchShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
