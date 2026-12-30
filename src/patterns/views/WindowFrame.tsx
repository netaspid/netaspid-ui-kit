import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Application window. */
export type WindowFrameProps = ActionProps

const definition = {
  name: 'WindowFrame',
  group: 'os',
  title: 'Application window',
}

export function WindowFrameView(props: WindowFrameProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
