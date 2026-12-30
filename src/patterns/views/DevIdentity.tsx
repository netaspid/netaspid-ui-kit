import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Development of software. Supply a profile with three objects and three stages. */
export type DevIdentityProps = CompositionProps

const definition = {
  name: 'DevIdentity',
  group: 'app-dev',
  title: 'Item details | Development of software',
  preset: ['identity'],
} as const

export function DevIdentityView(props: DevIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
