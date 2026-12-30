import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Navigation pass. Override the default label through props. */
export type SkipLinkProps = ControlProps & LabelProps

const definition = {
  name: 'SkipLink',
  group: 'navigation',
  title: 'Navigation pass',
  preset: ['focus', 'To the contents', []],
} as const

export function SkipLinkView(props: SkipLinkProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
