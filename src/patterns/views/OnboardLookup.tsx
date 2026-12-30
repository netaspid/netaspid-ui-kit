import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardLookupProps = CompositionProps

const definition = {
  name: 'OnboardLookup',
  group: 'app-onboard',
  title: 'Item lookup | Staff adaptation',
  preset: ['finder'],
} as const

export function OnboardLookupView(props: OnboardLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
