import { createPattern } from './patterns/Pattern'
import { CurtainPositionView } from './patterns/views/CurtainPosition'

export type { CurtainPositionProps } from './patterns/views/CurtainPosition'

/** Provision of curtains. */
export const CurtainPosition = createPattern(CurtainPositionView)
