import { PatternHost } from '../Pattern'
import type { ControlProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** The numerical filter rule. */
export type FilterConditionProps = ControlProps & OptionProps

const definition = {
  name: 'FilterCondition',
  group: 'forms',
  title: 'The numerical filter rule',
  preset: ['condition', 'Expenditure', ['Budget', 'Readiness', 'Deadline']],
} as const

export function FilterConditionView(props: FilterConditionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
