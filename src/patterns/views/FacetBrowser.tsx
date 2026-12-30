import { PatternHost } from '../Pattern'
import type { RecordProps, ExportProps } from '../contracts'
import { renderRecord } from '../renderers'

/** Facet selection. Pass records with unique IDs. The change handler receives selection and filter state. */
export type FacetBrowserProps = RecordProps & ExportProps

const definition = {
  name: 'FacetBrowser',
  group: 'data',
  title: 'Facet selection',
}

export function FacetBrowserView(props: FacetBrowserProps) {
  return <PatternHost definition={definition} inputs={props} render={renderRecord} />
}
