import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Designing. Supply a profile with three objects and three stages. */
export type DesignIdentityProps = CompositionProps

const definition = {
  name: 'DesignIdentity',
  group: 'app-design',
  title: 'Item details | Designing',
  preset: ['identity'],
} as const

export function DesignIdentityView(props: DesignIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
