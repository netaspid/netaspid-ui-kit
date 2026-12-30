import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Transportation. Supply a profile with three objects and three stages. */
export type CargoPairProps = CompositionProps

const definition = {
  name: 'CargoPair',
  group: 'app-cargo',
  title: 'Record comparison | Transportation',
  preset: ['compare'],
} as const

export function CargoPairView(props: CargoPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
