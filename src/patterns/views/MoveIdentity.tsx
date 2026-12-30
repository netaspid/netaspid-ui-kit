import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Relocations. Supply a profile with three objects and three stages. */
export type MoveIdentityProps = CompositionProps

const definition = {
  name: 'MoveIdentity',
  group: 'app-move',
  title: 'Item details | Relocations',
  preset: ['identity'],
} as const

export function MoveIdentityView(props: MoveIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
