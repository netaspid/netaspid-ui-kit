import { createPattern } from './patterns/Pattern'
import { DesktopShellView } from './patterns/views/DesktopShell'

export type { DesktopShellProps } from './patterns/views/DesktopShell'

/** OS desktop. */
export const DesktopShell = createPattern(DesktopShellView)
