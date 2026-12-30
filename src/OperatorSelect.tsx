import { createPattern } from './patterns/Pattern'
import { OperatorSelectView } from './patterns/views/OperatorSelect'

export type { OperatorSelectProps } from './patterns/views/OperatorSelect'

/** Comparison operator. */
export const OperatorSelect = createPattern(OperatorSelectView)
