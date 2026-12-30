import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Confirmation / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchConfirmButtonProps = CompositionProps & NavigationProps

const definition = {
  name: 'PitchConfirmButton',
  group: 'app-pitch',
  title: 'Confirmation | Advertising agency',
  preset: ['special3'],
} as const

export function PitchConfirmButtonView(props: PitchConfirmButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
