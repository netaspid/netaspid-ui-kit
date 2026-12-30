import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / On-site service. Supply a profile with three objects and three stages. */
export type FieldProjectionProps = CompositionProps

const definition = {
  name: 'FieldProjection',
  group: 'app-field',
  title: 'Period forecast | On-site service',
  preset: ['forecast'],
} as const

export function FieldProjectionView(props: FieldProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
