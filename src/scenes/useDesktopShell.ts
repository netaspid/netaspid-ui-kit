import { useValue } from '../hooks/useValue'
import type { DesktopShellProps } from './types'

export function useDesktopShell(props: DesktopShellProps) {
  const [opened, change] = useValue<readonly string[]>(props, [])
  const open = (app: { id: string; name: string; content: React.ReactNode }) =>
    change([...opened.filter((key) => key !== app.id), app.id])
  const close = (id: string) => change(opened.filter((key) => key !== id))
  return { opened, open, close }
}
