import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Delivery of food. Supply a profile with three objects and three stages. */
export type MealTransferProps = CompositionProps

const definition = {
  name: 'MealTransfer',
  group: 'app-meal',
  title: 'Ownership transfer | Delivery of food',
  preset: ['handoff'],
} as const

export function MealTransferView(props: MealTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
