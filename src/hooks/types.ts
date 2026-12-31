export interface Timeline<T> {
  past: T[]
  present: T
  future: T[]
}

export interface Editable<T, Next extends T = T> {
  value?: T
  defaultValue?: T
  onChange?: (next: Next) => void
}

export interface HistoryNavigation {
  canUndo: boolean
  canRedo: boolean
  undo: () => void
  redo: () => void
}
