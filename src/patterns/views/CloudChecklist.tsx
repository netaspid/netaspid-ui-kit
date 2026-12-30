import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudChecklistProps = CompositionProps

const definition = {
  name: 'CloudChecklist',
  group: 'app-cloud',
  title: 'Completeness check | Cloud resources',
  preset: ['quality'],
} as const

export function CloudChecklistView(props: CloudChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
