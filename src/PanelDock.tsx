import { createPattern } from './patterns/Pattern'
import { PanelDockView } from './patterns/views/PanelDock'

export type { PanelDockProps } from './patterns/views/PanelDock'

/** Panel dock. */
export const PanelDock = createPattern(PanelDockView)
