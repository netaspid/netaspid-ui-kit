import { createPattern } from './patterns/Pattern'
import { NetworkChooserView } from './patterns/views/NetworkChooser'

export type { NetworkChooserProps } from './patterns/views/NetworkChooser'

/** Available networks. */
export const NetworkChooser = createPattern(NetworkChooserView)
