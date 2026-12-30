import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Contextual menu. */
export type ContextMenuProps = ActionProps

const definition = {
  name: 'ContextMenu',
  group: 'navigation',
  title: 'Contextual menu',
}

export function ContextMenuView(props: ContextMenuProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
