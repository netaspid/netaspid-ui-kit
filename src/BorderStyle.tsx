import { createPattern } from './patterns/Pattern'
import { BorderStyleView } from './patterns/views/BorderStyle'

export type { BorderStyleProps } from './patterns/views/BorderStyle'

/** Contour style. */
export const BorderStyle = createPattern(BorderStyleView)
