import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Effective law. */
export type PermissionCellProps = ActionProps

const definition = {
  name: 'PermissionCell',
  group: 'patterns',
  title: 'Effective law',
}

export function PermissionCellView(props: PermissionCellProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
