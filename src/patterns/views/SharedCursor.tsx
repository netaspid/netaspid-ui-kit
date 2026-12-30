import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Common cursor. Pass read and write samples with matching lengths. */
export type SharedCursorProps = ActionProps & SeriesProps

const definition = {
  name: 'SharedCursor',
  group: 'advanced',
  title: 'Common cursor',
}

export function SharedCursorView(props: SharedCursorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
