import { createPattern } from './patterns/Pattern'
import { PoolQuotaView } from './patterns/views/PoolQuota'

export type { PoolQuotaProps } from './patterns/views/PoolQuota'

/** Capacity limit. */
export const PoolQuota = createPattern(PoolQuotaView)
