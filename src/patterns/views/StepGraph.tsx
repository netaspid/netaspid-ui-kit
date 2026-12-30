import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Graph of implementation. */
export type StepGraphProps = ActionProps

const definition = {
  name: 'StepGraph',
  group: 'patterns',
  title: 'Graph of implementation',
}

export function StepGraphView(props: StepGraphProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
