import { createPattern } from './patterns/Pattern'
import { WindowFrameView } from './patterns/views/WindowFrame'

export type { WindowFrameProps } from './patterns/views/WindowFrame'

/** Application window. */
export const WindowFrame = createPattern(WindowFrameView)
