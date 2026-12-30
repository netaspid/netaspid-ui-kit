import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Movement. Override the default label and options through props. */
export type MotionTimelineProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'MotionTimeline',
  group: 'home',
  title: 'Movement',
  preset: ['history', 'Corridor', ['18', '19', '20', '21', '22']],
} as const

export function MotionTimelineView(props: MotionTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
