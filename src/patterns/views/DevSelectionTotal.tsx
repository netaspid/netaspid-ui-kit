import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Development of software. Supply a profile with three objects and three stages. */
export type DevSelectionTotalProps = CompositionProps

const definition = {
  name: 'DevSelectionTotal',
  group: 'app-dev',
  title: 'Selection total | Development of software',
  preset: ['sum'],
} as const

export function DevSelectionTotalView(props: DevSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
