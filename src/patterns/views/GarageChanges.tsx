import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Autoservice. Supply a profile with three objects and three stages. */
export type GarageChangesProps = CompositionProps

const definition = {
  name: 'GarageChanges',
  group: 'app-garage',
  title: 'Change preview | Autoservice',
  preset: ['audit'],
} as const

export function GarageChangesView(props: GarageChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
