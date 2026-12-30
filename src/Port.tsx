import { createPattern } from './patterns/Pattern'
import { PortView } from './patterns/views/Port'

export type { PortProps } from './patterns/views/Port'

/** Port. */
export const Port = createPattern(PortView)
