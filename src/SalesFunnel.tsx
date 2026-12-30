import { createPattern } from './patterns/Pattern'
import { SalesFunnelView } from './patterns/views/SalesFunnel'

export type { SalesFunnelProps } from './patterns/views/SalesFunnel'

/** Sales funnel. */
export const SalesFunnel = createPattern(SalesFunnelView)
