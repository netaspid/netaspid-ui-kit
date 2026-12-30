import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** A ribbon of states. */
export type EventRibbonProps = ActionProps

const definition = {
  name: 'EventRibbon',
  group: 'patterns',
  title: 'A ribbon of states',
}

export function EventRibbonView(props: EventRibbonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
