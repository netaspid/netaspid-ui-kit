import { createPattern } from './patterns/Pattern'
import { WindowControlsView } from './patterns/views/WindowControls'

export type { WindowControlsProps } from './patterns/views/WindowControls'

/** Window buttons. */
export const WindowControls = createPattern(WindowControlsView)
