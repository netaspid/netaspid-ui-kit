import { createPattern } from './patterns/Pattern'
import { TouchpointLogView } from './patterns/views/TouchpointLog'

export type { TouchpointLogProps } from './patterns/views/TouchpointLog'

/** History of contacts. */
export const TouchpointLog = createPattern(TouchpointLogView)
