import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Records inspector. Pass records with unique IDs. The change handler receives selection and filter state. */
export type DetailsProps = RecordProps & ExportProps

const definition = {
  name: 'Details',
  group: 'data',
  title: 'Records inspector',
}

export function DetailsView(props: DetailsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
