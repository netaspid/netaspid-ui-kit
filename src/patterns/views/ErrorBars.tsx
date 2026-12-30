import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Error bands. Override the default label through props. */
export type ErrorBarsProps = ControlProps & LabelProps

const definition = {
  name: 'ErrorBars',
  group: 'charts',
  title: 'Error bands',
  preset: ['errorbar', 'Deviation', []],
} as const

export function ErrorBarsView(props: ErrorBarsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
