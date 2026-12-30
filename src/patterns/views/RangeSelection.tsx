import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Line range. Pass records with unique IDs. The change handler receives selection and filter state. */
export type RangeSelectionProps = RecordProps

const definition = {
  name: 'RangeSelection',
  group: 'data',
  title: 'Line range',
}

export function RangeSelectionView(props: RangeSelectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
