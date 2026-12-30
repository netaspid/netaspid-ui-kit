import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Transportation. Supply a profile with three objects and three stages. */
export type CargoShareProps = CompositionProps

const definition = {
  name: 'CargoShare',
  group: 'app-cargo',
  title: 'Metric breakdown | Transportation',
  preset: ['split'],
} as const

export function CargoShareView(props: CargoShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
