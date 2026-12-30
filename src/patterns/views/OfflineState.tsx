import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Offline. */
export type OfflineStateProps = ActionProps

const definition = {
  name: 'OfflineState',
  group: 'feedback',
  title: 'Offline',
}

export function OfflineStateView(props: OfflineStateProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
