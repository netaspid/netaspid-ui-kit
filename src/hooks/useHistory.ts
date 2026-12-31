import { useState } from 'react'
import type { Editable, Timeline } from './types'
import { useValue } from './useValue'

export function useHistory<T>(props: Editable<T>, initial: T) {
  const [present, change] = useValue(props, initial)
  const [transition, setTransition] = useState<{ before: Timeline<T>; after: Timeline<T> }>()
  // Keep the previous timeline until the owner accepts a controlled change.
  const current: Timeline<T> =
    transition && Object.is(present, transition.after.present)
      ? transition.after
      : transition && Object.is(present, transition.before.present)
        ? transition.before
        : { past: [], present, future: [] }
  const { past, future } = current
  function move(after: Timeline<T>) {
    setTransition({ before: current, after })
    change(after.present)
  }
  function commit(value: T) {
    if (!Object.is(value, present)) move({ past: [...past, present], present: value, future: [] })
  }
  function undo() {
    if (past.length)
      move({ past: past.slice(0, -1), present: past[past.length - 1], future: [present, ...future] })
  }
  function redo() {
    if (future.length) move({ past: [...past, present], present: future[0], future: future.slice(1) })
  }
  return { present, commit, undo, redo, canUndo: past.length > 0, canRedo: future.length > 0 }
}
