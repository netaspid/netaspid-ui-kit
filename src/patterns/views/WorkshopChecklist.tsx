import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Production. Supply a profile with three objects and three stages. */
export type WorkshopChecklistProps = CompositionProps

const definition = {
  name: 'WorkshopChecklist',
  group: 'app-workshop',
  title: 'Completeness check | Production',
  preset: ['quality'],
} as const

export function WorkshopChecklistView(props: WorkshopChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
