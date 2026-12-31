import { useState } from 'react'
import { useRequest } from '../hooks/useRequest'
import type { PipelineMonitorProps } from './types'

export function usePipelineMonitor({ run }: PipelineMonitorProps) {
  const [index, advance] = useState(0)
  const { status, submit, cancel } = useRequest<string>(async (step, signal) => {
    await run(step, signal)
    if (!signal.aborted) advance(index + 1)
  })

  return { index, status, submit, cancel }
}
