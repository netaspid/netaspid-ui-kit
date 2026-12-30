import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / On-site service. Supply a profile with three objects and three stages. */
export type FieldStatusActionProps = CompositionProps

const definition = {
  name: 'FieldStatusAction',
  group: 'app-field',
  title: 'Status action | On-site service',
  preset: ['action'],
} as const

export function FieldStatusActionView(props: FieldStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
