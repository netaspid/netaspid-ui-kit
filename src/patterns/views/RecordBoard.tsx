import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Stage board. Pass records with unique IDs. The change handler receives selection and filter state. */
export type RecordBoardProps = RecordProps

const definition = {
  name: 'RecordBoard',
  group: 'data',
  title: 'Stage board',
}

export function RecordBoardView(props: RecordBoardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
