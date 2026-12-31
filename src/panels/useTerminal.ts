import { useState } from 'react'
import { useRequest } from '../hooks/useRequest'
import type { TerminalProps } from './types'

export function useTerminal({ execute }: TerminalProps) {
  const [text, set] = useState('')
  const [entries, append] = useState<string[]>([])
  const { submit, cancel, status } = useRequest<string>(async (command, signal) => {
    const reply = await execute(command, signal)
    if (!signal.aborted) {
      append((lines) => [...lines, command, reply])
      set('')
    }
  })
  const run = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    void submit(text)
  }
  return { text, set, entries, append, cancel, status, run }
}
