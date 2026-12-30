import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Photo studios. Supply a profile with three objects and three stages. */
export type StudioStatusActionProps = CompositionProps

const definition = {
  name: 'StudioStatusAction',
  group: 'app-studio',
  title: 'Status action | Photo studios',
  preset: ['action'],
} as const

export function StudioStatusActionView(props: StudioStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
