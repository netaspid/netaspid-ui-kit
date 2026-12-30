import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildStatusActionProps = CompositionProps

const definition = {
  name: 'BuildStatusAction',
  group: 'app-build',
  title: 'Status action | Assembling systems',
  preset: ['action'],
} as const

export function BuildStatusActionView(props: BuildStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
