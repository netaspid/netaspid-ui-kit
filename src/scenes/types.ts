import type { useWorkflow } from './useWorkflow'
import type { ReactNode } from 'react'
import type { DomainProfile, WorkflowState } from '../domain/types'
import type { Editable } from '../hooks/types'
import type { Cart, Delivery, LineItem, Order } from '../sections/order'
import type { Article, Product, Room } from '../sections/types'

export type StorefrontProps = Editable<readonly LineItem[]> & {
  products: readonly Product[]
  currency: string
}

export type KnowledgeSiteProps = Editable<readonly string[]> & { articles: readonly Article[] }

export type LaunchPageProps = {
  plans: readonly Product[]
  onSend: (email: string, planId: string, signal: AbortSignal) => Promise<void>
}

export type SmartHomeProps = Editable<readonly Room[]>

export type DesktopShellProps = Editable<readonly string[]> & {
  apps: readonly { id: string; name: string; content: ReactNode }[]
}

export interface Deal {
  id: string
  name: string
  contact: string
  amount: number
  stage: string
  next: string
  events: readonly string[]
}

export type SalesDeskProps = Editable<readonly Deal[]> & { stages: readonly string[] }

export interface OrderPricing {
  currency: string
  delivery?: readonly Delivery[]
  promotion?: { code: string; percent: number }
}
export interface CheckoutFlowProps extends Editable<Cart>, OrderPricing {
  items?: readonly LineItem[]
  onOrder?: (order: Order, signal: AbortSignal) => Promise<void>
  onCancel?: () => void
  orderStatus?: string
}

export interface Assignment {
  role: string
  permission: string
  rule: 'inherit' | 'allow' | 'deny'
  inherited: boolean
  locked?: boolean
}

export type AccessMatrixProps = Editable<readonly Assignment[]> & {
  roles: readonly string[]
  permissions: readonly string[]
}

export interface Reservation {
  resource: string
  start: number
  duration: number
  locked?: boolean
}

export type ResourcePlannerProps = Editable<readonly Reservation[]> & {
  resources: readonly string[]
  slots: readonly string[]
}

export interface Task {
  id: string
  name: string
  stage: string
}

export type ServiceBoardProps = Editable<readonly Task[]> & { stages: readonly string[] }

export interface Review {
  id: string
  title: string
  notes: readonly string[]
  approved: boolean
}

export type DocumentReviewProps = Editable<readonly Review[]>

export type PipelineMonitorProps = {
  steps: readonly string[]
  run: (step: string, signal: AbortSignal) => Promise<void>
}

export interface Incident {
  id: string
  name: string
  acknowledged: boolean
  closed: boolean
  silencedUntil?: string
}

export type AlertConsoleProps = Editable<readonly Incident[]>

export type WarehouseMapProps = Editable<readonly { id: string; name: string; quantity: number }[]>

export interface Workflow extends Editable<WorkflowState> {
  profile: DomainProfile
  defaultActiveId?: string
  onSelect?: (id: string) => void
}

export type ProcessProps = {
  model: ReturnType<typeof useWorkflow>
  children: ReactNode
}

export type ReviewProps = Workflow & { checks: readonly string[] }

export type AllocateProps = Workflow & { capacity: number }

export type MonitorProps = Workflow & { threshold?: number }
