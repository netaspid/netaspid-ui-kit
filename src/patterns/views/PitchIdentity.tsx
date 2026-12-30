import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchIdentityProps = CompositionProps

const definition = {
  name: 'PitchIdentity',
  group: 'app-pitch',
  title: 'Item details | Advertising agency',
  preset: ['identity'],
} as const

export function PitchIdentityView(props: PitchIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
