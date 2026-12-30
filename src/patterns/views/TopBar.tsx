import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Top panel. */
export type TopBarProps = ActionProps

const definition = {
  name: 'TopBar',
  group: 'navigation',
  title: 'Top panel',
}

export function TopBarView(props: TopBarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
