import { createPattern } from './patterns/Pattern'
import { ModalView } from './patterns/views/Modal'

export type { ModalProps } from './patterns/views/Modal'

/** Modal window. */
export const Modal = createPattern(ModalView)
