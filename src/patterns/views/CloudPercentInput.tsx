import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Share / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudPercentInputProps = CompositionProps & NavigationProps

const definition = {
  name: 'CloudPercentInput',
  group: 'app-cloud',
  title: 'Share | Cloud resources',
  preset: ['special1'],
} as const

export function CloudPercentInputView(props: CloudPercentInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
