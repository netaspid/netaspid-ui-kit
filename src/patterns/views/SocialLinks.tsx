import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Social references. Override the default label and options through props. */
export type SocialLinksProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SocialLinks',
  group: 'web',
  title: 'Social references',
  preset: ['tiles', 'Share', ['globe', 'chat', 'mail']],
} as const

export function SocialLinksView(props: SocialLinksProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
