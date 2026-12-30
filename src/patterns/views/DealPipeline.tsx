import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Stages of transaction. Override the default label and options through props. */
export type DealPipelineProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DealPipeline',
  group: 'crm',
  title: 'Stages of transaction',
  preset: ['path', 'Request 106', ['Lead', 'Meeting', 'Offer']],
} as const

export function DealPipelineView(props: DealPipelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
