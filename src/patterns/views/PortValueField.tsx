import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortValueFieldProps = CompositionProps

const definition = {
  name: 'PortValueField',
  group: 'app-port',
  title: 'Baseline deviation | Maritime logistics',
  preset: ['unit'],
} as const

export function PortValueFieldView(props: PortValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
