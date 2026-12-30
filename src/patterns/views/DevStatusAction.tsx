import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Development of software. Supply a profile with three objects and three stages. */
export type DevStatusActionProps = CompositionProps

const definition = {
  name: 'DevStatusAction',
  group: 'app-dev',
  title: 'Status action | Development of software',
  preset: ['action'],
} as const

export function DevStatusActionView(props: DevStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
