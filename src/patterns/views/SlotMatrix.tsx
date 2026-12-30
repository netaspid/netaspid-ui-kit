import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Address grid. */
export type SlotMatrixProps = ActionProps

const definition = {
  name: 'SlotMatrix',
  group: 'patterns',
  title: 'Address grid',
}

export function SlotMatrixView(props: SlotMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
