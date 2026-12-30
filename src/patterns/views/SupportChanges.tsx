import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Support. Supply a profile with three objects and three stages. */
export type SupportChangesProps = CompositionProps

const definition = {
  name: 'SupportChanges',
  group: 'app-support',
  title: 'Change preview | Support',
  preset: ['audit'],
} as const

export function SupportChangesView(props: SupportChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
