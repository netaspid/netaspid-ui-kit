import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Media planning. Supply a profile with three objects and three stages. */
export type MediaValueFieldProps = CompositionProps

const definition = {
  name: 'MediaValueField',
  group: 'app-media',
  title: 'Baseline deviation | Media planning',
  preset: ['unit'],
} as const

export function MediaValueFieldView(props: MediaValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
