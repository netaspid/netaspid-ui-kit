import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Similar material. Override the default label and options through props. */
export type RelatedPostsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RelatedPosts',
  group: 'web',
  title: 'Similar material',
  preset: ['gallery', 'More articles', ['map', 'building', 'lamp']],
} as const

export function RelatedPostsView(props: RelatedPostsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
