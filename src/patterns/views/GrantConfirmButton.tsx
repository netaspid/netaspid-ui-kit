import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Confirmation / Grants. Supply a profile with three objects and three stages. */
export type GrantConfirmButtonProps = CompositionProps & NavigationProps

const definition = {
  name: 'GrantConfirmButton',
  group: 'app-grant',
  title: 'Confirmation | Grants',
  preset: ['special3'],
} as const

export function GrantConfirmButtonView(props: GrantConfirmButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
