import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Sports clubs. Supply a profile with three objects and three stages. */
export type SportSelectionTotalProps = CompositionProps

const definition = {
  name: 'SportSelectionTotal',
  group: 'app-sport',
  title: 'Selection total | Sports clubs',
  preset: ['sum'],
} as const

export function SportSelectionTotalView(props: SportSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
