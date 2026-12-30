import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Support. Supply a profile with three objects and three stages. */
export type SupportShareProps = CompositionProps

const definition = {
  name: 'SupportShare',
  group: 'app-support',
  title: 'Metric breakdown | Support',
  preset: ['split'],
} as const

export function SupportShareView(props: SupportShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
