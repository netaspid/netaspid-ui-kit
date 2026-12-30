import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** A stack of avatars. Override the default label and options through props. */
export type AvatarGroupProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AvatarGroup',
  group: 'basic',
  title: 'A stack of avatars',
  preset: ['team', 'In the project', ['Anna Belova', 'Ilya Mironov', 'Lev Orlov', 'Mira Lee']],
} as const

export function AvatarGroupView(props: AvatarGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
