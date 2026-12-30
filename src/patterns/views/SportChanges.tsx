import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Sports clubs. Supply a profile with three objects and three stages. */
export type SportChangesProps = CompositionProps

const definition = {
  name: 'SportChanges',
  group: 'app-sport',
  title: 'Change preview | Sports clubs',
  preset: ['audit'],
} as const

export function SportChangesView(props: SportChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
