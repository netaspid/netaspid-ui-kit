import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Structure / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudCapacitySegmentsProps = CompositionProps & NavigationProps

const definition = {
  name: 'CloudCapacitySegments',
  group: 'app-cloud',
  title: 'Structure | Cloud resources',
  preset: ['special3'],
} as const

export function CloudCapacitySegmentsView(props: CloudCapacitySegmentsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
