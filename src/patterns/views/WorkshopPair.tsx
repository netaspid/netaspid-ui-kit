import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Production. Supply a profile with three objects and three stages. */
export type WorkshopPairProps = CompositionProps

const definition = {
  name: 'WorkshopPair',
  group: 'app-workshop',
  title: 'Record comparison | Production',
  preset: ['compare'],
} as const

export function WorkshopPairView(props: WorkshopPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
