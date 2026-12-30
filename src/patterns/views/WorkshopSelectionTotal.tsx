import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Production. Supply a profile with three objects and three stages. */
export type WorkshopSelectionTotalProps = CompositionProps

const definition = {
  name: 'WorkshopSelectionTotal',
  group: 'app-workshop',
  title: 'Selection total | Production',
  preset: ['sum'],
} as const

export function WorkshopSelectionTotalView(props: WorkshopSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
