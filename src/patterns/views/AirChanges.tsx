import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Air quality. Supply a profile with three objects and three stages. */
export type AirChangesProps = CompositionProps

const definition = {
  name: 'AirChanges',
  group: 'app-air',
  title: 'Change preview | Air quality',
  preset: ['audit'],
} as const

export function AirChangesView(props: AirChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
