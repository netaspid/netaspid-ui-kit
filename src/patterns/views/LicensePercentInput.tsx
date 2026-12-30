import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Share / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicensePercentInputProps = CompositionProps & NavigationProps

const definition = {
  name: 'LicensePercentInput',
  group: 'app-license',
  title: 'Share | Subscriptions and licences',
  preset: ['special1'],
} as const

export function LicensePercentInputView(props: LicensePercentInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
