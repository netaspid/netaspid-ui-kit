import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Air quality. Supply a profile with three objects and three stages. */
export type AirStatusActionProps = CompositionProps

const definition = {
  name: 'AirStatusAction',
  group: 'app-air',
  title: 'Status action | Air quality',
  preset: ['action'],
} as const

export function AirStatusActionView(props: AirStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
