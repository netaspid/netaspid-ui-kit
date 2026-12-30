import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierStatusActionProps = CompositionProps

const definition = {
  name: 'CourierStatusAction',
  group: 'app-courier',
  title: 'Status action | Courier delivery',
  preset: ['action'],
} as const

export function CourierStatusActionView(props: CourierStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
