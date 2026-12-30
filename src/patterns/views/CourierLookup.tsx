import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierLookupProps = CompositionProps

const definition = {
  name: 'CourierLookup',
  group: 'app-courier',
  title: 'Item lookup | Courier delivery',
  preset: ['finder'],
} as const

export function CourierLookupView(props: CourierLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
