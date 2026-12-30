import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Media planning. Supply a profile with three objects and three stages. */
export type MediaChangesProps = CompositionProps

const definition = {
  name: 'MediaChanges',
  group: 'app-media',
  title: 'Change preview | Media planning',
  preset: ['audit'],
} as const

export function MediaChangesView(props: MediaChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
