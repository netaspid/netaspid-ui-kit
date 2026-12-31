import { useState } from 'react'
import { useValue } from '../hooks/useValue'
import type { MediaCarouselProps, ReviewThreadProps, RoomCardProps } from './types'

export function useMediaCarousel(props: MediaCarouselProps) {
  const { articles } = props
  const [index, change] = useValue(props, 0)
  const previous = () => change((index + articles.length - 1) % articles.length)
  const next = () => change((index + 1) % articles.length)
  return { index, previous, next }
}

export function useReviewThread({ onPost }: ReviewThreadProps) {
  const [draft, set] = useState('')
  const post = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (draft.trim()) {
      onPost(draft)
      set('')
    }
  }
  return { draft, set, post }
}

export function roomActions({ room, onChange }: RoomCardProps) {
  return {
    toggleLight: () => onChange({ ...room, light: !room.light }),
    setTemperature: (temperature: number) => onChange({ ...room, temperature }),
    setBlinds: (blinds: number) => onChange({ ...room, blinds }),
  }
}
