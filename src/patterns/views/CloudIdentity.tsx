import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudIdentityProps = CompositionProps

const definition = {
  name: 'CloudIdentity',
  group: 'app-cloud',
  title: 'Item details | Cloud resources',
  preset: ['identity'],
} as const

export function CloudIdentityView(props: CloudIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
