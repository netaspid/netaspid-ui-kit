import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroProjectionProps = CompositionProps

const definition = {
  name: 'AgroProjection',
  group: 'app-agro',
  title: 'Period forecast | Greenhouses',
  preset: ['forecast'],
} as const

export function AgroProjectionView(props: AgroProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
