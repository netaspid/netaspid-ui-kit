import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierChangesProps = CompositionProps

const definition = {
  name: 'CourierChanges',
  group: 'app-courier',
  title: 'Change preview | Courier delivery',
  preset: ['audit'],
} as const

export function CourierChangesView(props: CourierChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
