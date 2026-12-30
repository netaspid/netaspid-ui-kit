import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Real estate. Supply a profile with three objects and three stages. */
export type EstateChangesProps = CompositionProps

const definition = {
  name: 'EstateChanges',
  group: 'app-estate',
  title: 'Change preview | Real estate',
  preset: ['audit'],
} as const

export function EstateChangesView(props: EstateChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
