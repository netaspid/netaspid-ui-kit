import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudStatusActionProps = CompositionProps

const definition = {
  name: 'CloudStatusAction',
  group: 'app-cloud',
  title: 'Status action | Cloud resources',
  preset: ['action'],
} as const

export function CloudStatusActionView(props: CloudStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
