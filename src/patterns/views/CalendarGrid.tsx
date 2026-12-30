import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Calendar grid. Override the default label through props. */
export type CalendarGridProps = ControlProps & LabelProps

const definition = {
  name: 'CalendarGrid',
  group: 'forms',
  title: 'Calendar grid',
  preset: ['calendar', 'December 2026', []],
} as const

export function CalendarGridView(props: CalendarGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
