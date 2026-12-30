import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortChangesProps = CompositionProps

const definition = {
  name: 'PortChanges',
  group: 'app-port',
  title: 'Change preview | Maritime logistics',
  preset: ['audit'],
} as const

export function PortChangesView(props: PortChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
