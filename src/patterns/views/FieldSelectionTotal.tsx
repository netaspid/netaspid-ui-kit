import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / On-site service. Supply a profile with three objects and three stages. */
export type FieldSelectionTotalProps = CompositionProps

const definition = {
  name: 'FieldSelectionTotal',
  group: 'app-field',
  title: 'Selection total | On-site service',
  preset: ['sum'],
} as const

export function FieldSelectionTotalView(props: FieldSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
