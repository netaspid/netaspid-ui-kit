import { createPattern } from './patterns/Pattern'
import { EscalationChainView } from './patterns/views/EscalationChain'

export type { EscalationChainProps } from './patterns/views/EscalationChain'

/** Escalation. */
export const EscalationChain = createPattern(EscalationChainView)
