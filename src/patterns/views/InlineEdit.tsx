import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Cell editing. Pass records with unique IDs. The change handler receives selection and filter state. */
export type InlineEditProps = RecordProps & ExportProps

const definition = {
  name: 'InlineEdit',
  group: 'data',
  title: 'Cell editing',
}

export function InlineEditView(props: InlineEditProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
