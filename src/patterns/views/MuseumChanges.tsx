import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumChangesProps = CompositionProps

const definition = {
  name: 'MuseumChanges',
  group: 'app-museum',
  title: 'Change preview | Museum funds',
  preset: ['audit'],
} as const

export function MuseumChangesView(props: MuseumChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
