import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Share / Team resources. Supply a profile with three objects and three stages. */
export type SprintPercentInputProps = CompositionProps & NavigationProps

const definition = {
  name: 'SprintPercentInput',
  group: 'app-sprint',
  title: 'Share | Team resources',
  preset: ['special1'],
} as const

export function SprintPercentInputView(props: SprintPercentInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
