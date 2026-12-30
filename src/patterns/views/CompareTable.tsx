import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Comparison of objects. */
export type CompareTableProps = ActionProps

const definition = {
  name: 'CompareTable',
  group: 'patterns',
  title: 'Comparison of objects',
}

export function CompareTableView(props: CompareTableProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
