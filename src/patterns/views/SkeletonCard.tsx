import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Skeleton cards. Override the default label through props. */
export type SkeletonCardProps = ControlProps & LabelProps

const definition = {
  name: 'SkeletonCard',
  group: 'feedback',
  title: 'Skeleton cards',
  preset: ['loading', 'Profile of author', []],
} as const

export function SkeletonCardView(props: SkeletonCardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
