import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Designing. Supply a profile with three objects and three stages. */
export type DesignChangesProps = CompositionProps

const definition = {
  name: 'DesignChanges',
  group: 'app-design',
  title: 'Change preview | Designing',
  preset: ['audit'],
} as const

export function DesignChangesView(props: DesignChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
