import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Share / Banking. Supply a profile with three objects and three stages. */
export type AccountPercentInputProps = CompositionProps & NavigationProps

const definition = {
  name: 'AccountPercentInput',
  group: 'app-account',
  title: 'Share | Banking',
  preset: ['special1'],
} as const

export function AccountPercentInputView(props: AccountPercentInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
