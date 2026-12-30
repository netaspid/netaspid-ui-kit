import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Cleaning area. Override the default label and options through props. */
export type VacuumMapProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'VacuumMap',
  group: 'home',
  title: 'Cleaning area',
  preset: ['map', 'Robot', ['Hall', 'Hall', 'Kitchen']],
} as const

export function VacuumMapView(props: VacuumMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
