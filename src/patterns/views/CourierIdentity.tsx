import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierIdentityProps = CompositionProps

const definition = {
  name: 'CourierIdentity',
  group: 'app-courier',
  title: 'Item details | Courier delivery',
  preset: ['identity'],
} as const

export function CourierIdentityView(props: CourierIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
