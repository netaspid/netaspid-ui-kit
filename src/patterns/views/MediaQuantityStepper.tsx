import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Package size / Media planning. Supply a profile with three objects and three stages. */
export type MediaQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'MediaQuantityStepper',
  group: 'app-media',
  title: 'Package size | Media planning',
  preset: ['special0'],
} as const

export function MediaQuantityStepperView(props: MediaQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
