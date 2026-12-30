import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Telecom. Supply a profile with three objects and three stages. */
export type TowerStatusActionProps = CompositionProps

const definition = {
  name: 'TowerStatusAction',
  group: 'app-tower',
  title: 'Status action | Telecom',
  preset: ['action'],
} as const

export function TowerStatusActionView(props: TowerStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
