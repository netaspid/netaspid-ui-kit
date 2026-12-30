import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stages / Printing. Supply a profile with three objects and three stages. */
export type PrintFormStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'PrintFormStepper',
  group: 'app-print',
  title: 'Stages | Printing',
  preset: ['special5'],
} as const

export function PrintFormStepperView(props: PrintFormStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
