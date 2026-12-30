import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stages / Editorial. Supply a profile with three objects and three stages. */
export type ContentFormStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'ContentFormStepper',
  group: 'app-content',
  title: 'Stages | Editorial',
  preset: ['special5'],
} as const

export function ContentFormStepperView(props: ContentFormStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
