import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Team resources. Supply a profile with three objects and three stages. */
export type SprintIdentityProps = CompositionProps

const definition = {
  name: 'SprintIdentity',
  group: 'app-sprint',
  title: 'Item details | Team resources',
  preset: ['identity'],
} as const

export function SprintIdentityView(props: SprintIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
