import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsIdentityProps = CompositionProps

const definition = {
  name: 'ReturnsIdentity',
  group: 'app-returns',
  title: 'Item details | Reverse logistics',
  preset: ['identity'],
} as const

export function ReturnsIdentityView(props: ReturnsIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
