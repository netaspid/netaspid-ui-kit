import { createPattern } from './patterns/Pattern'
import { CommandPaletteView } from './patterns/views/CommandPalette'

export type { CommandPaletteProps } from './patterns/views/CommandPalette'

/** Team palette. */
export const CommandPalette = createPattern(CommandPaletteView)
