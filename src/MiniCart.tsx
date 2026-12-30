import { createPattern } from './patterns/Pattern'
import { MiniCartView } from './patterns/views/MiniCart'

export type { MiniCartProps } from './patterns/views/MiniCart'

/** Mini basket. */
export const MiniCart = createPattern(MiniCartView)
