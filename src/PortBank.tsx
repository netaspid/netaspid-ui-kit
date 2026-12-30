import { createPattern } from './patterns/Pattern'
import { PortBankView } from './patterns/views/PortBank'

export type { PortBankProps } from './patterns/views/PortBank'

/** Bank of Ports. */
export const PortBank = createPattern(PortBankView)
