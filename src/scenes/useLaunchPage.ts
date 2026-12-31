import { useState } from 'react'
import type { LaunchPageProps } from './types'

export function useLaunchPage({ plans }: LaunchPageProps) {
  const [plan, choose] = useState(plans[0]?.id)

  return { plan, choose }
}
