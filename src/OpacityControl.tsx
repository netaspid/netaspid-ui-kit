import { createPattern } from './patterns/Pattern'
import { OpacityControlView } from './patterns/views/OpacityControl'

export type { OpacityControlProps } from './patterns/views/OpacityControl'

/** Layer transparency. */
export const OpacityControl = createPattern(OpacityControlView)
