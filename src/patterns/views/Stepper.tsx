import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Stages. */
export type StepperProps = ActionProps

const definition = {
  name: 'Stepper',
  group: 'navigation',
  title: 'Stages',
}

export function StepperView(props: StepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
