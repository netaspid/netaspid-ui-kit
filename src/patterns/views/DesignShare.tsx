import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Designing. Supply a profile with three objects and three stages. */
export type DesignShareProps = CompositionProps

const definition = {
  name: 'DesignShare',
  group: 'app-design',
  title: 'Metric breakdown | Designing',
  preset: ['split'],
} as const

export function DesignShareView(props: DesignShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
