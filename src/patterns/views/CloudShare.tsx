import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudShareProps = CompositionProps

const definition = {
  name: 'CloudShare',
  group: 'app-cloud',
  title: 'Metric breakdown | Cloud resources',
  preset: ['split'],
} as const

export function CloudShareView(props: CloudShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
