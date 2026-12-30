import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Verification of release. Override the default label and options through props. */
export type ReleaseChecklistProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ReleaseChecklist',
  group: 'patterns',
  title: 'Verification of release',
  preset: ['tri', 'Readiness', ['Tests', 'Materials', 'Description']],
} as const

export function ReleaseChecklistView(props: ReleaseChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
