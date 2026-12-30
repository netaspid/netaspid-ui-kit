import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Confirmation / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumConfirmButtonProps = CompositionProps & NavigationProps

const definition = {
  name: 'MuseumConfirmButton',
  group: 'app-museum',
  title: 'Confirmation | Museum funds',
  preset: ['special3'],
} as const

export function MuseumConfirmButtonView(props: MuseumConfirmButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
