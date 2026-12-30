import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Real estate. Supply a profile with three objects and three stages. */
export type EstateStatusActionProps = CompositionProps

const definition = {
  name: 'EstateStatusAction',
  group: 'app-estate',
  title: 'Status action | Real estate',
  preset: ['action'],
} as const

export function EstateStatusActionView(props: EstateStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
