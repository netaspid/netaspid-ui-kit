import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudSelectionTotalProps = CompositionProps

const definition = {
  name: 'CloudSelectionTotal',
  group: 'app-cloud',
  title: 'Selection total | Cloud resources',
  preset: ['sum'],
} as const

export function CloudSelectionTotalView(props: CloudSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
