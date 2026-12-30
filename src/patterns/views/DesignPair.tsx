import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Designing. Supply a profile with three objects and three stages. */
export type DesignPairProps = CompositionProps

const definition = {
  name: 'DesignPair',
  group: 'app-design',
  title: 'Record comparison | Designing',
  preset: ['compare'],
} as const

export function DesignPairView(props: DesignPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
