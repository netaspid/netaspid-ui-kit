import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Loading. */
export type LoadingStateProps = ActionProps

const definition = {
  name: 'LoadingState',
  group: 'feedback',
  title: 'Loading',
}

export function LoadingStateView(props: LoadingStateProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
