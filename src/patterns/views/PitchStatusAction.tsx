import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchStatusActionProps = CompositionProps

const definition = {
  name: 'PitchStatusAction',
  group: 'app-pitch',
  title: 'Status action | Advertising agency',
  preset: ['action'],
} as const

export function PitchStatusActionView(props: PitchStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
