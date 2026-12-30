import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsStatusActionProps = CompositionProps

const definition = {
  name: 'ReturnsStatusAction',
  group: 'app-returns',
  title: 'Status action | Reverse logistics',
  preset: ['action'],
} as const

export function ReturnsStatusActionView(props: ReturnsStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
