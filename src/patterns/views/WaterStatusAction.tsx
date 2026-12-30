import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Water supply. Supply a profile with three objects and three stages. */
export type WaterStatusActionProps = CompositionProps

const definition = {
  name: 'WaterStatusAction',
  group: 'app-water',
  title: 'Status action | Water supply',
  preset: ['action'],
} as const

export function WaterStatusActionView(props: WaterStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
