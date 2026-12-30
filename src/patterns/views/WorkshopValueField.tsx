import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Production. Supply a profile with three objects and three stages. */
export type WorkshopValueFieldProps = CompositionProps

const definition = {
  name: 'WorkshopValueField',
  group: 'app-workshop',
  title: 'Baseline deviation | Production',
  preset: ['unit'],
} as const

export function WorkshopValueFieldView(props: WorkshopValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
