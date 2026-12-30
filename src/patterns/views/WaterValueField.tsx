import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Water supply. Supply a profile with three objects and three stages. */
export type WaterValueFieldProps = CompositionProps

const definition = {
  name: 'WaterValueField',
  group: 'app-water',
  title: 'Baseline deviation | Water supply',
  preset: ['unit'],
} as const

export function WaterValueFieldView(props: WaterValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
