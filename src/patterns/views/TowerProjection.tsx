import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Telecom. Supply a profile with three objects and three stages. */
export type TowerProjectionProps = CompositionProps

const definition = {
  name: 'TowerProjection',
  group: 'app-tower',
  title: 'Period forecast | Telecom',
  preset: ['forecast'],
} as const

export function TowerProjectionView(props: TowerProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
