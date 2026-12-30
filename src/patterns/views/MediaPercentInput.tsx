import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Share / Media planning. Supply a profile with three objects and three stages. */
export type MediaPercentInputProps = CompositionProps & NavigationProps

const definition = {
  name: 'MediaPercentInput',
  group: 'app-media',
  title: 'Share | Media planning',
  preset: ['special1'],
} as const

export function MediaPercentInputView(props: MediaPercentInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
