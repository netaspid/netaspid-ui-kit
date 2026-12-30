import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / The railway. Supply a profile with three objects and three stages. */
export type RailIdentityProps = CompositionProps

const definition = {
  name: 'RailIdentity',
  group: 'app-rail',
  title: 'Item details | The railway',
  preset: ['identity'],
} as const

export function RailIdentityView(props: RailIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
