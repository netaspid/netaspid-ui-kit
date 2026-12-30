import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Record chapters. Override the default label and options through props. */
export type AudioChapterProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AudioChapter',
  group: 'web',
  title: 'Record chapters',
  preset: ['history', 'Head', ['01', '02', '03', '04', '05']],
} as const

export function AudioChapterView(props: AudioChapterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
