import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudLookupProps = CompositionProps

const definition = {
  name: 'CloudLookup',
  group: 'app-cloud',
  title: 'Item lookup | Cloud resources',
  preset: ['finder'],
} as const

export function CloudLookupView(props: CloudLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
