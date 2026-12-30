import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildIdentityProps = CompositionProps

const definition = {
  name: 'BuildIdentity',
  group: 'app-build',
  title: 'Item details | Assembling systems',
  preset: ['identity'],
} as const

export function BuildIdentityView(props: BuildIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
