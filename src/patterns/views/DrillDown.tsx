import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Details of indicator. Pass records with unique IDs. The change handler receives selection and filter state. */
export type DrillDownProps = RecordProps

const definition = {
  name: 'DrillDown',
  group: 'data',
  title: 'Details of indicator',
}

export function DrillDownView(props: DrillDownProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
