import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Progress in reading. */
export type ReadingProgressProps = ActionProps

const definition = {
  name: 'ReadingProgress',
  group: 'web',
  title: 'Progress in reading',
}

export function ReadingProgressView(props: ReadingProgressProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
