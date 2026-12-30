import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Sports clubs. Supply a profile with three objects and three stages. */
export type SportStatusActionProps = CompositionProps

const definition = {
  name: 'SportStatusAction',
  group: 'app-sport',
  title: 'Status action | Sports clubs',
  preset: ['action'],
} as const

export function SportStatusActionView(props: SportStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
