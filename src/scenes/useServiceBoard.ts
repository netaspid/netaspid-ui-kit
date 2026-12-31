import { useHistory } from '../hooks/useHistory'
import type { ServiceBoardProps, Task } from './types'

export function useServiceBoard(props: ServiceBoardProps) {
  const h = useHistory<readonly Task[]>(props, [])
  function move(id: string, stage: string) {
    if (h.present.some((item) => item.id === id && item.stage !== stage))
      h.commit(h.present.map((item) => (item.id === id ? { ...item, stage } : item)))
  }
  const dragOver = (e: React.DragEvent<HTMLElement>) => e.preventDefault()
  const drop = (stage: string) => (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault()
    move(e.dataTransfer.getData('text/plain'), stage)
  }
  const dragStart = (task: Task) => (e: React.DragEvent<HTMLElement>) =>
    e.dataTransfer.setData('text/plain', task.id)
  const tasksFor = (stage: string) => h.present.filter((item) => item.stage === stage)
  return { h, tasksFor, move, dragOver, drop, dragStart }
}
