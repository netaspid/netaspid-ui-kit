import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Launch plan. Override the default label and options through props. */
export type LaunchRoadmapProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LaunchRoadmap',
  group: 'landing',
  title: 'Launch plan',
  preset: ['path', 'Stages', ['Test', 'Access', 'Release']],
} as const

export function LaunchRoadmapView(props: LaunchRoadmapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
