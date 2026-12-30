import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Air quality. Supply a profile with three objects and three stages. */
export type AirSelectionTotalProps = CompositionProps

const definition = {
  name: 'AirSelectionTotal',
  group: 'app-air',
  title: 'Selection total | Air quality',
  preset: ['sum'],
} as const

export function AirSelectionTotalView(props: AirSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
