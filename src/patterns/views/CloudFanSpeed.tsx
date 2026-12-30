import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regulator / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudFanSpeedProps = CompositionProps & NavigationProps

const definition = {
  name: 'CloudFanSpeed',
  group: 'app-cloud',
  title: 'Regulator | Cloud resources',
  preset: ['special4'],
} as const

export function CloudFanSpeedView(props: CloudFanSpeedProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
