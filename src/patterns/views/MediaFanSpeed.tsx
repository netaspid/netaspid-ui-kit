import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regulator / Media planning. Supply a profile with three objects and three stages. */
export type MediaFanSpeedProps = CompositionProps & NavigationProps

const definition = {
  name: 'MediaFanSpeed',
  group: 'app-media',
  title: 'Regulator | Media planning',
  preset: ['special4'],
} as const

export function MediaFanSpeedView(props: MediaFanSpeedProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
