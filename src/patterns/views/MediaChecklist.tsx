import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Media planning. Supply a profile with three objects and three stages. */
export type MediaChecklistProps = CompositionProps

const definition = {
  name: 'MediaChecklist',
  group: 'app-media',
  title: 'Completeness check | Media planning',
  preset: ['quality'],
} as const

export function MediaChecklistView(props: MediaChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
