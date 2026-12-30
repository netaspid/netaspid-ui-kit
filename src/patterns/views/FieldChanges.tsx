import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / On-site service. Supply a profile with three objects and three stages. */
export type FieldChangesProps = CompositionProps

const definition = {
  name: 'FieldChanges',
  group: 'app-field',
  title: 'Change preview | On-site service',
  preset: ['audit'],
} as const

export function FieldChangesView(props: FieldChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
