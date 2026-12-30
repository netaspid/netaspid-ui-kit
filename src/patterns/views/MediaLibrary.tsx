import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Mediatheque. Override the default label and options through props. */
export type MediaLibraryProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'MediaLibrary',
  group: 'templates',
  title: 'Mediatheque',
  preset: ['gallery', 'Materials', ['image', 'article', 'broadcast']],
} as const

export function MediaLibraryView(props: MediaLibraryProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
