import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroChangesProps = CompositionProps

const definition = {
  name: 'AgroChanges',
  group: 'app-agro',
  title: 'Change preview | Greenhouses',
  preset: ['audit'],
} as const

export function AgroChangesView(props: AgroChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
