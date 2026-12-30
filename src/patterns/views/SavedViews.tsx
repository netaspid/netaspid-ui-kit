import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Named submissions. Pass records with unique IDs. The change handler receives selection and filter state. */
export type SavedViewsProps = RecordProps & ExportProps

const definition = {
  name: 'SavedViews',
  group: 'data',
  title: 'Named submissions',
}

export function SavedViewsView(props: SavedViewsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
