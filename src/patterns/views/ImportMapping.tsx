import { PatternHost } from '../Pattern'
import type { RecordProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Field comparison. Pass records with unique IDs. The change handler receives selection and filter state. */
export type ImportMappingProps = RecordProps

const definition = {
  name: 'ImportMapping',
  group: 'data',
  title: 'Field comparison',
}

export function ImportMappingView(props: ImportMappingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
