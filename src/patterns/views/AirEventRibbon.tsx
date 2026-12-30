import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** History / Air quality. Supply a profile with three objects and three stages. */
export type AirEventRibbonProps = CompositionProps & NavigationProps

const definition = {
  name: 'AirEventRibbon',
  group: 'app-air',
  title: 'History | Air quality',
  preset: ['special3'],
} as const

export function AirEventRibbonView(props: AirEventRibbonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
