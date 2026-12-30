import { createPattern } from './patterns/Pattern'
import { DesktopIconView } from './patterns/views/DesktopIcon'

export type { DesktopIconProps } from './patterns/views/DesktopIcon'

/** Desktop badge. */
export const DesktopIcon = createPattern(DesktopIconView)
