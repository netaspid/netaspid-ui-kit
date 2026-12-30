import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Insurance. Supply a profile with three objects and three stages. */
export type PolicyChangesProps = CompositionProps

const definition = {
  name: 'PolicyChanges',
  group: 'app-policy',
  title: 'Change preview | Insurance',
  preset: ['audit'],
} as const

export function PolicyChangesView(props: PolicyChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
