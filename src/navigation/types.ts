import type { ReactNode } from 'react'
import type { Editable } from '../hooks/types'

export interface Navigation extends Editable<string> {
  label: string
  items: readonly { id: string; label: string; content?: ReactNode }[]
}

export type TopBarProps = { label: string; children?: ReactNode }

export type AppShellProps = Navigation & { children?: ReactNode }

export type PaginationProps = Editable<number> & { label: string; pages: number }

export interface Node {
  id: string
  label: string
  children?: readonly Node[]
}

export type TreeNavigationProps = Editable<string> & { label: string; items: readonly Node[] }

export interface DialogProps extends Editable<boolean> {
  label: string
  children: ReactNode
  side?: boolean
}

export type PopoverProps = { label: string; children: ReactNode }
