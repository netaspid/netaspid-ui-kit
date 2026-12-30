import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalValueFieldProps = CompositionProps

const definition = {
  name: 'MunicipalValueField',
  group: 'app-municipal',
  title: 'Baseline deviation | Urban services',
  preset: ['unit'],
} as const

export function MunicipalValueFieldView(props: MunicipalValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
