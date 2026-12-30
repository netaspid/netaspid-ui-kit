import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Production. Supply a profile with three objects and three stages. */
export type WorkshopIdentityProps = CompositionProps

const definition = {
  name: 'WorkshopIdentity',
  group: 'app-workshop',
  title: 'Item details | Production',
  preset: ['identity'],
} as const

export function WorkshopIdentityView(props: WorkshopIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
