import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Telecom. Supply a profile with three objects and three stages. */
export type TowerLookupProps = CompositionProps

const definition = {
  name: 'TowerLookup',
  group: 'app-tower',
  title: 'Item lookup | Telecom',
  preset: ['finder'],
} as const

export function TowerLookupView(props: TowerLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
