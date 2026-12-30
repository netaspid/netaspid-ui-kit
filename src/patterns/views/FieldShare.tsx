import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / On-site service. Supply a profile with three objects and three stages. */
export type FieldShareProps = CompositionProps

const definition = {
  name: 'FieldShare',
  group: 'app-field',
  title: 'Metric breakdown | On-site service',
  preset: ['split'],
} as const

export function FieldShareView(props: FieldShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
