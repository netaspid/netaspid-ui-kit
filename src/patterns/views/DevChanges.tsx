import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Development of software. Supply a profile with three objects and three stages. */
export type DevChangesProps = CompositionProps

const definition = {
  name: 'DevChanges',
  group: 'app-dev',
  title: 'Change preview | Development of software',
  preset: ['audit'],
} as const

export function DevChangesView(props: DevChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
