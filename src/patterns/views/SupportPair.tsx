import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Support. Supply a profile with three objects and three stages. */
export type SupportPairProps = CompositionProps

const definition = {
  name: 'SupportPair',
  group: 'app-support',
  title: 'Record comparison | Support',
  preset: ['compare'],
} as const

export function SupportPairView(props: SupportPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
