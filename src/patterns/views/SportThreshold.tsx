import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Sports clubs. Supply a profile with three objects and three stages. */
export type SportThresholdProps = CompositionProps

const definition = {
  name: 'SportThreshold',
  group: 'app-sport',
  title: 'Threshold check | Sports clubs',
  preset: ['limit'],
} as const

export function SportThresholdView(props: SportThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
