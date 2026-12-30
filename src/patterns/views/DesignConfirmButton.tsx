import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Confirmation / Designing. Supply a profile with three objects and three stages. */
export type DesignConfirmButtonProps = CompositionProps & NavigationProps

const definition = {
  name: 'DesignConfirmButton',
  group: 'app-design',
  title: 'Confirmation | Designing',
  preset: ['special3'],
} as const

export function DesignConfirmButtonView(props: DesignConfirmButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
