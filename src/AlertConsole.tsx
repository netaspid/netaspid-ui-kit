import { createPattern } from './patterns/Pattern'
import { AlertConsoleView } from './patterns/views/AlertConsole'

export type { AlertConsoleProps } from './patterns/views/AlertConsole'

/** Monitoring centre. */
export const AlertConsole = createPattern(AlertConsoleView)
