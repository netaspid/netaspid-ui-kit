import { createPattern } from './patterns/Pattern'
import { ToastView } from './patterns/views/Toast'

export type { ToastProps } from './patterns/views/Toast'

/** Brief communication. */
export const Toast = createPattern(ToastView)
