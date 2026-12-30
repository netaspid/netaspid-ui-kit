import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Production. Supply a profile with three objects and three stages. */
export type WorkshopStatusActionProps = CompositionProps

const definition = {
  name: 'WorkshopStatusAction',
  group: 'app-workshop',
  title: 'Status action | Production',
  preset: ['action'],
} as const

export function WorkshopStatusActionView(props: WorkshopStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
