import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Production. Supply a profile with three objects and three stages. */
export type WorkshopLookupProps = CompositionProps

const definition = {
  name: 'WorkshopLookup',
  group: 'app-workshop',
  title: 'Item lookup | Production',
  preset: ['finder'],
} as const

export function WorkshopLookupView(props: WorkshopLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
