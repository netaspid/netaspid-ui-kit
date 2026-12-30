import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Sports clubs. Supply a profile with three objects and three stages. */
export type SportProjectionProps = CompositionProps

const definition = {
  name: 'SportProjection',
  group: 'app-sport',
  title: 'Period forecast | Sports clubs',
  preset: ['forecast'],
} as const

export function SportProjectionView(props: SportProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
