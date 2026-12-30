import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Solar power. Supply a profile with three objects and three stages. */
export type SolarIdentityProps = CompositionProps

const definition = {
  name: 'SolarIdentity',
  group: 'app-solar',
  title: 'Item details | Solar power',
  preset: ['identity'],
} as const

export function SolarIdentityView(props: SolarIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
