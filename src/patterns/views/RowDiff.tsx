import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Version comparison. Pass records with unique IDs. The change handler receives selection and filter state. */
export type RowDiffProps = RecordProps

const definition = {
  name: 'RowDiff',
  group: 'data',
  title: 'Version comparison',
}

export function RowDiffView(props: RowDiffProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
