import type { ReactNode } from 'react'
import type { Editable } from '../hooks/types'
import type { LineItem } from './order'

export interface AccountValue {
  name: string
  notifications: boolean
}

export interface AccountProps extends Editable<AccountValue> {
  initialState?: Partial<AccountValue>
  avatarUrl?: string
  disabled?: boolean
}

export interface Product {
  id: string
  name: string
  price: number
  description?: string
  image?: string
  available?: number
}

export type ProductPriceProps = { price: number; currency: string }

export type ProductCardProps = {
  product: Product
  currency: string
  onAdd?: (product: Product) => void
}

export type OrderSummaryProps = {
  items: readonly LineItem[]
  currency: string
  onChange?: (items: LineItem[]) => void
}

export type PromoCodeProps = Editable<string> & { promotion: { code: string; percent: number } }

export type LeadFormProps = {
  label: string
  onSend: (email: string, signal: AbortSignal) => Promise<void>
}

export type MiniCartProps = {
  items: readonly LineItem[]
  currency: string
  onChange?: (items: LineItem[]) => void
  onCheckout?: (items: readonly LineItem[]) => void
}

export interface Article {
  id: string
  title: string
  description: string
  image?: string
}

export type ArticleCardProps = {
  article: Article
  onOpen?: (id: string) => void
  children?: ReactNode
}

export type FeatureGridProps = {
  articles: readonly Article[]
  onOpen?: (id: string) => void
}

export type MediaCarouselProps = Editable<number> & { articles: readonly Article[] }

export type FaqListProps = { articles: readonly Article[] }

export type PropertyGridProps = {
  label: string
  properties: readonly { name: string; value: ReactNode }[]
}

export type ActivityFeedProps = {
  label: string
  events: readonly { id: string; at: string; text: string }[]
}

export type ReviewThreadProps = {
  label: string
  comments: readonly string[]
  onPost: (text: string) => void
}

export type WindowFrameProps = {
  label: string
  children: ReactNode
  onClose?: () => void
}

export interface Room {
  id: string
  name: string
  temperature: number
  light: boolean
  blinds: number
}

export type RoomCardProps = { room: Room; onChange: (room: Room) => void }
