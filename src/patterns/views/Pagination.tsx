import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Pagination. */
export type PaginationProps = ActionProps

const definition = {
  name: 'Pagination',
  group: 'navigation',
  title: 'Pagination',
}

export function PaginationView(props: PaginationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
