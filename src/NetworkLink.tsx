import { createPattern } from './patterns/Pattern'
import { NetworkLinkView } from './patterns/views/NetworkLink'

export type { NetworkLinkProps } from './patterns/views/NetworkLink'

/** Connection. */
export const NetworkLink = createPattern(NetworkLinkView)
