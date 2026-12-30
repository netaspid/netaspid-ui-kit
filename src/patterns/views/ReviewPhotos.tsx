import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Photos of buyers. Override the default label and options through props. */
export type ReviewPhotosProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ReviewPhotos',
  group: 'shop',
  title: 'Photos of buyers',
  preset: ['gallery', 'Reviews', ['image', 'lamp', 'room']],
} as const

export function ReviewPhotosView(props: ReviewPhotosProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
