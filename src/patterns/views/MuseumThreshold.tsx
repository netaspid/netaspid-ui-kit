import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumThresholdProps = CompositionProps

const definition = {
  name: 'MuseumThreshold',
  group: 'app-museum',
  title: 'Threshold check | Museum funds',
  preset: ['limit'],
} as const

export function MuseumThresholdView(props: MuseumThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
