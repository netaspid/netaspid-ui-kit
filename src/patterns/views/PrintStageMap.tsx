import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Printing. Supply a profile with three objects and three stages. */
export type PrintStageMapProps = CompositionProps

const definition = {
  name: 'PrintStageMap',
  group: 'app-print',
  title: 'Transition matrix | Printing',
  preset: ['matrix'],
} as const

export function PrintStageMapView(props: PrintStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
