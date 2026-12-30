import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Sample exports. Pass records with unique IDs. The change handler receives selection and filter state. */
export type ExportBuilderProps = RecordProps & ExportProps

const definition = {
  name: 'ExportBuilder',
  group: 'data',
  title: 'Sample exports',
}

export function ExportBuilderView(props: ExportBuilderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
