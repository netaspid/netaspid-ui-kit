import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Grants. Supply a profile with three objects and three stages. */
export type GrantChangesProps = CompositionProps

const definition = {
  name: 'GrantChanges',
  group: 'app-grant',
  title: 'Change preview | Grants',
  preset: ['audit'],
} as const

export function GrantChangesView(props: GrantChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
