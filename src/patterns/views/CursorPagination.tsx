import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Issuance of cursors. Override the default label through props. */
export type CursorPaginationProps = ControlProps & LabelProps

const definition = {
  name: 'CursorPagination',
  group: 'navigation',
  title: 'Issuance of cursors',
  preset: ['pager', 'The following recordings', []],
} as const

export function CursorPaginationView(props: CursorPaginationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
