import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Sports clubs. Supply a profile with three objects and three stages. */
export type SportIdentityProps = CompositionProps

const definition = {
  name: 'SportIdentity',
  group: 'app-sport',
  title: 'Item details | Sports clubs',
  preset: ['identity'],
} as const

export function SportIdentityView(props: SportIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
