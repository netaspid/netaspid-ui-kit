import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudSignalProps = CompositionProps

const definition = {
  name: 'CloudSignal',
  group: 'app-cloud',
  title: 'Analytics dashboard | Cloud resources',
  preset: ['trend'],
} as const

export function CloudSignalView(props: CloudSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
