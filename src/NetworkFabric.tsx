import { createPattern } from './patterns/Pattern'
import { NetworkFabricView } from './patterns/views/NetworkFabric'

export type { NetworkFabricProps } from './patterns/views/NetworkFabric'

/** Network factory. */
export const NetworkFabric = createPattern(NetworkFabricView)
