import { createPattern } from './patterns/Pattern'
import { SystemTrayView } from './patterns/views/SystemTray'

export type { SystemTrayProps } from './patterns/views/SystemTray'

/** System tray. */
export const SystemTray = createPattern(SystemTrayView)
