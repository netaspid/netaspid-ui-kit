import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Real estate. Supply a profile with three objects and three stages. */
export type EstateSelectionTotalProps = CompositionProps

const definition = {
  name: 'EstateSelectionTotal',
  group: 'app-estate',
  title: 'Selection total | Real estate',
  preset: ['sum'],
} as const

export function EstateSelectionTotalView(props: EstateSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
