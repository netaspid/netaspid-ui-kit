import { createPattern } from './patterns/Pattern'
import { DesignConfirmButtonView } from './patterns/views/DesignConfirmButton'

export type { DesignConfirmButtonProps } from './patterns/views/DesignConfirmButton'

/** Confirmation / Designing. */
export const DesignConfirmButton = createPattern(DesignConfirmButtonView)
