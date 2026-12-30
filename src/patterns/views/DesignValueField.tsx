import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Designing. Supply a profile with three objects and three stages. */
export type DesignValueFieldProps = CompositionProps

const definition = {
  name: 'DesignValueField',
  group: 'app-design',
  title: 'Baseline deviation | Designing',
  preset: ['unit'],
} as const

export function DesignValueFieldView(props: DesignValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
