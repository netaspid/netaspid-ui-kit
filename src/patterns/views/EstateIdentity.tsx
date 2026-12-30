import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Real estate. Supply a profile with three objects and three stages. */
export type EstateIdentityProps = CompositionProps

const definition = {
  name: 'EstateIdentity',
  group: 'app-estate',
  title: 'Item details | Real estate',
  preset: ['identity'],
} as const

export function EstateIdentityView(props: EstateIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
