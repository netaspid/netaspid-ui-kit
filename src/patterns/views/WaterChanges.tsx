import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Water supply. Supply a profile with three objects and three stages. */
export type WaterChangesProps = CompositionProps

const definition = {
  name: 'WaterChanges',
  group: 'app-water',
  title: 'Change preview | Water supply',
  preset: ['audit'],
} as const

export function WaterChangesView(props: WaterChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
