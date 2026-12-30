import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroShareProps = CompositionProps

const definition = {
  name: 'AgroShare',
  group: 'app-agro',
  title: 'Metric breakdown | Greenhouses',
  preset: ['split'],
} as const

export function AgroShareView(props: AgroShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
