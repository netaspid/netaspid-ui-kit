import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Grouping list. Pass records with unique IDs. The change handler receives selection and filter state. */
export type ListProps = RecordProps

const definition = {
  name: 'List',
  group: 'data',
  title: 'Grouping list',
}

export function ListView(props: ListProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
