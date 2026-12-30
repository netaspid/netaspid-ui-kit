import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Transportation. Supply a profile with three objects and three stages. */
export type CargoChangesProps = CompositionProps

const definition = {
  name: 'CargoChanges',
  group: 'app-cargo',
  title: 'Change preview | Transportation',
  preset: ['audit'],
} as const

export function CargoChangesView(props: CargoChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
