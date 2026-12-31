import type { StatusProps } from './types'

/** Show a status with a semantic color. */
export function Status({ tone = 'neutral', children }: StatusProps) {
  return <span className={`ns-status ns-status--${tone}`}>{children}</span>
}
