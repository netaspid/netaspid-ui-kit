import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardOwnerProps = CompositionProps

const definition = {
  name: 'OnboardOwner',
  group: 'app-onboard',
  title: 'Assignee selection | Staff adaptation',
  preset: ['assign'],
} as const

export function OnboardOwnerView(props: OnboardOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
