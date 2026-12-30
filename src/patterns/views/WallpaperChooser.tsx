import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Background selection. Override the default label through props. */
export type WallpaperChooserProps = ControlProps & LabelProps

const definition = {
  name: 'WallpaperChooser',
  group: 'os',
  title: 'Background selection',
  preset: ['colors', 'Von', []],
} as const

export function WallpaperChooserView(props: WallpaperChooserProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
