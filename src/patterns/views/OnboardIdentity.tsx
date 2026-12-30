import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardIdentityProps = CompositionProps

const definition = {
  name: 'OnboardIdentity',
  group: 'app-onboard',
  title: 'Item details | Staff adaptation',
  preset: ['identity'],
} as const

export function OnboardIdentityView(props: OnboardIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
