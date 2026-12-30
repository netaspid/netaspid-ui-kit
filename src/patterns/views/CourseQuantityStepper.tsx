import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Places / Online learning. Supply a profile with three objects and three stages. */
export type CourseQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'CourseQuantityStepper',
  group: 'app-course',
  title: 'Places | Online learning',
  preset: ['special5'],
} as const

export function CourseQuantityStepperView(props: CourseQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
