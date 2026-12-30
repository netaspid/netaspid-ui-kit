import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Miniature material. Override the default label and options through props. */
export type AssetThumbnailProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AssetThumbnail',
  group: 'patterns',
  title: 'Miniature material',
  preset: ['aspect', 'Export', ['1∶1', '3∶2', '16∶9']],
} as const

export function AssetThumbnailView(props: AssetThumbnailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
