import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudPairProps = CompositionProps

const definition = {
  name: 'CloudPair',
  group: 'app-cloud',
  title: 'Record comparison | Cloud resources',
  preset: ['compare'],
} as const

export function CloudPairView(props: CloudPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
