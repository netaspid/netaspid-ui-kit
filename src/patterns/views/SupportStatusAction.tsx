import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Support. Supply a profile with three objects and three stages. */
export type SupportStatusActionProps = CompositionProps

const definition = {
  name: 'SupportStatusAction',
  group: 'app-support',
  title: 'Status action | Support',
  preset: ['action'],
} as const

export function SupportStatusActionView(props: SupportStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
