import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Designing. Supply a profile with three objects and three stages. */
export type DesignSelectionTotalProps = CompositionProps

const definition = {
  name: 'DesignSelectionTotal',
  group: 'app-design',
  title: 'Selection total | Designing',
  preset: ['sum'],
} as const

export function DesignSelectionTotalView(props: DesignSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
