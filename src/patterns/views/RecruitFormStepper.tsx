import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stages / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitFormStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'RecruitFormStepper',
  group: 'app-recruit',
  title: 'Stages | Staff selection',
  preset: ['special5'],
} as const

export function RecruitFormStepperView(props: RecruitFormStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
