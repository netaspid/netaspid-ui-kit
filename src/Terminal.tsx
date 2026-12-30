import { createPattern } from './patterns/Pattern'
import { TerminalView } from './patterns/views/Terminal'

export type { TerminalProps } from './patterns/views/Terminal'

/** Terminal. */
export const Terminal = createPattern(TerminalView)
