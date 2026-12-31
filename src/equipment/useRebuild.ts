import { useState } from 'react'
import { useRequest } from '../hooks/useRequest'
import type { RebuildProps } from './types'

export function useRebuild({ progress, running, initialState, onContinue, onAction }: RebuildProps) {
  const [initial] = useState(initialState)
  const amount = progress ?? initial?.progress ?? 0
  const active = running ?? initial?.running ?? false
  const request = useRequest<void>(onContinue ? (_, signal) => onContinue(signal) : undefined)
  const complete = amount === 100
  const resume = () => (onContinue ? void request.submit() : onAction?.('rebuild'))
  return { amount, active, request, complete, resume }
}
