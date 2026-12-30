import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ownership transfer / Online learning. Supply a profile with three objects and three stages. */
export type CourseTransferProps = CompositionProps

const definition = {
  name: 'CourseTransfer',
  group: 'app-course',
  title: 'Ownership transfer | Online learning',
  preset: ['handoff'],
} as const

export function CourseTransferView(props: CourseTransferProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
