import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Mistake. */
export type ErrorStateProps = ActionProps

const definition = {
  name: 'ErrorState',
  group: 'feedback',
  title: 'Mistake',
}

export function ErrorStateView(props: ErrorStateProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
