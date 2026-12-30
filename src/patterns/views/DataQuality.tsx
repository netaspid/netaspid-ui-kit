import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Verification of data. Pass records with unique IDs. The change handler receives selection and filter state. */
export type DataQualityProps = RecordProps

const definition = {
  name: 'DataQuality',
  group: 'data',
  title: 'Verification of data',
}

export function DataQualityView(props: DataQualityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
