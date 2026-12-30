import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Team palette. */
export type CommandPaletteProps = ActionProps

const definition = {
  name: 'CommandPalette',
  group: 'navigation',
  title: 'Team palette',
}

export function CommandPaletteView(props: CommandPaletteProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
