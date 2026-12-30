import { createPattern } from './patterns/Pattern'
import { CloudPercentInputView } from './patterns/views/CloudPercentInput'

export type { CloudPercentInputProps } from './patterns/views/CloudPercentInput'

/** Share / Cloud resources. */
export const CloudPercentInput = createPattern(CloudPercentInputView)
