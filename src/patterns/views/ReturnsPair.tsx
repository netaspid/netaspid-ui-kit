import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsPairProps = CompositionProps

const definition = {
  name: 'ReturnsPair',
  group: 'app-returns',
  title: 'Record comparison | Reverse logistics',
  preset: ['compare'],
} as const

export function ReturnsPairView(props: ReturnsPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
