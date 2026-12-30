import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Skeleton table. Override the default label through props. */
export type SkeletonTableProps = ControlProps & LabelProps

const definition = {
  name: 'SkeletonTable',
  group: 'feedback',
  title: 'Skeleton table',
  preset: ['loading', 'Order lines', []],
} as const

export function SkeletonTableView(props: SkeletonTableProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
