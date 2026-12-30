import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Confirmation / Insurance. Supply a profile with three objects and three stages. */
export type PolicyConfirmButtonProps = CompositionProps & NavigationProps

const definition = {
  name: 'PolicyConfirmButton',
  group: 'app-policy',
  title: 'Confirmation | Insurance',
  preset: ['special3'],
} as const

export function PolicyConfirmButtonView(props: PolicyConfirmButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
