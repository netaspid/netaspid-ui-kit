import { createPattern } from './patterns/Pattern'
import { CargoDragHandleView } from './patterns/views/CargoDragHandle'

export type { CargoDragHandleProps } from './patterns/views/CargoDragHandle'

/** Stops / Transportation. */
export const CargoDragHandle = createPattern(CargoDragHandleView)
