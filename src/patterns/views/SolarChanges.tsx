import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Solar power. Supply a profile with three objects and three stages. */
export type SolarChangesProps = CompositionProps

const definition = {
  name: 'SolarChanges',
  group: 'app-solar',
  title: 'Change preview | Solar power',
  preset: ['audit'],
} as const

export function SolarChangesView(props: SolarChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
