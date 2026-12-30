import { createPattern } from './patterns/Pattern'
import { AppShellView } from './patterns/views/AppShell'

export type { AppShellProps } from './patterns/views/AppShell'

/** Annex frame. */
export const AppShell = createPattern(AppShellView)
