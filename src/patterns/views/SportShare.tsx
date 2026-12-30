import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Sports clubs. Supply a profile with three objects and three stages. */
export type SportShareProps = CompositionProps

const definition = {
  name: 'SportShare',
  group: 'app-sport',
  title: 'Metric breakdown | Sports clubs',
  preset: ['split'],
} as const

export function SportShareView(props: SportShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
