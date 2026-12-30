import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Telecom. Supply a profile with three objects and three stages. */
export type TowerChangesProps = CompositionProps

const definition = {
  name: 'TowerChanges',
  group: 'app-tower',
  title: 'Change preview | Telecom',
  preset: ['audit'],
} as const

export function TowerChangesView(props: TowerChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
