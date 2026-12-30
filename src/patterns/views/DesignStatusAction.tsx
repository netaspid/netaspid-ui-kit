import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Designing. Supply a profile with three objects and three stages. */
export type DesignStatusActionProps = CompositionProps

const definition = {
  name: 'DesignStatusAction',
  group: 'app-design',
  title: 'Status action | Designing',
  preset: ['action'],
} as const

export function DesignStatusActionView(props: DesignStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
