import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Keyboard shortcuts. */
export type ShortcutEditorProps = WidgetProps

const definition = {
  name: 'ShortcutEditor',
  group: 'advanced',
  title: 'Keyboard shortcuts',
}

export function ShortcutEditorView(props: ShortcutEditorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
