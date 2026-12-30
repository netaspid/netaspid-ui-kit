import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Production. Supply a profile with three objects and three stages. */
export type WorkshopShareProps = CompositionProps

const definition = {
  name: 'WorkshopShare',
  group: 'app-workshop',
  title: 'Metric breakdown | Production',
  preset: ['split'],
} as const

export function WorkshopShareView(props: WorkshopShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
