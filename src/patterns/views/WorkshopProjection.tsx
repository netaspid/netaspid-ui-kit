import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Production. Supply a profile with three objects and three stages. */
export type WorkshopProjectionProps = CompositionProps

const definition = {
  name: 'WorkshopProjection',
  group: 'app-workshop',
  title: 'Period forecast | Production',
  preset: ['forecast'],
} as const

export function WorkshopProjectionView(props: WorkshopProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
