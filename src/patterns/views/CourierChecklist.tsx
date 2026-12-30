import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierChecklistProps = CompositionProps

const definition = {
  name: 'CourierChecklist',
  group: 'app-courier',
  title: 'Completeness check | Courier delivery',
  preset: ['quality'],
} as const

export function CourierChecklistView(props: CourierChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
