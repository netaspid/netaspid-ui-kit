import { createPattern } from './patterns/Pattern'
import { ControllerView } from './patterns/views/Controller'

export type { ControllerProps } from './patterns/views/Controller'

/** Controller. */
export const Controller = createPattern(ControllerView)
