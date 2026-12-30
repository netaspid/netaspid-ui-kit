import { createPattern } from './patterns/Pattern'
import { AutomationChainView } from './patterns/views/AutomationChain'

export type { AutomationChainProps } from './patterns/views/AutomationChain'

/** Automation chain. */
export const AutomationChain = createPattern(AutomationChainView)
