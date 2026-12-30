import { createPattern } from './patterns/Pattern'
import { CustomerHealthView } from './patterns/views/CustomerHealth'

export type { CustomerHealthProps } from './patterns/views/CustomerHealth'

/** Customer health. */
export const CustomerHealth = createPattern(CustomerHealthView)
