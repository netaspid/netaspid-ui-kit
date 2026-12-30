import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Fleet management. Supply a profile with three objects and three stages. */
export type FleetStatusActionProps = CompositionProps

const definition = {
  name: 'FleetStatusAction',
  group: 'app-fleet',
  title: 'Status action | Fleet management',
  preset: ['action'],
} as const

export function FleetStatusActionView(props: FleetStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
