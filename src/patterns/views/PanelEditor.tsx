import { PatternHost } from '../Pattern'
import type { WidgetProps, SeriesProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Panel settings. Pass read and write samples with matching lengths. */
export type PanelEditorProps = WidgetProps & SeriesProps

const definition = {
  name: 'PanelEditor',
  group: 'advanced',
  title: 'Panel settings',
}

export function PanelEditorView(props: PanelEditorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
