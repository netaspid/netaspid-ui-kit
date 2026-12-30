import { createPattern } from './patterns/Pattern'
import { SupportProjectionView } from './patterns/views/SupportProjection'

export type { SupportProjectionProps } from './patterns/views/SupportProjection'

/** Period forecast / Support. */
export const SupportProjection = createPattern(SupportProjectionView)
