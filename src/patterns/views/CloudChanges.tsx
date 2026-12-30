import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudChangesProps = CompositionProps

const definition = {
  name: 'CloudChanges',
  group: 'app-cloud',
  title: 'Change preview | Cloud resources',
  preset: ['audit'],
} as const

export function CloudChangesView(props: CloudChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
