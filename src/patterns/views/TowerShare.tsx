import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Telecom. Supply a profile with three objects and three stages. */
export type TowerShareProps = CompositionProps

const definition = {
  name: 'TowerShare',
  group: 'app-tower',
  title: 'Metric breakdown | Telecom',
  preset: ['split'],
} as const

export function TowerShareView(props: TowerShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
