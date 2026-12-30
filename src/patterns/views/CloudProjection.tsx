import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudProjectionProps = CompositionProps

const definition = {
  name: 'CloudProjection',
  group: 'app-cloud',
  title: 'Period forecast | Cloud resources',
  preset: ['forecast'],
} as const

export function CloudProjectionView(props: CloudProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
