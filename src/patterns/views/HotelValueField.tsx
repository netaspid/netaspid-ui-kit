import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Hotels. Supply a profile with three objects and three stages. */
export type HotelValueFieldProps = CompositionProps

const definition = {
  name: 'HotelValueField',
  group: 'app-hotel',
  title: 'Baseline deviation | Hotels',
  preset: ['unit'],
} as const

export function HotelValueFieldView(props: HotelValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
