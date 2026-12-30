import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Solar power. Supply a profile with three objects and three stages. */
export type SolarStatusActionProps = CompositionProps

const definition = {
  name: 'SolarStatusAction',
  group: 'app-solar',
  title: 'Status action | Solar power',
  preset: ['action'],
} as const

export function SolarStatusActionView(props: SolarStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
