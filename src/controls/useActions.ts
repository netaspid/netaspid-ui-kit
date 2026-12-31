import { useState } from 'react'
import { useValue } from '../hooks/useValue'
import type { Action, CopyProps } from './types'

export function useConfirm(props: Action) {
  const [confirmed, change] = useValue(props, false)
  const [asking, ask] = useState(false)
  const confirm = () => {
    ask(false)
    change(true)
  }
  return { confirmed, change, asking, ask, confirm }
}

export function copyText(text: string, onCopy: CopyProps['onCopy']) {
  return onCopy ? onCopy(text) : navigator.clipboard.writeText(text)
}
