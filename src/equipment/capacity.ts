import type { Pool } from './types'

export const used = (pool: Pool) => pool.volumes.reduce((sum, v) => sum + v.size, pool.reserved ?? 0)

export function valid(pool: Pool) {
  return (
    pool.id &&
    Number.isSafeInteger(pool.capacity) &&
    pool.capacity > 0 &&
    Number.isSafeInteger(pool.reserved ?? 0) &&
    (pool.reserved ?? 0) >= 0 &&
    used(pool) <= pool.capacity &&
    pool.volumes.every((v) => Number.isSafeInteger(v.size) && v.size > 0) &&
    new Set(pool.volumes.map((v) => v.name.toLowerCase())).size === pool.volumes.length
  )
}
