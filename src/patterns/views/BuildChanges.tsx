import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildChangesProps = CompositionProps

const definition = {
  name: 'BuildChanges',
  group: 'app-build',
  title: 'Change preview | Assembling systems',
  preset: ['audit'],
} as const

export function BuildChangesView(props: BuildChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
