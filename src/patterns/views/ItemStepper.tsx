import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Merchandise counter. */
export type ItemStepperProps = ActionProps

const definition = {
  name: 'ItemStepper',
  group: 'patterns',
  title: 'Merchandise counter',
}

export function ItemStepperView(props: ItemStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
