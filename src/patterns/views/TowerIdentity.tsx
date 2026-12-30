import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Telecom. Supply a profile with three objects and three stages. */
export type TowerIdentityProps = CompositionProps

const definition = {
  name: 'TowerIdentity',
  group: 'app-tower',
  title: 'Item details | Telecom',
  preset: ['identity'],
} as const

export function TowerIdentityView(props: TowerIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
