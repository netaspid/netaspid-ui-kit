import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsChangesProps = CompositionProps

const definition = {
  name: 'ReturnsChanges',
  group: 'app-returns',
  title: 'Change preview | Reverse logistics',
  preset: ['audit'],
} as const

export function ReturnsChangesView(props: ReturnsChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
