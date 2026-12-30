import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Theme editor. */
export type ThemeEditorProps = WidgetProps

const definition = {
  name: 'ThemeEditor',
  group: 'advanced',
  title: 'Theme editor',
}

export function ThemeEditorView(props: ThemeEditorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
