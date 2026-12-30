import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Photo studios. Supply a profile with three objects and three stages. */
export type StudioIdentityProps = CompositionProps

const definition = {
  name: 'StudioIdentity',
  group: 'app-studio',
  title: 'Item details | Photo studios',
  preset: ['identity'],
} as const

export function StudioIdentityView(props: StudioIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
