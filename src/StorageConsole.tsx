import { createPattern } from './patterns/Pattern'
import { StorageConsoleView } from './patterns/views/StorageConsole'

export type { StorageConsoleProps } from './patterns/views/StorageConsole'

/** CDS console. */
export const StorageConsole = createPattern(StorageConsoleView)
