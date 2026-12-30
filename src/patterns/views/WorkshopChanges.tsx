import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Production. Supply a profile with three objects and three stages. */
export type WorkshopChangesProps = CompositionProps

const definition = {
  name: 'WorkshopChanges',
  group: 'app-workshop',
  title: 'Change preview | Production',
  preset: ['audit'],
} as const

export function WorkshopChangesView(props: WorkshopChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
